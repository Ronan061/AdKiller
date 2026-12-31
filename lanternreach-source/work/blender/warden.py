"""Slims the Unreal project's stone warden (warden.npz, read only) for the web game: positions, shade (openness and edges), triangles.
blender --background --factory-startup --python warden.py -- <warden.npz> <out.json> [triangles]"""
import bpy, json, sys, traceback, numpy as np
from mathutils.kdtree import KDTree
src, out, n = sys.argv[sys.argv.index('--') + 1:][:3]; R = {}
try:
    Z = np.load(src); P, F, ao, cav = Z['P'], Z['F'], Z['AO'], Z['CAV']; R['was'] = [len(P), len(F), [float(x) for x in P.min(0)], [float(x) for x in P.max(0)], [float(x) for x in Z['LAMP']]]
    # the head is blown up three times before slimming, so that the face and the beard keep more of the triangles; afterwards every point goes back
    O = P; c0 = np.array([0, -.13, 1.62]); d = P - c0; r = np.linalg.norm(d, axis=1); P = c0 + d * (np.where(r < .27, 3 * r, r + .54) / np.maximum(r, 1e-6))[:, None]
    me = bpy.data.meshes.new('w'); me.from_pydata(P.tolist(), [], F.tolist()); o = bpy.data.objects.new('w', me); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.0008); bpy.ops.object.mode_set(mode='OBJECT')
    tris = sum(len(p.vertices) - 2 for p in o.data.polygons); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = int(n) / tris; m.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
    kd = KDTree(len(P)); [kd.insert(p, k) for k, p in enumerate(P.tolist())]; kd.balance(); V = [O[kd.find(v.co)[1]].tolist() for v in o.data.vertices]; shade = []
    for v in o.data.vertices:
        near = [k for _, k, _ in kd.find_n(v.co, 12)]; a = float(np.clip(ao[near].mean() * 1.25, 0, 1)) ** .8; c = float(np.clip(cav[near].mean(), -.006, .006)); shade.append(round((.30 + .70 * a) * (1 + 55 * c), 3))
    R.update(p=[round(c, 4) for v in V for c in v], s=shade, i=[i for p in o.data.polygons for i in p.vertices])
except Exception: R['error'] = traceback.format_exc()[-900:]
json.dump(R, open(out, 'w'))
