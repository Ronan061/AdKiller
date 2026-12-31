import fs from 'fs'; let s = fs.readFileSync('work/blender/faces.py', 'utf8'); const r = (a, b) => { if (s.split(a).length !== 2) throw new Error(a); s = s.replace(a, () => b); };
r('if BOLD and style == "carved" and name != "eye":', 'if CUT and name != "eye":');
r('BOLD = style in ("story", "carved")', 'BOLD = style in ("story", "carved"); CUT = {"carved": (2600, 620, 70), "aclight": (2000, 800, 90), "acbold": (1050, 420, 60)}.get(style)  # triangles of skin, hair, brows');
const a = s.indexOf('d = o.modifiers.new("d", "DECIMATE")'), b = s.indexOf('m2.shade_flat();'); if (a < 0 || b < 0) throw 1;
s = s.slice(0, a) + `d = o.modifiers.new("d", "DECIMATE"); d.ratio = dict(zip(("skin", "hair", "brow"), CUT))[name] / len(t)
        if style != "carved": d.use_symmetry, d.symmetry_axis = name != "hair", "X"
        if style != "carved" and name == "skin":  # fine cuts round the eyes, nose and mouth, big planes everywhere else
            g = o.vertex_groups.new(name="fine"); q = p0.copy(); q[:, 0] = np.abs(q[:, 0]); wt = np.clip(1.25 * blob(q, (3.46, 8.6, 169.4), (2.5, 3, 1.7)) + 1.1 * blob(q, (0, 10.5, 162.6), (3.2, 3, 1.3)) + .8 * blob(q, (0, 11.4, 166.4), (1.9, 2, 1.5)), 0, 1); lv = np.round(wt * 10).astype(int)
            for k_ in range(1, 11): g.add(np.nonzero(lv == k_)[0].tolist(), k_ / 10, "REPLACE")
            d.vertex_group, d.invert_vertex_group, d.vertex_group_factor = "fine", True, 1.0
        dg = bpy.context.evaluated_depsgraph_get(); m2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = m2
        if style != "carved":  # one colour to a facet, except where the paint draws something (lashes, lips)
            col = np.zeros(len(m2.vertices) * 4, np.float32); m2.color_attributes["Col"].data.foreach_get("color", col); col = col.reshape(-1, 4); vi = np.zeros(len(m2.loops), int); m2.loops.foreach_get("vertex_index", vi); co = np.zeros(len(m2.vertices) * 3, np.float32); m2.vertices.foreach_get("co", co); co = co.reshape(-1, 3) * 100; co[:, 0] = np.abs(co[:, 0])
            L = col[vi].reshape(-1, 3, 4); flat = np.repeat(L.mean(1)[:, None], 3, 1); k_ = np.clip(1.3 * blob(co, (3.46, 8.6, 169.4), (2.3, 3, 1.4)) + 1.2 * blob(co, (0, 10.5, 162.6), (3, 3, 1.1)), 0, 1)[vi].reshape(-1, 3, 1) if name == "skin" else 0
            m2.color_attributes.remove(m2.color_attributes["Col"]); at = m2.color_attributes.new("Col", "FLOAT_COLOR", "CORNER"); at.data.foreach_set("color", (L * k_ + flat * (1 - k_)).astype(np.float32).ravel())
        ` + s.slice(b);
// calmer paint and crisper planes under the chisel
r('(.80 + .13 * noise(p, 1.9, 3)', '(.80 + (.05 if style.startswith("ac") else .13) * noise(p, 1.9, 3)');
fs.writeFileSync('work/blender/faces.py', s);
