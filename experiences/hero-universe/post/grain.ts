import * as THREE from "three";

/**
 * Final pass, after colour conversion. The scene renders on black; this adds fine grain
 * and a soft vignette to that light, fades it out at the canvas edges, and lays it over
 * the exact page colour so the plate never shows a box against the page.
 */
export const GrainShader = {
  name: "PlateGrain",
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uAmount: { value: 0.025 },
    uBg: { value: new THREE.Vector3(8 / 255, 11 / 255, 16 / 255) },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime, uAmount;
    uniform vec3 uBg;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + uTime) * 43758.5453); }
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      vec3 light = c; // scene is cleared to black; the page colour is added back last
      vec2 q = vUv - 0.5;
      light *= 1.0 - 0.9 * dot(q, q);
      // Fade to the page colour at the canvas edges so the plate has no visible box.
      light *= smoothstep(0.0, 0.12, vUv.x) * smoothstep(0.0, 0.06, 1.0 - vUv.x)
             * smoothstep(0.0, 0.06, vUv.y) * smoothstep(0.0, 0.06, 1.0 - vUv.y);
      float lum = dot(light, vec3(0.299, 0.587, 0.114));
      light *= 1.0 + (hash(gl_FragCoord.xy) - 0.5) * uAmount * 4.0 * smoothstep(0.02, 0.12, lum);
      gl_FragColor = vec4(uBg + light, 1.0);
    }
  `,
};
