# slim an Unreal model for the web game: blender -b -P slim.py -- <in.fbx> <out folder> <triangles> <picture size>
import bpy, sys, os, json, time, math, traceback
from mathutils import Vector
src, out, tris, px = sys.argv[sys.argv.index('--') + 1:][:4]; tris, px = int(tris), int(px); name = os.path.splitext(os.path.basename(src))[0]; R = {'name': name}; T = time.time()
def tc(o): return sum(len(p.vertices) - 2 for p in o.data.polygons)
def only(*os_):
    bpy.ops.object.select_all(action='DESELECT')
    for o in os_: o.select_set(True)
    bpy.context.view_layer.objects.active = os_[-1]
try:
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=src); S = bpy.context.scene
    ms = [o for o in bpy.data.objects if o.type == 'MESH' and not o.name.startswith('UCX')]; only(*ms)
    if len(ms) > 1: bpy.ops.object.join()
    hi = bpy.context.view_layer.objects.active; bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    lo = hi.copy(); lo.data = hi.data.copy(); S.collection.objects.link(lo); lo.name = name + '_web'; only(lo)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=0.002); bpy.ops.object.mode_set(mode='OBJECT')
    m = lo.modifiers.new('d', 'DECIMATE'); m.ratio = tris / tc(lo); m.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
    bpy.ops.object.shade_smooth()
    while lo.data.uv_layers: lo.data.uv_layers.remove(lo.data.uv_layers[0])
    lo.data.uv_layers.new(name='UVMap'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.008); bpy.ops.object.mode_set(mode='OBJECT')
    R['hi'], R['lo'] = tc(hi), tc(lo); R['size_hi'], R['size_lo'] = [round(v, 2) for v in hi.dimensions], [round(v, 2) for v in lo.dimensions]
    grey = bpy.data.materials.new('grey'); grey.use_nodes = True; g = grey.node_tree.nodes['Principled BSDF']; g.inputs['Base Color'].default_value = (.36, .34, .31, 1); g.inputs['Roughness'].default_value = .85
    hi.data.materials.clear(); hi.data.materials.append(grey)
    mat = bpy.data.materials.new(name); mat.use_nodes = True; N, L = mat.node_tree.nodes, mat.node_tree.links; b = N['Principled BSDF']; b.inputs['Base Color'].default_value = (.36, .34, .31, 1); b.inputs['Roughness'].default_value = .85
    lo.data.materials.clear(); lo.data.materials.append(mat)
    im = bpy.data.images.new(name + '_N', px, px); im.colorspace_settings.name = 'Non-Color'; t = N.new('ShaderNodeTexImage'); t.image = im; N.active = t
    S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.render.threads_mode = 'FIXED'; S.render.threads = max(2, (os.cpu_count() or 8) // 2); S.cycles.samples = 4
    k = max(hi.dimensions); only(hi, lo); bpy.ops.object.bake(type='NORMAL', use_selected_to_active=True, cage_extrusion=k * .02, max_ray_distance=k * .05, margin=8)
    im.filepath_raw = os.path.join(out, name + '_N.png'); im.file_format = 'PNG'; im.save(); R['bake_s'] = round(time.time() - T, 1)
    nm = N.new('ShaderNodeNormalMap'); L.new(t.outputs['Color'], nm.inputs['Color']); L.new(nm.outputs['Normal'], b.inputs['Normal'])
    only(lo); glb = os.path.join(out, name + '_web.glb'); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', use_selection=True, export_image_format='WEBP', export_image_quality=80); R['glb_KB'] = round(os.path.getsize(glb) / 1024)
    before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=glb); back = [o for o in bpy.data.objects if o not in before and o.type == 'MESH'][0]; bpy.context.view_layer.update(); R['back'] = tc(back); R['size_back'] = [round(v, 2) for v in back.dimensions]; R['back_images'] = [n.image.name for n in back.data.materials[0].node_tree.nodes if n.type == 'TEX_IMAGE']
    plain = lo.copy(); plain.data = lo.data.copy(); S.collection.objects.link(plain); plain.data.materials.clear(); plain.data.materials.append(grey); lo.hide_render = True
    w = hi.dimensions.x * 1.12; back.parent = None; hi.location, plain.location, back.location = (0, 0, 0), (w, 0, 0), (2 * w, 0, 0); h = hi.dimensions.z
    sun = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN')); sun.data.energy = 4; sun.data.angle = .03; sun.rotation_euler = (math.radians(50), 0, math.radians(-40)); S.collection.objects.link(sun)
    W = bpy.data.worlds.new('w'); W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = (.45, .55, .7, 1); W.node_tree.nodes['Background'].inputs[1].default_value = .5; S.world = W
    c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); S.collection.objects.link(c); S.camera = c; c.data.type = 'ORTHO'; c.data.ortho_scale = w * 3.05; bb = [hi.matrix_world @ Vector(v) for v in hi.bound_box]; cz = sum(v.z for v in bb) / 8; cx = sum(v.x for v in bb) / 8
    d = Vector((0, -1, .3)).normalized(); c.location = Vector((cx + w, 0, cz)) + d * 80; c.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
    S.render.resolution_x = 1800; S.render.resolution_y = 520; S.cycles.samples = 24; S.view_settings.view_transform = 'AgX'; S.render.filepath = os.path.join(out, name + '_compare.png'); bpy.ops.render.render(write_still=True); R['total_s'] = round(time.time() - T, 1); R['ok'] = True
except Exception: R['error'] = traceback.format_exc()[-900:]
open(os.path.join(out, name + '.json'), 'w').write(json.dumps(R))
