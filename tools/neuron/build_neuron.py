"""
Builds the hero neuron for the specimen plate (DESIGN-SYSTEM §7–8).

Run with Blender's Python module (pip install bpy) or Blender itself:
    python tools/neuron/build_neuron.py
    blender --background --python tools/neuron/build_neuron.py

Outputs
  public/models/neuron.raw.glb                  uncompressed; compress with
      npx @gltf-transform/cli meshopt public/models/neuron.raw.glb public/models/neuron.glb
  experiences/hero-universe/neuron-anchors.json  annotation anchors + layout nodes

The geometry is procedural and illustrative: a seeded, pyramidal-style neuron,
not a reconstruction of any real cell or dataset.

Everything is authored in three.js space (x right, y up, z towards the camera) and
converted to Blender's Z-up only when meshes are created, so the glTF exporter's
Y-up conversion lands it back where it started.

Per-vertex attributes (custom glTF attributes, read by the shader):
  _OFFSET  vec3  engineered position minus organic position (state C)
  _DATA    vec3  (path distance from the soma, per-branch random 0..1, kind)
                 kind: 0 dendrite / axon, 1 spine, 2 soma
  _RADIUS  float tube radius at that ring (0 on the soma), so state C can thin
                 processes into lines without knowing their centre line
"""
import json, math, os, random, sys
import bpy, bmesh
from mathutils import Vector, noise

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SEED = 7


# ---------------------------------------------------------------- skeleton
class Node:
    __slots__ = ("p", "r", "parent", "dist", "kids", "branch", "kind", "side", "eng")

    def __init__(self, p, r, parent, branch, kind=0, side=0):
        self.p, self.r, self.parent, self.branch, self.kind, self.side = p, r, parent, branch, kind, side
        self.kids, self.dist, self.eng = [], 0.0, None


def rand_unit(rng):
    return Vector((rng.gauss(0, 1), rng.gauss(0, 1), rng.gauss(0, 1))).normalized()


def build_skeleton(seed, spines=True):
    """Returns (nodes, branches). A branch is a list of node indices; its first node
    is the attachment point on the parent (or the soma surface)."""
    rng = random.Random(seed)
    nodes, branches = [], []
    budget, cap = [0], [0]

    def add(p, r, parent, branch, kind=0, side=0):
        nodes.append(Node(p.copy(), r, parent, branch, kind, side))
        i = len(nodes) - 1
        if parent is not None:
            nodes[parent].kids.append(i)
        return i

    # In three.js space: apical dendrite points +y.
    def grow(parent, start, d, r, length, depth, maxdepth, side, gravity):
        budget[0] += 1
        if budget[0] > cap[0] or length < 0.1:
            maxdepth = depth
        b = len(branches)
        idx = [add(start, r, parent, b, side=side)]
        p, seg = start.copy(), 0.06
        n = max(3, int(length / seg))
        for i in range(n):
            d = (d + gravity * 0.02 + rand_unit(rng) * 0.22).normalized()
            p = p + d * seg
            rr = r * (1 - 0.45 * (i + 1) / n) * (1 + 0.08 * noise.noise(p * 9))
            idx.append(add(p, max(rr, 0.004), idx[-1], b, side=side))
            if depth < maxdepth and i > 1 and rng.random() < 0.09:
                nd = (d + rand_unit(rng) * 1.1).normalized()
                branches.append(None)  # reserve order: children after parent
                branches.pop()
                grow(idx[-1], p, nd, rr * 0.65, length * rng.uniform(0.4, 0.7), depth + 1, maxdepth, side, gravity)
        if depth >= maxdepth:
            idx.append(add(p + d * 0.03, nodes[idx[-1]].r * 0.35, idx[-1], b, side=side))
        branches.insert(b, idx) if b < len(branches) else branches.append(idx)
        if depth < maxdepth:
            k = 2 if rng.random() < 0.8 else 3
            for _ in range(k):
                nd = (d + rand_unit(rng) * 0.75).normalized()
                grow(idx[-1], p, nd, nodes[idx[-1]].r * 0.85, length * rng.uniform(0.55, 0.8), depth + 1, maxdepth, side, gravity)

    def primary(c, *a):
        budget[0] = 0
        cap[0] = c
        grow(*a)

    soma = add(Vector((0, 0, 0)), 0.2, None, -1, kind=2)
    roots = []
    roots.append((Vector((0, 0.22, 0)), 0.06))
    primary(300, soma, Vector((0, 0.22, 0)), Vector((0, 1, 0)), 0.06, 1.3, 0, 5, 1, Vector((0, 0, 0)))
    for a in range(6):
        ang = a / 6 * 2 * math.pi + rng.uniform(-0.3, 0.3)
        d = Vector((math.cos(ang), rng.uniform(-0.7, -0.1), math.sin(ang))).normalized()
        roots.append((d * 0.17, 0.032))
        primary(70, soma, d * 0.17, d, 0.032, rng.uniform(0.6, 0.9), 1, 4, -1, Vector((0, -0.3, 0)))
    ad = Vector((0.1, -1, 0)).normalized()
    roots.append((Vector((0, -0.2, 0)), 0.018))
    primary(20, soma, Vector((0, -0.2, 0)), ad, 0.018, 1.9, 3, 4, -1, Vector((0, 0, 0)))

    # Path distance from the soma (nodes are created parent-first).
    for i, nd in enumerate(nodes):
        if nd.parent is not None:
            nd.dist = nodes[nd.parent].dist + (nd.p - nodes[nd.parent].p).length

    # Dendritic spines on thin segments: short neck + head, attached to a node.
    spine_list = []
    if spines:
        for i in range(len(nodes)):
            nd = nodes[i]
            if nd.kind == 0 and nd.parent is not None and nd.r < 0.035 and rng.random() < 0.55:
                d = rand_unit(rng)
                L = rng.uniform(0.012, 0.035)
                head = rng.choice([0.004, 0.007, 0.009, 0.011])
                a = nd.p + d * nd.r * 0.7
                spine_list.append((i, [(a, 0.0035), (a + d * L * 0.7, 0.003), (a + d * L, head), (a + d * (L + head * 0.9), head * 0.4)]))
    return nodes, branches, roots, spine_list


# ---------------------------------------------------------------- state C layout
def engineered_layout(nodes, frame_w, top, bottom):
    """Layered tree of the 'structure' nodes (soma, junctions, tips), apical tree
    upwards and basal/axon trees downwards, flattened onto z = 0. Every other node
    sits on the straight line between its structural ancestor and descendant."""
    is_struct = [nd.parent is None or len(nd.kids) != 1 for nd in nodes]
    # structural parent / children
    sparent, skids = {}, {i: [] for i in range(len(nodes)) if is_struct[i]}
    for i, nd in enumerate(nodes):
        if not is_struct[i] or nd.parent is None:
            continue
        j = nd.parent
        while not is_struct[j]:
            j = nodes[j].parent
        sparent[i] = j
        skids[j].append(i)
    soma = 0
    depth = {soma: 0}
    order = [soma]
    for i in order:
        for k in skids[i]:
            depth[k] = depth[i] + 1
            order.append(k)
    pos = {}
    for side, ylim in ((1, top), (-1, bottom)):
        tops = [k for k in skids[soma] if nodes[k].side == side]
        leaves = []

        def collect(i):
            if not skids[i]:
                leaves.append(i)
            for k in sorted(skids[i], key=lambda k: nodes[k].p.x):
                collect(k)

        for k in sorted(tops, key=lambda k: nodes[k].p.x):
            collect(k)
        maxd = max(depth[i] for i in leaves)
        for n, i in enumerate(leaves):
            pos[i] = [(n / max(1, len(leaves) - 1) - 0.5) * frame_w, 0]

        def place(i):
            if skids[i]:
                xs = [place(k) for k in skids[i]]
                pos[i] = [sum(xs) / len(xs), 0]
            pos[i][1] = 0.08 * side + (abs(ylim) - 0.08) * side * depth[i] / maxd
            return pos[i][0]

        for k in tops:
            place(k)
    pos[soma] = [0.0, 0.0]
    eng = {i: Vector((pos[i][0], pos[i][1], 0)) for i in pos}
    # In-between nodes: interpolate by arc length between structural ends.
    for i, nd in enumerate(nodes):
        if is_struct[i]:
            nd.eng = eng[i]
            continue
        a, chain = i, []
        while not is_struct[a]:
            chain.append(a)
            a = nodes[a].parent
        b = i
        while not is_struct[b]:
            b = nodes[b].kids[0]
        la = nd.dist - nodes[a].dist
        lb = nodes[b].dist - nodes[a].dist
        t = la / lb if lb > 1e-6 else 0
        nd.eng = eng[a].lerp(eng[b], t)
    return is_struct, depth


# ---------------------------------------------------------------- meshing
def to_blender(v):  # three (x, y, z) -> blender (x, -z, y)
    return Vector((v.x, -v.z, v.y))


def tube_mesh(name, nodes, branches, spine_list, sides, rng, attrs=True, rough=0.006):
    """Tubes with parallel-transport frames; one ring per skeleton node."""
    verts, faces, offs, data, rads = [], [], [], [], []
    branch_rand = {}

    def ring_strip(pts, info):
        # pts: [(pos, radius)], info: [(offset, dist, rand, kind)] per point
        n0 = len(verts)
        t_prev = None
        normal = None
        for k, (p, r) in enumerate(pts):
            a = pts[max(k - 1, 0)][0]
            b = pts[min(k + 1, len(pts) - 1)][0]
            t = (b - a).normalized() if (b - a).length > 1e-9 else Vector((0, 1, 0))
            if normal is None:
                normal = t.orthogonal().normalized()
            else:
                normal = (normal - t * normal.dot(t)).normalized()
            binormal = t.cross(normal)
            for s in range(sides):
                ang = 2 * math.pi * s / sides
                dirv = normal * math.cos(ang) + binormal * math.sin(ang)
                q = p + dirv * r
                q = q + dirv * rough * noise.noise(q * 34)
                verts.append(q)
                rads.append(r)
                offs.append(info[k][0])
                data.append(info[k][1:])
            t_prev = t
        for k in range(len(pts) - 1):
            for s in range(sides):
                a = n0 + k * sides + s
                b = n0 + k * sides + (s + 1) % sides
                faces.append((a, b, b + sides, a + sides))
        # end cap (fan to a centre vertex) so tips are closed
        c = len(verts)
        verts.append(pts[-1][0])
        rads.append(0.0)
        offs.append(info[-1][0])
        data.append(info[-1][1:])
        last = n0 + (len(pts) - 1) * sides
        for s in range(sides):
            faces.append((last + s, last + (s + 1) % sides, c))

    zero = Vector((0, 0, 0))
    for bi, br in enumerate(branches):
        rnd = rng.random()
        branch_rand[bi] = rnd
        pts = [(nodes[i].p, nodes[i].r) for i in br]
        info = [((nodes[i].eng - nodes[i].p) if nodes[i].eng is not None else zero, nodes[i].dist, rnd, 0.0) for i in br]
        ring_strip(pts, info)
    spine_sides = max(4, sides - 2)
    keep = sides
    for (i, pts) in spine_list:
        nd = nodes[i]
        off = (nd.eng - nd.p) if nd.eng is not None else zero
        info = [(off, nd.dist, branch_rand.get(nd.branch, 0.5), 1.0)] * len(pts)
        sides = spine_sides
        ring_strip(pts, info)
        sides = keep

    me = bpy.data.meshes.new(name)
    me.from_pydata([to_blender(v) for v in verts], [], faces)
    me.update()
    for poly in me.polygons:
        poly.use_smooth = True
    if attrs:
        a1 = me.attributes.new("_OFFSET", "FLOAT_VECTOR", "POINT")
        a2 = me.attributes.new("_DATA", "FLOAT_VECTOR", "POINT")
        a3 = me.attributes.new("_RADIUS", "FLOAT", "POINT")
        for k in range(len(verts)):
            a1.data[k].vector = offs[k]
            a2.data[k].vector = data[k]
            a3.data[k].value = rads[k]
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def soma_mesh(name, roots, offset, attrs=True):
    mb = bpy.data.metaballs.new(name)
    mb.resolution = mb.render_resolution = 0.02
    mb.threshold = 0.6
    e = mb.elements.new()
    e.type = "ELLIPSOID"
    e.co = to_blender(Vector((0, 0.02, 0)))
    e.radius = 0.26
    e.size_x, e.size_y, e.size_z = 0.75, 0.7, 1.0
    for (b, r) in roots:
        for t in (0.25, 0.5, 0.75, 1.0, 1.2):
            el = mb.elements.new()
            el.co = to_blender(b * t)
            el.radius = 0.16 * (1 - t) + r * 2.6 * t
    mo = bpy.data.objects.new(name + "_mb", mb)
    bpy.context.scene.collection.objects.link(mo)
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(mo.evaluated_get(dg))
    bpy.data.objects.remove(mo)
    me.name = name
    bm = bmesh.new()
    bm.from_mesh(me)
    for v in bm.verts:
        v.co += v.normal * 0.012 * noise.noise(v.co * 9)
    bm.to_mesh(me)
    bm.free()
    for poly in me.polygons:
        poly.use_smooth = True
    if attrs:
        a1 = me.attributes.new("_OFFSET", "FLOAT_VECTOR", "POINT")
        a2 = me.attributes.new("_DATA", "FLOAT_VECTOR", "POINT")
        a3 = me.attributes.new("_RADIUS", "FLOAT", "POINT")
        for k in range(len(me.vertices)):
            a1.data[k].vector = offset
            a2.data[k].vector = (0.0, 0.5, 2.0)
            a3.data[k].value = 0.0
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    rng = random.Random(SEED)

    # Main cell
    nodes, branches, roots, spines = build_skeleton(SEED)
    # Fit into the plate frame (FRAME_W 4.6 × FRAME_H 3.95, see frame.ts): soma a little
    # below centre, apical tuft towards the top.
    ys = [n.p.y for n in nodes]
    S = 3.7 / (max(ys) - min(ys))
    shift = Vector((0.15, -0.35, 0))
    for nd in nodes:
        nd.p = nd.p * S + shift
        nd.r *= S
        nd.dist *= S
    roots = [(b * S, r * S) for (b, r) in roots]
    spines = [(i, [(p * S + shift, r * S) for (p, r) in pts]) for (i, pts) in spines]
    is_struct, depth = engineered_layout(nodes, frame_w=3.9, top=1.75 - shift.y, bottom=-1.75 - shift.y)
    for nd in nodes:  # layout is centred on the soma; move it with the cell
        nd.eng = nd.eng + shift
    main_ob = tube_mesh("NeuronMain", nodes, branches, spines, sides=8, rng=rng)
    soma = soma_mesh("NeuronSoma", [(b, r) for (b, r) in roots], nodes[0].eng - nodes[0].p)
    soma.location = to_blender(shift)
    bpy.context.view_layer.update()
    # bake soma location into vertices so the mesh is in world space
    soma.data.transform(soma.matrix_world)
    soma.location = (0, 0, 0)

    # Two neighbours further back: depth, not focus.
    for k, (seed, loc, rot) in enumerate(((21, Vector((-2.6, -0.2, -3.2)), 1.0), (33, Vector((2.9, 0.4, -4.4)), 2.2))):
        nn, bb, rr, sp = build_skeleton(seed)
        c, s = math.cos(rot), math.sin(rot)
        for nd in nn:
            p = nd.p * S
            nd.p = Vector((p.x * c + p.z * s, p.y, -p.x * s + p.z * c)) + loc
            nd.r *= S
            nd.dist *= S
        sp2 = []
        for (i, pts) in sp[::2]:
            q = []
            for (p, r) in pts:
                p = p * S
                q.append((Vector((p.x * c + p.z * s, p.y, -p.x * s + p.z * c)) + loc, r * S))
            sp2.append((i, q))
        tube_mesh(f"Neighbour{k}", nn, bb, sp2, sides=6, rng=rng, rough=0.0)
        sm = soma_mesh(f"Neighbour{k}Soma", [(b * S, r * S) for (b, r) in rr], Vector((0, 0, 0)))
        # rotate+move soma like its cell
        for v in sm.data.vertices:
            p = Vector((v.co.x, v.co.z, -v.co.y))  # back to three space
            p = Vector((p.x * c + p.z * s, p.y, -p.x * s + p.z * c)) + loc
            v.co = to_blender(p)

    out = os.path.join(ROOT, "public", "models", "neuron.raw.glb")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=out,
        export_format="GLB",
        export_attributes=True,
        export_normals=True,
        export_texcoords=False,
        export_materials="NONE",
        export_yup=True,
        export_apply=True,
    )

    # Anchors for the annotations: a junction in the apical tree and a basal tip.
    junctions = [i for i, nd in enumerate(nodes) if nd.kind == 0 and len(nd.kids) > 1 and nd.side == 1 and depth.get(i, 0) == 2]
    tips = [i for i, nd in enumerate(nodes) if nd.kind == 0 and not nd.kids and nd.side == -1 and nd.branch != len(branches) - 1]
    ja = max(junctions, key=lambda i: nodes[i].p.x)
    tb = min(tips, key=lambda i: nodes[i].p.x)
    r3 = lambda v: [round(v.x, 4), round(v.y, 4), round(v.z, 4)]
    anchors = [{"organic": r3(nodes[i].p), "engineered": r3(nodes[i].eng)} for i in (ja, tb)]
    layout = [r3(nodes[i].eng) for i in range(len(nodes)) if is_struct[i] and nodes[i].kids]
    with open(os.path.join(ROOT, "experiences", "hero-universe", "neuron-anchors.json"), "w") as f:
        json.dump({"seed": SEED, "somaCentre": r3(nodes[0].p + Vector((0, 0.02, 0))), "anchors": anchors, "junctions": layout, "maxDist": round(max(n.dist for n in nodes), 3)}, f)
    print("nodes", len(nodes), "branches", len(branches), "spines", len(spines), "struct", sum(is_struct))


if __name__ == "__main__":
    main()
