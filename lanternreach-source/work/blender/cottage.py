# one Unreal cottage for the web game: blender -b -P cottage.py -- <fbx folder> <out folder> <n> <picture size>
import bpy, bmesh, sys, os, json, math, time, traceback
import numpy as np
from mathutils import Vector, Matrix
src, out, n, PX = sys.argv[sys.argv.index('--') + 1:][:4]; PX = int(PX); R = {'n': n}; T0 = time.time(); LOW = {'Stone': (.07, 1900), 'Roof': (.055, 1500), 'Snow': (.07, 900)}
def tc(o): return sum(len(p.vertices) - 2 for p in o.data.polygons)
def only(*o_):
    bpy.ops.object.select_all(action='DESELECT')
    for o in o_: o.select_set(True)
    bpy.context.view_layer.objects.active = o_[-1]
def mod(o, kind, **k):
    only(o); m = o.modifiers.new('m', kind)
    for a, b in k.items(): setattr(m, a, b)
    bpy.ops.object.modifier_apply(modifier='m')
def colour(name):
    m = bpy.data.materials.new('hi_' + name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; N.clear(); o = N.new('ShaderNodeOutputMaterial'); e = N.new('ShaderNodeEmission'); L.new(e.outputs[0], o.inputs[0])
    A, B, sc, st = {'Plaster': ((.60, .51, .37), (.44, .36, .25), 1.3, 1), 'Timber': ((.16, .075, .032), (.05, .022, .011), 6, 9), 'Stone': ((.36, .33, .28), (.15, .15, .15), 3.5, 1), 'Roof': ((.17, .115, .085), (.055, .045, .045), 4, 7), 'Glass': ((1, .62, .22), (.75, .33, .08), 3, 1), 'Iron': ((.05, .05, .055), (.02, .02, .025), 5, 1), 'Leafy': ((.12, .24, .05), (.05, .12, .025), 7, 1), 'Snow': ((.86, .9, .96), (.7, .77, .88), 2, 1)}[name]
    uv = N.new('ShaderNodeUVMap'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, st, 1); nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = sc; nz.inputs['Detail'].default_value = 8; L.new(uv.outputs[0], mp.inputs[0]); L.new(mp.outputs[0], nz.inputs['Vector'])
    g = N.new('ShaderNodeNewGeometry'); rp = N.new('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position = .3; rp.color_ramp.elements[0].color = (*B, 1); rp.color_ramp.elements[1].position = .72; rp.color_ramp.elements[1].color = (*A, 1); L.new(nz.outputs[0], rp.inputs[0])
    var = {'Stone': .55, 'Roof': .6, 'Timber': .25}.get(name, 0); mr = N.new('ShaderNodeMapRange'); L.new(g.outputs['Random Per Island'], mr.inputs[0]); mr.inputs[3].default_value = 1 - var * .6; mr.inputs[4].default_value = 1 + var; ao = N.new('ShaderNodeAmbientOcclusion'); ao.samples = 8; ao.inputs['Distance'].default_value = .6; am = N.new('ShaderNodeMapRange'); L.new(ao.outputs['AO'], am.inputs[0]); am.inputs[3].default_value = .28
    if name == 'Glass': am.inputs[3].default_value = .9
    x = N.new('ShaderNodeMath'); x.operation = 'MULTIPLY'; L.new(mr.outputs[0], x.inputs[0]); L.new(am.outputs[0], x.inputs[1]); L.new(rp.outputs[0], e.inputs[0]); L.new(x.outputs[0], e.inputs[1]); return m
def boxes(o): # every loose beam becomes a plain box; bent ones stay as they are, with fewer corners
    bm = bmesh.new(); bm.from_mesh(o.data); bm.normal_update(); left = set(bm.verts); P, F, keep, parts, bent = [], [], [], 0, 0
    while left:
        st = [left.pop()]; vs = [st[0]]
        while st:
            for e in st.pop().link_edges:
                for v in e.verts:
                    if v in left: left.remove(v); vs.append(v); st.append(v)
        fs = {f for v in vs for f in v.link_faces}; parts += 1; co = np.array([v.co[:] for v in vs]); nn = np.array([f.normal[:] for f in fs]); ar = np.array([f.calc_area() for f in fs])
        a = nn[ar.argmax()]; s2 = ar * (np.abs(nn @ a) < .1); b = nn[s2.argmax()] if s2.max() > 0 else np.cross(a, [.3, .5, .8]); b = b - a * (a @ b); b /= np.linalg.norm(b); c = np.cross(a, b); M = np.array([a, b, c]); q = co @ M.T; lo, hi = q.min(0), q.max(0); size = hi - lo
        vol = abs(sum(f.calc_center_median().dot(f.normal) * f.calc_area() for f in fs) / 3); full = float(np.prod(size))
        if max(size) < .07: continue
        if full > 0 and vol / full < .62 and len(fs) > 12: keep += list(fs); bent += 1; continue
        k = len(P); P += [tuple(np.array([(lo, hi)[(i >> j) & 1][j] for j in range(3)]) @ M) for i in range(8)]; F += [tuple(k + i for i in f) for f in ((0, 4, 6, 2), (1, 3, 7, 5), (0, 1, 5, 4), (2, 6, 7, 3), (0, 2, 3, 1), (4, 5, 7, 6))]
    me = bpy.data.meshes.new('b'); me.from_pydata(P, [], F); b = bpy.data.objects.new('b', me); bpy.context.scene.collection.objects.link(b); res = [b]
    if keep:
        ks = set(keep); bmesh.ops.delete(bm, geom=[f for f in bm.faces if f not in ks], context='FACES'); m2 = bpy.data.meshes.new('k'); bm.to_mesh(m2); k = bpy.data.objects.new('k', m2); bpy.context.scene.collection.objects.link(k); mod(k, 'DECIMATE', ratio=min(1, (90 * bent) / max(1, tc(k)))); res.append(k)
    bm.free(); return res, parts, bent
try:
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=f'{src}/SM_House_Cottage_{n}.fbx'); S = bpy.context.scene; hi = [o for o in bpy.data.objects if o.type == 'MESH' and not o.name.startswith('UCX')][0]
    only(hi); bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); names = [m.name.split('.')[0] for m in hi.data.materials]; R['hi'] = tc(hi)
    work = hi.copy(); work.data = hi.data.copy(); S.collection.objects.link(work); only(work); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.separate(type='MATERIAL'); bpy.ops.object.mode_set(mode='OBJECT'); low = []; R['parts'] = {}
    for o in [x for x in bpy.data.objects if x.type == 'MESH' and x != hi]:
        k = o.data.materials[0].name.split('.')[0] if len(o.data.materials) == 1 else names[o.data.polygons[0].material_index]; t0 = tc(o)
        if k in LOW: vox, want = LOW[k]; mod(o, 'REMESH', mode='VOXEL', voxel_size=vox); mod(o, 'DECIMATE', ratio=min(1, want / tc(o))); got = [o]; info = ''
        elif k in ('Timber', 'Iron', 'Glass'): got, p, b = boxes(o); info = f'{p} parts, {b} bent'; bpy.data.objects.remove(o)
        elif k == 'Plaster': mod(o, 'DECIMATE', decimate_type='DISSOLVE', angle_limit=math.radians(4)); got = [o]; info = ''
        else: mod(o, 'DECIMATE', ratio=min(1, 900 / t0)); got = [o]; info = ''
        for g in got: g.data.materials.clear(); g.data.materials.append(bpy.data.materials.get('lo_glass' if k == 'Glass' else 'lo') or bpy.data.materials.new('lo_glass' if k == 'Glass' else 'lo'))
        R['parts'][k] = [t0, sum(tc(g) for g in got), info]; low += got
    # nobody sees what is under the ground or wholly inside the walls
    only(*low); bpy.ops.object.join(); lo = bpy.context.view_layer.objects.active; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    from mathutils.bvhtree import BVHTree
    bm = bmesh.new(); bm.from_mesh(lo.data); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.normal_update(); tree = BVHTree.FromBMesh(bm); dead = []; dirs = [Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e))) for e in (-.25, .15, .5, .95) for a in [i * math.pi / 6 for i in range(12)]]
    for f in bm.faces:
        pts = [f.calc_center_median()] + [v.co.lerp(f.calc_center_median(), .15) for v in f.verts]
        if max(v.co.z for v in f.verts) < -.45 or not any(tree.ray_cast(p + f.normal * .004, d)[0] is None for p in pts for d in dirs if d.dot(f.normal) > .05): dead.append(f)
    bmesh.ops.delete(bm, geom=dead, context='FACES'); bm.to_mesh(lo.data); bm.free(); R['hidden'] = len(dead); R['lo'] = tc(lo)
    only(lo); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(40))
    while lo.data.uv_layers: lo.data.uv_layers.remove(lo.data.uv_layers[0])
    lo.data.uv_layers.new(name='UVMap'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.0015); bpy.ops.uv.pack_islands(margin=.0015, rotate=True); bpy.ops.object.mode_set(mode='OBJECT')
    R['px_per_m'] = round(PX * math.sqrt(sum(abs(sum(lo.data.uv_layers[0].data[p.loop_indices[i]].uv.cross(lo.data.uv_layers[0].data[p.loop_indices[(i + 1) % len(p.vertices)]].uv) for i in range(len(p.vertices)))) / 2 for p in lo.data.polygons) / sum(p.area for p in lo.data.polygons)))
    for i, k in enumerate(names): hi.data.materials[i] = colour(k)
    S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.render.threads_mode = 'FIXED'; S.render.threads = max(2, os.cpu_count() // 2); S.cycles.samples = 6; ims = {}
    for kind in ('EMIT', 'NORMAL'):
        im = ims[kind] = bpy.data.images.new(kind, PX, PX); im.colorspace_settings.name = 'sRGB' if kind == 'EMIT' else 'Non-Color'
        for m in lo.data.materials:
            m.use_nodes = True; t = m.node_tree.nodes.get(kind) or m.node_tree.nodes.new('ShaderNodeTexImage'); t.name = kind; t.image = im; m.node_tree.nodes.active = t
        only(hi, lo); bpy.ops.object.bake(type=kind, use_selected_to_active=True, cage_extrusion=.09, max_ray_distance=.22, margin=4); im.filepath_raw = f'{out}/cottage{n}_{kind}.webp'; im.file_format = 'WEBP'; im.save(quality=82); R[kind] = round(os.path.getsize(im.filepath_raw) / 1024)
    R['baked_s'] = round(time.time() - T0); me = lo.data; me.calc_loop_triangles(); uv = me.uv_layers[0].data; cn = me.corner_normals; G = [{'p': [], 'n': [], 'u': [], 'i': [], 's': {}} for _ in range(2)]
    gi = [1 if m.name.startswith('lo_glass') else 0 for m in me.materials]
    for t in me.loop_triangles:
        g = G[gi[t.material_index]]
        for l in t.loops:
            v = me.vertices[me.loops[l].vertex_index].co; N = cn[l].vector; u = uv[l].uv; k = (round(v.x, 3), round(v.y, 3), round(v.z, 3), round(u.x, 4), round(u.y, 4), round(N.x, 1), round(N.y, 1))
            if k not in g['s']: g['s'][k] = len(g['p']) // 3; g['p'] += [round(v.y, 3), round(v.z, 3), round(v.x, 3)]; g['n'] += [round(N.y, 2), round(N.z, 2), round(N.x, 2)]; g['u'] += [round(u.x, 5), round(u.y, 5)] # the front faces +z in the game
            g['i'].append(g['s'][k])
    for g in G: del g['s']
    R['corners'] = [len(g['p']) // 3 for g in G]; json.dump(G, open(f'{out}/cottage{n}.json', 'w'))
    for m in lo.data.materials: # and a look at both
        N, L = m.node_tree.nodes, m.node_tree.links; e = N.new('ShaderNodeNormalMap'); L.new(N['NORMAL'].outputs[0], e.inputs['Color']); b = N['Principled BSDF']; L.new(N['EMIT'].outputs[0], b.inputs['Base Color']); L.new(e.outputs[0], b.inputs['Normal']); b.inputs['Roughness'].default_value = .9
    for m in hi.data.materials:
        N, L = m.node_tree.nodes, m.node_tree.links; e = [x for x in N if x.type == 'EMISSION'][0]; b = N.new('ShaderNodeBsdfDiffuse'); L.new(e.inputs[0].links[0].from_socket, b.inputs[0]); L.new(b.outputs[0], [x for x in N if x.type == 'OUTPUT_MATERIAL'][0].inputs[0])
    for i, o in enumerate((hi, lo)): o.rotation_euler.z = math.radians(-90 + 35); o.location.x = i * 11.5
    L = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN')); L.data.energy = 4; L.rotation_euler = (math.radians(48), 0, math.radians(-35)); S.collection.objects.link(L); W = bpy.data.worlds.new('w'); W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = (.5, .6, .75, 1); W.node_tree.nodes['Background'].inputs[1].default_value = .7; S.world = W
    c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); S.collection.objects.link(c); S.camera = c; c.data.type = 'ORTHO'; c.data.ortho_scale = 23; d = Vector((0, -1, .22)).normalized(); c.location = Vector((5.75, 0, 3.4)) + d * 60; c.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); S.cycles.samples = 16; S.cycles.use_denoising = True; S.render.resolution_x = 1800; S.render.resolution_y = 820; S.view_settings.view_transform = 'Standard'; S.render.filepath = f'{out}/cottage{n}_compare.png'; bpy.ops.render.render(write_still=True); R['s'] = round(time.time() - T0)
except Exception: R['error'] = traceback.format_exc()[-1300:]
json.dump(R, open(f'{out}/cottage{n}_info.json', 'w'))
