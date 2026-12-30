# the four Unreal cliffs for the web game: blender -b -P crags.py -- <fbx folder> <out folder>
# one 1024 sheet of normals in the cliff's own space (y up), one of (openness, worn edges); near and far shapes sharing one unwrap; the footprint as circles
import bpy, sys, os, json, math, time, traceback
import numpy as np
src, out = sys.argv[sys.argv.index('--') + 1:][:2]; R = {'crags': []}; T0 = time.time(); PX = 512
def tc(me): return sum(len(p.vertices) - 2 for p in me.polygons)
def only(*o_):
    bpy.ops.object.select_all(action='DESELECT')
    for o in o_: o.select_set(True)
    bpy.context.view_layer.objects.active = o_[-1]
def shape(o):
    me = o.data; me.calc_loop_triangles(); uv = me.uv_layers[0].data; cn = me.corner_normals; seen = {}; P, U, N, I = [], [], [], []
    for t in me.loop_triangles:
        for l in t.loops:
            v = me.vertices[me.loops[l].vertex_index].co; n = cn[l].vector; u = uv[l].uv; k = (round(v.x, 3), round(v.y, 3), round(v.z, 3), round(u.x, 4), round(u.y, 4))
            if k not in seen: seen[k] = len(P) // 3; P += [round(v.x, 3), round(v.z, 3), round(-v.y, 3)]; U += [round(u.x, 4), round(u.y, 4)]; N += [round(n.x, 2), round(n.z, 2), round(-n.y, 2)]
            I.append(seen[k])
    return {'p': P, 'u': U, 'n': N, 'i': I}
def feet(o):
    v = np.array([p.co[:] for p in o.data.vertices]); lo = v[:, 2].min(); w = v[v[:, 2] < 4.5]; s = .4; mn = w[:, :2].min(0) - 1; g = np.ceil((w[:, :2].max(0) + 1 - mn) / s).astype(int); m = np.zeros(g, bool); ij = ((w[:, :2] - mn) / s).astype(int); m[ij[:, 0], ij[:, 1]] = True
    for a in range(g[0]):
        j = np.flatnonzero(m[a]); 
        if len(j): m[a, j[0]:j[-1] + 1] = True
    left = m.copy(); X, Y = np.meshgrid(np.arange(g[0]), np.arange(g[1]), indexing='ij'); bad = np.argwhere(~m); C = []; total = m.sum()
    cand = np.argwhere(m); D = np.array([np.sqrt(((bad - c) ** 2).sum(1).min()) for c in cand])
    while left.sum() > .07 * total and len(C) < 9:
        best = max(range(len(cand)), key=lambda k: left[(X - cand[k][0]) ** 2 + (Y - cand[k][1]) ** 2 < D[k] ** 2].sum()); c, r = cand[best], D[best]; left[(X - c[0]) ** 2 + (Y - c[1]) ** 2 < r * r] = False
        x, y = mn + (c + .5) * s; near = v[(v[:, 0] - x) ** 2 + (v[:, 1] - y) ** 2 < (r * s) ** 2]; C.append([round(x, 2), round(-y, 2), round(r * s, 2), round(float(np.percentile(near[:, 2], 90)), 2)])
    return C, round(float(left.sum() / total), 3), round(float(lo), 2)
try:
    sheetN, sheetC = np.zeros((PX * 2, PX * 2, 4), np.float32), np.zeros((PX * 2, PX * 2, 4), np.float32)
    for q in range(4):
        bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=f'{src}/SM_Crag_{q + 1}.fbx'); S = bpy.context.scene
        hi = [o for o in bpy.data.objects if o.type == 'MESH' and not o.name.startswith('UCX')][0]; only(hi); bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        lo = hi.copy(); lo.data = hi.data.copy(); S.collection.objects.link(lo); only(lo); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.002); bpy.ops.object.mode_set(mode='OBJECT')
        def cut(n):
            m = lo.modifiers.new('d', 'DECIMATE'); m.ratio = n / tc(lo.data); m.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
        cut(1500); bpy.ops.object.shade_smooth()
        while lo.data.uv_layers: lo.data.uv_layers.remove(lo.data.uv_layers[0])
        lo.data.uv_layers.new(name='UVMap'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=.01); bpy.ops.object.mode_set(mode='OBJECT')
        hm = bpy.data.materials.new('col'); hm.use_nodes = True; N, L = hm.node_tree.nodes, hm.node_tree.links; a = N.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; e = N.new('ShaderNodeEmission'); L.new(a.outputs[0], e.inputs[0]); L.new(e.outputs[0], N['Material Output'].inputs['Surface']); hi.data.materials.clear(); hi.data.materials.append(hm)
        lm = bpy.data.materials.new('low'); lm.use_nodes = True; t = lm.node_tree.nodes.new('ShaderNodeTexImage'); lm.node_tree.nodes.active = t; lo.data.materials.clear(); lo.data.materials.append(lm)
        S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.render.threads_mode = 'FIXED'; S.render.threads = max(2, os.cpu_count() // 2); S.cycles.samples = 4; k = max(hi.dimensions); x0, y0 = (q % 2) * PX, (q // 2) * PX
        for kind, sheet in (('NORMAL', sheetN), ('EMIT', sheetC)):
            im = bpy.data.images.new(kind, PX, PX, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; t.image = im; only(hi, lo); kw = dict(normal_space='OBJECT', normal_r='POS_X', normal_g='POS_Z', normal_b='NEG_Y') if kind == 'NORMAL' else {}
            bpy.ops.object.bake(type=kind, use_selected_to_active=True, cage_extrusion=k * .02, max_ray_distance=k * .05, margin=10, **kw); px = np.empty(PX * PX * 4, np.float32); im.pixels.foreach_get(px); sheet[y0:y0 + PX, x0:x0 + PX] = px.reshape(PX, PX, 4)
        near = shape(lo); n1 = tc(lo.data); cut(360); far = shape(lo); C, miss, low = feet(hi)
        for g in (near, far): g['u'] = [round((v * PX + (x0 if i % 2 == 0 else y0)) / (PX * 2), 5) for i, v in enumerate(g['u'])]
        R['crags'].append({'near': near, 'far': far, 'feet': C}); R.setdefault('info', []).append([n1, tc(lo.data), len(near['p']) // 3, 'uncovered', miss, 'low', low, 'circles', len(C)])
    for n, sh in (('N', sheetN), ('C', sheetC)):
        sh[..., 3] = 1; sh = sh.copy() if n == 'N' else sh.reshape(PX, 2, PX, 2, 4).mean((1, 3)); im = bpy.data.images.new('sheet' + n, sh.shape[1], sh.shape[0]); im.colorspace_settings.name = 'Non-Color'; im.pixels.foreach_set(sh.ravel()); im.filepath_raw = f'{out}/crag_{n}.webp'; im.file_format = 'WEBP'; im.save(quality=78); R['info'].append([n, round(os.path.getsize(im.filepath_raw) / 1024), 'KB'])
    R['info'].append(['s', round(time.time() - T0)])
except Exception: R['error'] = traceback.format_exc()[-1200:]
json.dump(R, open(f'{out}/crags.json', 'w'))
