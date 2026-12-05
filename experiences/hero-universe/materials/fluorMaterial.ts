import * as THREE from "three";

/**
 * Membrane-stained fluorescence, as in a confocal optical section: the rim of each
 * process (where the line of sight crosses the most membrane) is bright, the core is
 * dim. Drawn additively, so overlapping processes brighten like real stained tissue.
 *
 *   uB  0→1  B · Computational: signal bands travel along dendrites towards the soma
 *   uC  0→1  C · Engineering: vertices move to the layered layout, colour goes to ice
 *
 * _offset / _data are custom glTF attributes written by tools/neuron/build_neuron.py.
 * Offsets are applied in world space because quantised positions carry a node transform;
 * _radius lets state C thin each tube towards its centre line.
 */
export function createFluorMaterial({ dim = 1, somaCentre = [0, 0, 0] as [number, number, number] } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uB: { value: 0 },
      uC: { value: 0 },
      uMove: { value: 0 },
      uSoma: { value: new THREE.Vector3(...somaCentre) },
      uOpacity: { value: 1 },
      uDim: { value: dim },
      uMint: { value: new THREE.Color("#a7f3d0") },
      uDeep: { value: new THREE.Color("#2f8f7a") },
      uIce: { value: new THREE.Color("#e8eef2") },
    },
    vertexShader: /* glsl */ `
      attribute vec3 _offset;
      attribute vec3 _data;
      attribute float _radius;
      uniform float uMove;
      uniform vec3 uSoma;
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vData;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vec3 wn = normalize(mat3(modelMatrix) * normal);
        // C: processes thin towards lines and the soma tightens into a node, then everything
        // moves to the layered layout.
        wp.xyz -= wn * _radius * 0.7 * uMove;
        if (_data.z > 1.5) wp.xyz = uSoma + (wp.xyz - uSoma) * (1.0 - 0.65 * uMove);
        wp.xyz += _offset * uMove;
        vec4 mv = viewMatrix * wp;
        vN = normalize(normalMatrix * normal);
        vV = -mv.xyz;
        vData = _data;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uB, uC, uOpacity, uDim;
      uniform vec3 uMint, uDeep, uIce;
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vData;
      void main() {
        float facing = abs(dot(normalize(vN), normalize(vV)));
        float rim = pow(1.0 - facing, 2.2);
        float dist = vData.x, rnd = vData.y, kind = vData.z;

        // Stain: dim core, bright membrane edge; the soma reads a touch brighter.
        vec3 col = mix(uDeep * 0.04, uMint * 0.48, rim);
        col *= kind > 1.5 ? 1.2 : 1.0;
        // Depth falloff: nearer processes are brighter, as in a thick optical section.
        col *= clamp(1.0 + (6.4 - length(vV)) * 0.45, 0.4, 1.5);

        // A: sparse, slow transients. B: dense bands travelling towards the soma.
        float slow = pow(max(0.0, sin(dist * 1.3 + uTime * 0.55 + rnd * 6.2831)), 40.0) * 0.35;
        float fast = pow(max(0.0, sin(dist * 13.0 + uTime * 6.5 + rnd * 6.2831)), 6.0);
        col *= 1.0 - 0.45 * uB; // the resting stain dims so the signals carry the frame
        col += uMint * (slow * (1.0 - uB) * (0.15 + 0.4 * rim) + fast * uB * (0.35 + 0.8 * rim) * (kind > 1.5 ? 0.3 : 1.0));

        // C: engineered reading — cooler, flatter, spines withdrawn.
        vec3 eng = uIce * (0.015 + 0.13 * rim);
        col = mix(col, eng, uC * 0.85);
        float a = uOpacity * uDim * (kind > 0.5 && kind < 1.5 ? 1.0 - uC : 1.0);
        gl_FragColor = vec4(col * a, 1.0);
      }
    `,
  });
}
