# several Unreal models on one shelf: blender -b -P shelf.py -- <fbx folder> <out png> <spacing> name name ...
import bpy, sys, os, json, math
from mathutils import Vector
src, out, gap, *names = sys.argv[sys.argv.index('--') + 1:]; gap = float(gap); bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; R = []
C = {'wood': (.16, .08, .04), 'timber': (.16, .08, .04), 'stone': (.3, .28, .26), 'glass': (.9, .6, .2), 'iron': (.04, .04, .05), 'snow': (.85, .88, .95), 'leaf': (.1, .22, .05), 'flower': (.7, .2, .25), 'clay': (.62, .42, .27), 'plaster': (.75, .6, .42), 'cloth': (.6, .15, .1), 'bark': (.18, .12, .08), 'fruit': (.9, .4, .05)}
for i, n in enumerate(names):
    b = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=f'{src}/{n}.fbx'); o = [x for x in bpy.data.objects if x not in b and x.type == 'MESH' and not x.name.startswith('UCX')][0]; o.parent = None; o.rotation_euler.z += math.radians(-58); o.location = (i * gap, 0, 0)
    R.append([n, len(o.data.polygons), [round(v, 2) for v in o.dimensions], [m.name for m in o.data.materials if m]])
    for m in o.data.materials:
        if not m: continue
        m.use_nodes = True; p = m.node_tree.nodes.get('Principled BSDF'); k = [q for q in C if q in m.name.lower()]
        if p and k: p.inputs['Base Color'].default_value = (*C[k[0]], 1)
        if p: p.inputs['Roughness'].default_value = .9
json.dump(R, open(out + '.json', 'w')); W = bpy.data.worlds.new('w'); W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = (.6, .68, .8, 1); W.node_tree.nodes['Background'].inputs[1].default_value = .7; S.world = W
L = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN')); L.data.energy = 4; L.rotation_euler = (math.radians(48), 0, math.radians(-35)); S.collection.objects.link(L)
c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); S.collection.objects.link(c); S.camera = c; c.data.type = 'ORTHO'; w = gap * len(names); c.data.ortho_scale = w; h = max(r[2][2] for r in R); d = Vector((0, -1, .3)).normalized(); c.location = Vector((w / 2 - gap / 2, 0, h / 2)) + d * 80; c.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.render.threads_mode = 'FIXED'; S.render.threads = max(2, os.cpu_count() // 4); S.cycles.samples = 12; S.cycles.use_denoising = True; S.render.resolution_x = 1700; S.render.resolution_y = int(1700 * (h * 1.45 + gap * .15) / w); S.render.filepath = out; S.view_settings.view_transform = 'Standard'; bpy.ops.render.render(write_still=True)
