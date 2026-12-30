import bpy, json, sys, glob, os
src = sys.argv[sys.argv.index('--') + 1]; R = {}
for n in ['SM_Lantern_Post', 'SM_House_Cottage_1', 'SM_Pine_1', 'SM_Crag_1', 'SM_Palm_1']:
    f = os.path.join(src, n + '.fbx')
    if not os.path.exists(f): R[n] = 'missing'; continue
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=f)
    ms = [o for o in bpy.data.objects if o.type == 'MESH' and not o.name.startswith('UCX')]
    R[n] = {'MB': round(os.path.getsize(f) / 1e6, 1), 'objects': [(o.name, sum(len(p.vertices) - 2 for p in o.data.polygons), [round(x, 2) for x in o.dimensions], [u.name for u in o.data.uv_layers], [a.name for a in o.data.color_attributes], [s.material.name if s.material else None for s in o.material_slots]) for o in ms][:6], 'images': [i.name for i in bpy.data.images]}
open(sys.argv[-1], 'w').write(json.dumps(R, indent=1))
