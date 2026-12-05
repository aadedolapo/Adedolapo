import data from "./neuron-anchors.json";

/**
 * The hero neuron: geometry is built in Blender by tools/neuron/build_neuron.py and
 * loaded as /models/neuron.glb. This module holds the small, render-free parts both
 * the static plate (server) and the live scene (client) need.
 * Procedural and illustrative — not a reconstruction of a real cell.
 */
export type Vec3 = [number, number, number];

export const NEURON_MODEL = "models/neuron.glb";

/** Annotation anchors: organic (A/B) and engineered (C) positions in world space. */
export const ANCHORS = data.anchors as { organic: Vec3; engineered: Vec3 }[];

/** Branch points of the state-C layered layout, drawn as small nodes. */
export const LAYOUT_NODES = data.junctions as Vec3[];

/** Soma centre in world space; state C tightens the soma towards it. */
export const SOMA_CENTRE = data.somaCentre as Vec3;

export const ANNOTATIONS: Record<"a" | "b" | "c", [string, string]> = {
  a: ["Branch junction · apical", "Dendritic tip · basal"],
  b: ["Activation path", "Signal towards soma"],
  c: ["Node 02 · scheduler", "Worker · route 4"],
};

export const smoothstep = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/** How far the layout has moved from organic (0) to engineered (1) at plate progress p ∈ [0, 2]. */
export const layoutMix = (p: number) => smoothstep(1, 2, p);

/** Plate stills are captured from the live render with this fixed clock (tools/neuron/capture_stills.py). */
export const STILL_TIME = 6.5;
