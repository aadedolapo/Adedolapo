# Hero neuron asset pipeline

The specimen-plate neuron (DESIGN-SYSTEM §7–8) is modelled procedurally in Blender
and rendered live with three.js. It is an illustration, not a reconstruction of a real
cell or any research data.

| Step | Command | Output |
|---|---|---|
| 1 Model | `python tools/neuron/build_neuron.py` (needs `pip install bpy`, or run inside Blender: `blender --background --python tools/neuron/build_neuron.py`) | `public/models/neuron.raw.glb` (git-ignored), `experiences/hero-universe/neuron-anchors.json` |
| 2 Compress | `npx @gltf-transform/cli quantize public/models/neuron.raw.glb /tmp/q.glb --quantize-generic 14 && npx @gltf-transform/cli meshopt /tmp/q.glb public/models/neuron.glb` | `public/models/neuron.glb` (~1.6 MB, EXT_meshopt_compression) |
| 3 Stills | `npm run build`, serve `out/` on :4000, then `python tools/neuron/capture_stills.py` | `public/plate/neuron-{a,b,c}.webp` |

Re-run step 3 whenever the shader, camera framing or model changes, so the static
plate keeps matching the live canvas.

## What the model carries

Each vertex has two custom glTF attributes besides position and normal:

- `_DATA` = (path distance from the soma, per-branch random, kind: 0 dendrite/axon, 1 spine, 2 soma). Drives the signal bands in state B.
- `_OFFSET` = engineered position − organic position. State C moves every vertex by it, which straightens the cell into a layered tree (apical tree up, basal and axon down).
- `_RADIUS` = tube radius, so state C can thin processes into lines.

The two neighbour cells sit behind the main cell for depth; they have zero offsets and fade out in state C.
