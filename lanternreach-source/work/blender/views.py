# front, side, back and close views of one Unreal cottage: blender -b -P views.py -- <fbx folder> <out folder> <n>
import bpy, sys, os, json, math
from mathutils import Vector
src, out, n = sys.argv[sys.argv.index('--') + 1:][:3]; bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; bpy.ops.import_scene.fbx(filepath=f'{src}/SM_House_Cottage_{n}.fbx')
o = [x for x in bpy.data.objects if x.type == 'MESH' and not x.name.startswith('UCX')][0]; col = {'Plaster': (.62, .56, .45), 'Timber': (.16, .08, .04), 'Stone': (.3, .28, .26), 'Roof': (.22, .13, .1), 'Glass': (.9, .6, .2), 'Iron': (.04, .04, .05), 'Leafy': (.1, .25, .04), 'Snow': (.85, .88, .95), 'Adobe': (.7, .52, .34), 'Paint': (.12, .4, .42)}
for m in o.data.materials:
    m.use_nodes = True; p = m.node_tree.nodes.get('Principled BSDF'); k = m.name.split('.')[0]
    if p and k in col: p.inputs['Base Color'].default_value = (*col[k], 1); p.inputs['Roughness'].default_value = .9
M = o.matrix_world; B = {}
for p in o.data.polygons:
    b = B.setdefault(o.data.materials[p.material_index].name, [[9e9] * 3, [-9e9] * 3])
    for v in p.vertices:
        c = M @ o.data.vertices[v].co
        for i in range(3): b[0][i] = min(b[0][i], c[i]); b[1][i] = max(b[1][i], c[i])
json.dump({k: [[round(x, 2) for x in y] for y in b] for k, b in B.items()}, open(f'{out}/views{n}.json', 'w'))
L = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN')); L.data.energy = 3; S.collection.objects.link(L); W = bpy.data.worlds.new('w'); W.use_nodes = True; W.node_tree.nodes['Background'].inputs[1].default_value = .8; W.node_tree.nodes['Background'].inputs[0].default_value = (.7, .75, .85, 1); S.world = W
c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); S.collection.objects.link(c); S.camera = c; c.data.type = 'ORTHO'; c.data.ortho_scale = 10
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.render.threads_mode = 'FIXED'; S.render.threads = max(2, os.cpu_count() // 4); S.cycles.samples = 10; S.cycles.use_denoising = True; S.render.resolution_x = 900; S.render.resolution_y = 900
for t, d in (('front', (1, 0, 0)), ('left', (0, -1, 0)), ('right', (0, 1, 0)), ('back', (-1, 0, 0))):
    d = Vector(d); c.location = Vector((0, 0, 4)) + d * 40; c.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); L.rotation_euler = (d + Vector((.3, .3, .8))).to_track_quat('Z', 'Y').to_euler(); S.render.filepath = f'{out}/v{n}_{t}.png'; bpy.ops.render.render(write_still=True)
