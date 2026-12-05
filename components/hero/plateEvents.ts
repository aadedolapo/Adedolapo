/**
 * Tiny event channel between the discipline cards and the neuron figure (both in the main
 * bundle). The cards ask for a stage; the figure announces the stage it is showing.
 *   step: 0 = A Biological, 1 = B Computational, 2 = C Engineering; null = resume auto-cycle
 */
const SELECT = "plate:select";
const STATE = "plate:state";

export const selectStep = (step: number | null) =>
  window.dispatchEvent(new CustomEvent<number | null>(SELECT, { detail: step }));

export const announceStep = (step: number) => window.dispatchEvent(new CustomEvent<number>(STATE, { detail: step }));

export function onSelectStep(cb: (step: number | null) => void) {
  const h = (e: Event) => cb((e as CustomEvent<number | null>).detail);
  window.addEventListener(SELECT, h);
  return () => window.removeEventListener(SELECT, h);
}

export function onStep(cb: (step: number) => void) {
  const h = (e: Event) => cb((e as CustomEvent<number>).detail);
  window.addEventListener(STATE, h);
  return () => window.removeEventListener(STATE, h);
}
