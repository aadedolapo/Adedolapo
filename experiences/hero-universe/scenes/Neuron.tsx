"use client";

/* eslint-disable react-hooks/immutability --
   three.js uniforms, matrices and passes are mutated imperatively inside the R3F
   render loop by design; routing them through React state would re-render per frame. */

import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { asset } from "@/lib/site";
import { cameraZFor } from "../frame";
import { createFluorMaterial } from "../materials/fluorMaterial";
import { ANCHORS, LAYOUT_NODES, NEURON_MODEL, SOMA_CENTRE, STILL_TIME, layoutMix, smoothstep } from "../neuron";
import { GrainShader } from "../post/grain";
import { damp, plateStore } from "../transitions/progress";

export type Tier = "high" | "low";

type Props = {
  tier: Tier;
  parallax: boolean;
  annotations: RefObject<(HTMLDivElement | null)[]>;
};

/** Set by the still-capture script only: freezes clock, sway and progress. */
function stillProgress(): number | undefined {
  return (globalThis as { __PLATE_STILL__?: number }).__PLATE_STILL__;
}

/**
 * One neuron, three readings, driven by a single damped progress value (0..2):
 * A the stained cell, B signals travelling along its dendrites, C its branch points
 * resolved into a layered network. Nothing is swapped, so transitions stay continuous.
 */
export function Neuron({ tier, parallax, annotations }: Props) {
  const { camera, size, gl, scene } = useThree();
  const group = useRef<THREE.Group>(null);
  const nodes = useRef<THREE.InstancedMesh>(null);
  const still = stillProgress();

  const gltf = useLoader(GLTFLoader, asset(NEURON_MODEL), (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });

  const mainMat = useMemo(() => createFluorMaterial({ somaCentre: SOMA_CENTRE }), []);
  const backMat = useMemo(() => createFluorMaterial({ dim: 0.9 }), []);
  const nodeMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: "#8996a2", transparent: true, opacity: 0, depthWrite: false }),
    [],
  );

  // Main cell and its two neighbours, each with the right material. The low tier drops the neighbours.
  const meshes = useMemo(() => {
    const list: THREE.Mesh[] = [];
    gltf.scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const neighbour = o.name.startsWith("Neighbour");
      if (neighbour && tier === "low") return;
      o.material = neighbour ? backMat : mainMat;
      o.frustumCulled = false;
      list.push(o);
    });
    return list;
  }, [gltf, tier, mainMat, backMat]);

  // Bloom + grain. Rendered by hand at priority 1, so R3F's own render is skipped.
  const composer = useMemo(() => {
    // MSAA on the composer target: thin dendrites shimmer without it.
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: tier === "high" ? 4 : 0 });
    const c = new EffectComposer(gl, target);
    c.addPass(new RenderPass(scene, camera));
    const bloomScale = tier === "high" ? 0.5 : 0.35;
    c.addPass(new UnrealBloomPass(new THREE.Vector2(size.width * bloomScale, size.height * bloomScale), 0.55, 0.45, 0.2));
    c.addPass(new OutputPass());
    c.addPass(new ShaderPass(GrainShader));
    return c;
  }, [gl, scene, camera, tier]); // eslint-disable-line react-hooks/exhaustive-deps -- size handled below

  useEffect(
    () => () => {
      composer.dispose();
      mainMat.dispose();
      backMat.dispose();
      nodeMat.dispose();
    },
    [composer, mainMat, backMat, nodeMat],
  );

  // Keep the shared frame visible at any aspect ratio (matches the static plate).
  useLayoutEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(0, 0, cameraZFor(size.width / size.height));
    cam.lookAt(0, 0, 0);
    cam.updateProjectionMatrix();
    composer.setPixelRatio(gl.getPixelRatio());
    composer.setSize(size.width, size.height);
    gl.setClearColor(0x000000, 1); // page colour is composited in the grain pass
  }, [camera, size, gl, composer]);

  // State C nodes: tiny squares at the engineered branch points.
  useLayoutEffect(() => {
    const mesh = nodes.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    LAYOUT_NODES.forEach((p, k) => mesh.setMatrixAt(k, m.makeTranslation(p[0], p[1], p[2] + 0.01)));
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  const scratch = useMemo(() => ({ v: new THREE.Vector3(), time: 0 }), []);

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const st = scratch;
    if (still !== undefined) {
      st.time = STILL_TIME;
      plateStore.current = still;
    } else {
      st.time += dt;
      plateStore.current = damp(plateStore.current, plateStore.target, 3.2, dt);
    }
    const p = plateStore.current;
    const toB = smoothstep(0, 1, p) * (1 - smoothstep(1.2, 2, p));
    const toC = smoothstep(1, 2, p);
    const move = layoutMix(p);

    for (const mat of [mainMat, backMat]) {
      const u = mat.uniforms;
      u.uTime.value = st.time;
      u.uB.value = toB;
      u.uC.value = toC;
    }
    mainMat.uniforms.uMove.value = move;
    backMat.uniforms.uOpacity.value = 1 - toC; // neighbours fade as the layout resolves
    nodeMat.opacity = 0.7 * smoothstep(0.6, 1, move);
    const grain = composer.passes[3] as ShaderPass;
    grain.uniforms.uTime.value = still !== undefined ? 0 : Math.floor(st.time * 12) / 12;

    const g = group.current;
    if (g) {
      const free = still !== undefined ? 0 : 1 - move;
      const px = parallax ? plateStore.pointerX : 0;
      const py = parallax ? plateStore.pointerY : 0;
      g.rotation.y = damp(g.rotation.y, (Math.sin(st.time * 0.12) * 0.28 + px * 0.16) * free, 2.5, dt);
      g.rotation.x = damp(g.rotation.x, py * 0.06 * free, 2.5, dt);
      g.updateMatrixWorld();

      // Pin DOM annotations to their anchors (organic → engineered with the layout).
      const els = annotations.current;
      ANCHORS.forEach((a, k) => {
        const el = els?.[k];
        if (!el) return;
        st.v
          .set(
            a.organic[0] + (a.engineered[0] - a.organic[0]) * move,
            a.organic[1] + (a.engineered[1] - a.organic[1]) * move,
            a.organic[2] + (a.engineered[2] - a.organic[2]) * move,
          )
          .applyMatrix4(g.matrixWorld)
          .project(state.camera);
        const x = ((st.v.x + 1) / 2) * size.width;
        const y = ((1 - st.v.y) / 2) * size.height;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        // Labels point outwards, except near the frame edge where they would clip.
        const fx = x / size.width;
        const side = fx < 0.2 ? "right" : fx > 0.8 ? "left" : fx > 0.5 ? "right" : "left";
        if (el.dataset.side !== side) el.dataset.side = side;
      });
    }
    composer.render(dt);
  }, 1);

  return (
    <group ref={group}>
      {meshes.map((m) => (
        <primitive key={m.uuid} object={m} />
      ))}
      <instancedMesh ref={nodes} args={[undefined, undefined, LAYOUT_NODES.length]} material={nodeMat} frustumCulled={false}>
        <planeGeometry args={[0.022, 0.022]} />
      </instancedMesh>
    </group>
  );
}
