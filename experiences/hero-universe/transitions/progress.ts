/**
 * Plate progress shared between the scroll controller (main bundle) and the lazy
 * WebGL scene. Plain mutable object: written on scroll/pointer, read in the render
 * loop. Never React state, so scrolling never re-renders.
 *   target  — 0 = A Biological, 1 = B Computational, 2 = C Engineering
 *   current — damped towards target inside the render loop
 */
export const plateStore = {
  target: 0,
  current: 0,
  pointerX: 0,
  pointerY: 0,
};

/** Frame-rate independent exponential damping. */
export const damp = (current: number, target: number, lambda: number, dt: number) =>
  current + (target - current) * (1 - Math.exp(-lambda * dt));
