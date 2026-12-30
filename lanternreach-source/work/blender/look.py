# quick look at all cottages from the front corner, counted: blender -b -P look.py -- <fbx folder> <out folder>
import bpy, sys, os, json, math
from mathutils import Vector
src, out = sys.argv[sys.argv.index('--') + 1:][:2]; R = []; bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; col = {'Plaster': (.62, .56, .45), 'Timber': (.12, .07, .04), 'Stone': (.3, .28, .26), 'Roof': (.22, .11, .07), 'Glass': (.8, .55, .2), 'Iron': (.04, .04, .05)}
for i, n in enumerate(list(range(1, 14))):
    b = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=f'{src}/SM_House_Cottage_{n}.fbx'); o = [x for x in bpy.data.objects if x not in b and x.type == 'MESH' and not x.name.startswith('UCX')][0]; o.parent = None
    R.append([n, len(o.data.polygons), [round(v, 1) for v in o.dimensions], [m.name for m in o.data.materials]]); o.rotation_euler.z += math.radians(-90 + 32); o.location = ((i % 5) * 15, -(i // 5) * 26, 0)
    for m in o.data.materials:
        m.use_nodes = True; k = m.name.split('.')[0]; p = m.node_tree.nodes.get('Principled BSDF')
        if p and k in col: p.inputs['Base Color'].default_value = (*col[k], 1); p.inputs['Roughness'].default_value = .85
json.dump(R, open(f'{out}/look.json', 'w'))
L = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN')); L.data.energy = 4; L.rotation_euler = (math.radians(48), 0, math.radians(-35)); S.collection.objects.link(L); W = bpy.data.worlds.new('w'); W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = (.5, .6, .75, 1); W.node_tree.nodes['Background'].inputs[1].default_value = .6; S.world = W
c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); S.collection.objects.link(c); S.camera = c; c.data.type = 'ORTHO'; c.data.ortho_scale = 76; d = Vector((0, -1, .42)).normalized(); c.location = Vector((30, -26, 3)) + d * 120; c.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); c.data.clip_end = 400
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.render.threads_mode = 'FIXED'; S.render.threads = max(2, os.cpu_count() // 2); S.cycles.samples = 12; S.cycles.use_denoising = True; S.render.resolution_x = 1900; S.render.resolution_y = 1000; S.render.filepath = f'{out}/cottages.png'; bpy.ops.render.render(write_still=True)
