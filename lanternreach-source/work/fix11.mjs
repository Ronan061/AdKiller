import fs from 'fs'; let s = fs.readFileSync('work/blender/faces.py', 'utf8'); const r = (a, b) => { if (s.split(a).length !== 2) throw new Error(a); s = s.replace(a, () => b); };
r('if style == "new":\n    BIG = 1.36; EYE = (3.46, 7.02, 169.35)', 'BOLD = style in ("story", "carved")\nif style != "old":\n    BIG = 1.72 if BOLD else 1.36; EYE = (3.78, 6.35, 168.9) if BOLD else (3.46, 7.02, 169.35)');
r('ball((3.6, 11.0, 169.55), (2.75, 3.0, 1.75))', 'ball((3.8, 10.9, 169.3), (3.1, 3.3, 2.15)) if BOLD else ball((3.6, 11.0, 169.55), (2.75, 3.0, 1.75))');
r("new = style == 'new'", "new = style != 'old'\n    if BOLD: return pair(chain([onto(f, x, z, .12) for x, z in ((1.3, 172.0), (2.7, 172.75), (4.3, 172.85), (6.0, 171.7))], [.52 - .12 * fem, .58 - .2 * fem, .46 - .16 * fem, .12], .2))");
r('if style == "new" else 0', 'if style != "old" else 0');
// the bolder shape: big upper head, short lower face, slim neck, chunky nose
r('def obj(name, f, lo, hi, step, tint, base, rough, sss=0):\n    p, n, t = mesh(f, lo, hi, step); p = np.asarray(p, np.float32);', `def warp(p):
    q = p.copy(); z = p[:, 2]; low = np.clip((166 - z) / 8, 0, 1); neck = np.clip((159.5 - z) / 3, 0, 1) * np.clip((7.5 - p[:, 1]) / 2, 0, 1); q[:, 2] = np.where(z < 166, 166 - (166 - z) * .84, z); k = 1.05 - .30 * neck; q[:, 0] *= k; q[:, 1] = q[:, 1] * (1 - .22 * neck); return q

def obj(name, f, lo, hi, step, tint, base, rough, sss=0):
    p, n, t = mesh(f, lo, hi, step); p = np.asarray(p, np.float32); p0 = p
    if BOLD: p = warp(p)
    if BOLD and style == "carved" and name != "eye":
        me = bpy.data.meshes.new(name); me.from_pydata((p * .01).tolist(), [], np.asarray(t).tolist()); at = me.color_attributes.new("Col", "FLOAT_COLOR", "POINT"); c = np.ones((len(p), 4), np.float32); c[:, :3] = np.clip(tint(p0, n), 0, 1) ** 2.2 * np.array(base, np.float32); at.data.foreach_set("color", c.ravel())
        o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); d = o.modifiers.new("d", "DECIMATE"); d.ratio = {"skin": 2600, "hair": 620, "brow": 70}[name] / len(t); dg = bpy.context.evaluated_depsgraph_get(); m2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = m2; m2.shade_flat(); print("TRIS", name, len(m2.polygons)); mat(o, name, rough, 0); return o
   `);
r('    m = bpy.data.materials.new(name); m.use_nodes = True; b =', '    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); mat(o, name, rough, sss); return o\n\ndef mat(o, name, rough, sss):\n    m = bpy.data.materials.new(name); m.use_nodes = True; b =');
r('b.inputs["Base Color"]); me.materials.append(m)\n    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o', 'b.inputs["Base Color"]); o.data.materials.clear(); o.data.materials.append(m)');
r('f = head(c)\n', 'c.update(dict(nose=c["nose"] * 1.22, jaw=c["jaw"] * (.94 if c["fem"] else 1.08), eye=c["eye"] * 1.02, thick=c.get("thick", 1) * .9) if BOLD else {}); f = head(c)\n');
fs.writeFileSync('work/blender/faces.py', s);
