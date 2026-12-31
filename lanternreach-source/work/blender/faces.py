"""Trial faces for the web game: Unreal's head sculpt (people_faces.py, only read) in a stylized shape. Pictures only.
blender --background --factory-startup --python faces.py -- <outdir> old|new who ..."""
import bpy, sys, os, traceback, time, numpy as np
sys.dont_write_bytecode = True
UE = os.path.expanduser("~") + r"\Documents\Lanternreach-UE\Tools\art\blender"; sys.path.insert(0, UE)
out, style, *who = sys.argv[sys.argv.index('--') + 1:]
from sculpt import *
FACES = {}; pi = np.pi
cranium = lambda: ball((0, 1.2, 173.2), (7.5, 9.5, 8.3))
np_top = lambda f: (lambda P: np.maximum(f(P), 143.0 - P[:, 2]))
blob = lambda p, c, r: np.exp(-(((p - v(*c)) / v(*r)) ** 2).sum(1))
src = open(os.path.join(UE, "people_faces.py"), encoding="utf-8").read(); exec(compile(src[:src.index("def crowd(")], "faces", "exec")); i = src.index("def swept(q)"); exec(compile(src[i:src.index("def base_hair(")], "hair", "exec"))
CAST = {  # skin, hair, iris, hair shape, face
    "jory": dict(skin=(.80, .50, .34), hair=(.30, .12, .035), iris=(.10, .24, .36), cut="short", old="m1", new=dict(fem=0, jaw=1.06, nose=1.02, brow=.9, lip=.95, eye=.84, age=.1, bone=.9, frown=-.2, thick=1.12, beard=.5, iris=(.05, .125, .19), smile=.22)),
    "saffa": dict(skin=(.46, .245, .145), hair=(.022, .014, .012), iris=(.16, .08, .03), cut="bun", old="f2", new=dict(fem=1, jaw=.90, nose=.80, brow=.35, lip=1.3, eye=.94, age=.0, bone=.95, frown=-.1, beard=0, iris=(.12, .052, .018), smile=.18)),
}
BOLD = style in ("story", "carved"); CUT = {"carved": (2600, 620, 70), "aclight": (2900, 800, 110), "acbold": (1300, 460, 60)}.get(style)  # triangles of skin, hair, brows
if style != "old":
    BIG = 1.72 if BOLD else 1.36; EYE = (3.78, 6.35, 168.9) if BOLD else (3.46, 7.02, 169.35); LID, HALF = 1.40 * BIG, 1.30 * BIG

    def lids(c, x):  # a clear almond: the top arch is highest a little inside, the outer corner sits higher
        s = np.sqrt(np.clip(1 - x * x, 0, 1)); mid = EYE[2] + (.12 + .10 * c["fem"]) * x
        return mid + .60 * BIG * c["eye"] * s ** .8 * (1 - .12 * x), mid - .40 * BIG * s * (1 + .10 * x)

    def bare(c):  # fewer, bigger planes: brow, cheekbone, jaw and chin each read on their own
        j, n, b, fem, bone, fr = c["jaw"], c["nose"], c["brow"], c["fem"], c["bone"], c["frown"]; w = .5 + .5 * j
        f = blend(2.4, cranium(), ball((0, 5.0, 166.4), (5.3 * w, 5.2, 5.8)), ball((0, 3.6, 162.3), (4.6 * j, 5.6, 3.3)))
        f = blend(1.7, f, pair(chain([(6.0 * w, .4, 167.5), (5.15 * j, 1.8, 162.7 + .5 * fem), (1.7 * j, 8.1, 159.6 + .3 * fem)], [1.35, 1.45 - .3 * fem, 1.4 - .2 * fem])), ball((0, 8.8, 159.8 + .3 * fem), (1.95 * j, 1.75, 1.6)))
        f = blend(2.4, f, pair(ball((3.7, 5.7, 165.4 + .3 * fem), (2.75, 3.0, 3.0))), ball((0, 5.3, 160.8), (4.0, 4.2, 1.9)))
        f = blend(1.6, f, pair(capsule((4.3, 7.0, 167.0 + .35 * fem), (6.15 * w, 2.8, 168.4), 1.15 + .35 * bone, .75 + .2 * bone)))
        f = blend(1.1, f, pair(capsule((1.2, 9.5, 171.9 - .3 * fr), (5.2, 7.0, 172.6), .55 + .4 * b, .42 + .3 * b)), ball((0, 9.1, 171.8), (1.4, .9 + .3 * b, 1.0)))
        f = blend(1.3, f, ball((0, 6.3, 162.9), (3.5, 4.3, 2.6)))
        f = carve(f, pair(ball((3.8, 10.9, 169.3), (3.1, 3.3, 2.15)) if BOLD else ball((3.6, 11.0, 169.55), (2.75, 3.0, 1.75))), 1.0)
        q = .47 + .47 * n
        nose = blend(.6, chain([(0, 9.5, 170.8), (0, 10.4 + .2 * n, 168.6), (0, 11.2 + .5 * n, 166.75)], [.70 * q, .72 * q, .74 * q], .25), ball((0, 11.35 + .5 * n, 166.45), (.98 * q, .85, .80)), ball((0, 10.1, 166.7), (1.2 * q, 1.5, 1.1)))
        nose = blend(.3, nose, pair(ball((1.12 * q, 10.5 + .15 * n, 166.05), (.62 * q, .95, .66)))); f = blend(.6, f, nose)
        f = carve(f, pair(ball((.55 * q, 10.95 + .3 * n, 165.3), (.30 * q, .55, .36))), .14); f = carve(f, capsule((0, 11.3, 164.7), (0, 11.5, 163.7), .24), .4)
        r = rot_x(-10); ear = pair(ball((7.45, .5, 168.5), (.55, 1.75, 2.75), r)); a = np.linspace(-.5, 4.3, 11)
        rim = [(7.95 - .25 * abs(np.sin(t / 2)), .35 - 1.6 * np.sin(t) - .1 * np.cos(t), 168.6 + 2.5 * np.cos(t) - .25 * np.sin(t)) for t in a]
        ear = blend(.25, carve(ear, pair(ball((8.2, .75, 168.6), (.62, 1.15, 1.8), r)), .25), pair(chain(rim, [.32] * 11, .1)), pair(ball((7.75, .9, 166.1), (.42, .62, .75))))
        return blend(.45, f, ear)

    def lips(c, f):
        L, W, k, s = c["lip"], 2.55 - .15 * c["fem"], .62 + .38 * c["lip"], c.get("smile", 0)
        up = [onto(f, x, MOUTH_Z + z + s * (x / W) ** 2, o) for x, z, o in ((0, .28, .04), (.45, .42, .06), (1.05, .32, .02), (1.75, .18, -.05), (W, .02, -.10))]
        lo = [onto(f, x, MOUTH_Z - z + s * (x / W) ** 2, o) for x, z, o in ((0, .50, .06), (.65, .48, .08), (1.35, .33, 0), (W - .1, .04, -.10))]
        li = [onto(f, x, MOUTH_Z + z + s * (x / W) ** 2, .34 - .30 * (x / W) ** 2) for x, z in ((0, -.03), (.4, .03), (1.0, .02), (1.7, .0), (W + .15, .03))]
        return pair(chain(up, [.27 * k, .34 * k, .31 * k, .22 * k, .08], .1)), pair(chain(lo, [.45 * k, .45 * k, .34 * k, .09], .1)), pair(chain(li, [.10, .095, .09, .085, .07]))

    def skin_tint(c):  # broad brushed colour: warm in the middle of the face, cooler at the jaw, darker under the planes
        def f(p, n):
            q = p.copy(); q[:, 0] = np.abs(q[:, 0]); col = np.ones((len(p), 3), np.float32) * (.80 + (.05 if style.startswith("ac") else .13) * noise(p, 1.9, 3) + .09 * noise(p * v(1, 1, .45), .55, 5))[:, None]
            def lay(k, m):
                nonlocal col; k = np.clip(k, 0, 1)[:, None]; col = col * (1 - k) + col * np.array(m, np.float32) * k
            lay(np.clip(-n[:, 2] * 1.3, 0, 1) * .75, (.74, .60, .60)); lay(np.clip(n[:, 2] * 1.3 - .35, 0, 1) * .5, (1.12, 1.06, .98)); lay(.55 * blob(q, (5.6, 5.2, 164.6), (1.5, 3.4, 2.2)), (.78, .66, .64)); lay(.38 * blob(q, (4.7, 8.0, 166.6), (2.0, 2.6, 1.5)) + .6 * blob(q, (0, 11.9, 166.4), (1.4, 1.2, 1.0)) + .6 * blob(q, (7.9, .3, 168.5), (1, 2.2, 3.2)), (1.0, .76, .70))
            lay(.35 * blob(q, (0, 9, 176), (6, 5, 4)), (1.02, .99, .90)); lay((.22 + c["beard"]) * np.clip(1.2 * blob(q, (0, 7.5, 160.2), (6.2, 6, 3.2)), 0, 1), (.80, .80, .82)); lay(.45 * blob(q, (3.4, 9.0, 170.6), (2.4, 2.2, 1.0)), (.74, .58, .58))
            up, lo, line = c["_lips"]; d = np.minimum(up(p), lo(p)); lay(np.clip((.10 - d) / .10, 0, 1) * (p[:, 1] > 8), (.86, .62, .58) if c["fem"] else (.90, .75, .71)); lay(np.clip((.13 - line(p)) / .1, 0, 1) * .9, (.40, .24, .24)); lay(blob(q, (.55, 11.1, 165.35), (.33, .5, .28)), (.40, .26, .24))
            x = eye_x(p); near = (np.abs(x) < 1.15) & (p[:, 1] > 7); u, dn = lids(c, np.clip(x, -1, 1)); lay(np.clip((.06 - c["_lash"](p)) / .05, 0, 1), (.05, .035, .035)); lay(near * np.exp(-((p[:, 2] - u - .42) / .16) ** 2) * .6, (.58, .42, .40)); lay(near * np.exp(-((p[:, 2] - dn + .02) / .10) ** 2) * .6, (.70, .48, .46))
            return col
        return f

    def eye_tint(c):  # big dark-rimmed iris tucked under the lid, lit from below, one clear glint, whites in shade
        iris = np.array(c["iris"], np.float32)
        def f(p, n):
            q = p.copy(); q[:, 0] = np.abs(q[:, 0]); d = (q - v(*EYE)) / (BIG * 1.06); dx, dz = d[:, 0] + .02, d[:, 2] - .10; r, front = np.hypot(dx, dz), d[:, 1] > 0; u, _ = lids(c, np.clip(eye_x(p), -1, 1))
            col = np.tile(np.array([.60, .55, .51], np.float32), (len(p), 1)); R = .66; m = front & (r < R); low = np.clip(.55 - dz / R * .75, .25, 1.5)[:, None]; col[m] = np.sqrt(np.clip(iris[None] * 1.7 * low, 0, 1))[m]; k = np.clip((r - .50) / .12, 0, 1)[:, None]; col[m] = (col * (1 - .85 * k))[m]; col[front & (r < .29)] = .01
            col = col * np.clip(1 - .75 * np.exp(-np.clip(u - p[:, 2], 0, 9) / .34), .15, 1)[:, None]; gx = (np.abs(p[:, 0]) - EYE[0]) * np.sign(p[:, 0]) / BIG; g = (np.clip((.13 - np.hypot(gx + .17, dz - .17)) / .03, 0, 1) * front)[:, None]; return col * (1 - g) + g
        return f

def warp(p):
    q = p.copy(); z = p[:, 2]; low = np.clip((166 - z) / 8, 0, 1); neck = np.clip((159.5 - z) / 3, 0, 1) * np.clip((7.5 - p[:, 1]) / 2, 0, 1); q[:, 2] = np.where(z < 166, 166 - (166 - z) * .84, z); k = 1.05 - .30 * neck; q[:, 0] *= k; q[:, 1] = q[:, 1] * (1 - .22 * neck); return q

def obj(name, f, lo, hi, step, tint, base, rough, sss=0):
    p, n, t = mesh(f, lo, hi, step); p = np.asarray(p, np.float32); p0 = p
    if BOLD: p = warp(p)
    if CUT and name != "eye":
        me = bpy.data.meshes.new(name); me.from_pydata((p * .01).tolist(), [], np.asarray(t).tolist()); at = me.color_attributes.new("Col", "FLOAT_COLOR", "POINT"); c = np.ones((len(p), 4), np.float32); c[:, :3] = np.clip(tint(p0, n), 0, 1) ** 2.2 * np.array(base, np.float32); at.data.foreach_set("color", c.ravel())
        o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); d = o.modifiers.new("d", "DECIMATE"); d.ratio = dict(zip(("skin", "hair", "brow"), CUT))[name] / len(t)
        if style != "carved": d.use_symmetry, d.symmetry_axis = name != "hair", "X"
        if style != "carved" and name == "skin":  # fine cuts round the eyes, nose and mouth, big planes everywhere else
            g = o.vertex_groups.new(name="fine"); q = p0.copy(); q[:, 0] = np.abs(q[:, 0]); wt = np.clip(1.3 * blob(q, (3.46, 8.6, 169.4), (2.6, 3, 1.6)) + 1.0 * blob(q, (0, 10.0, 162.7), (3.5, 4, 1.05)) + .8 * blob(q, (0, 11.4, 166.4), (1.9, 2, 1.5)), 0, 1); lv = np.round(wt * 10).astype(int)
            for k_ in range(1, 11): g.add(np.nonzero(lv == k_)[0].tolist(), k_ / 10, "REPLACE")
            d.vertex_group, d.invert_vertex_group, d.vertex_group_factor = "fine", True, (.8 if style == "aclight" else .12)
        dg = bpy.context.evaluated_depsgraph_get(); m2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = m2
        if style != "carved":  # one colour to a facet, except where the paint draws something (lashes, lips)
            col = np.zeros(len(m2.vertices) * 4, np.float32); m2.color_attributes["Col"].data.foreach_get("color", col); col = col.reshape(-1, 4); vi = np.zeros(len(m2.loops), int); m2.loops.foreach_get("vertex_index", vi); co = np.zeros(len(m2.vertices) * 3, np.float32); m2.vertices.foreach_get("co", co); co = co.reshape(-1, 3) * 100; co[:, 0] = np.abs(co[:, 0])
            L = col[vi].reshape(-1, 3, 4); flat = np.repeat(L.mean(1)[:, None], 3, 1); k_ = np.clip(1.3 * blob(co, (3.46, 8.6, 169.4), (2.3, 3, 1.4)) + 1.6 * blob(co, (0, 10.0, 162.7), (3.4, 4, 1.0)), 0, 1)[vi].reshape(-1, 3, 1) if name == "skin" else 0
            m2.color_attributes.remove(m2.color_attributes["Col"]); at = m2.color_attributes.new("Col", "FLOAT_COLOR", "CORNER"); at.data.foreach_set("color", (L * k_ + flat * (1 - k_)).astype(np.float32).ravel())
        m2.shade_flat(); print("TRIS", name, len(m2.polygons)); mat(o, name, rough, 0); return o
    me = bpy.data.meshes.new(name); me.from_pydata((p * .01).tolist(), [], np.asarray(t).tolist()); at = me.color_attributes.new("Col", "FLOAT_COLOR", "POINT"); c = np.ones((len(p), 4), np.float32); c[:, :3] = np.clip(tint(p0, n), 0, 1) ** 2.2 * np.array(base, np.float32); at.data.foreach_set("color", c.ravel()); me.normals_split_custom_set_from_vertices(np.asarray(n).tolist())
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); mat(o, name, rough, sss); return o

def mat(o, name, rough, sss):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = rough; b.inputs["Subsurface Weight"].default_value = sss; b.inputs["Subsurface Scale"].default_value = .006; a = m.node_tree.nodes.new("ShaderNodeVertexColor"); a.layer_name = "Col"; m.node_tree.links.new(a.outputs[0], b.inputs["Base Color"]); o.data.materials.clear(); o.data.materials.append(m)

def brows(c, f):
    s = c["frown"]; fem = c["fem"]; lift = .55 if style != "old" else 0
    new = style != 'old'
    if BOLD: return pair(chain([onto(f, x, z, .12) for x, z in ((1.3, 172.0), (2.7, 172.75), (4.3, 172.85), (6.0, 171.7))], [.52 - .12 * fem, .58 - .2 * fem, .46 - .16 * fem, .12], .2))
    if new: return pair(blend(.4, *[capsule(onto(f, x, z, .02), onto(f, x + dx, z + dz, .10), a, .07) for x, z, dx, dz, a in ((1.15, 171.55, .75, .75, .26), (1.7, 171.7, 1.0, .62, .30 - .05 * fem), (2.5, 171.95, 1.1, .45, .31 - .08 * fem), (3.4, 172.1, 1.1, .15, .29 - .08 * fem), (4.2, 172.1, 1.1, -.35, .23 - .06 * fem), (4.9, 171.85, .8, -.6, .14))]))
    pts = [onto(f, x, z + lift, .10) for x, z in ((1.25, 171.15 - .25 * s), (2.6, 171.75), (4.0, 172.0 + .15 * fem), (5.35, 171.35))]; return pair(chain(pts, [.30, .36 - .1 * fem, .28 - .08 * fem, .08], .15))

try:
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes["Background"]; bg.inputs[0].default_value = (.42, .47, .55, 1); bg.inputs[1].default_value = .75
    for e, rot, col in ((3.2, (-.95, .55, 0), (1, .93, .84)), (1.3, (1.1, -.9, .3), (.7, .82, 1))): d = bpy.data.lights.new("l", "SUN"); d.energy, d.angle, d.color = e, .08, col; o = bpy.data.objects.new("l", d); o.rotation_euler = rot; sc.collection.objects.link(o)
    cd = bpy.data.cameras.new("c"); cam = bpy.data.objects.new("c", cd); sc.collection.objects.link(cam); sc.camera = cam; cd.lens = 112; sc.render.engine = "CYCLES"; pr = bpy.context.preferences.addons["cycles"].preferences; pr.compute_device_type = "OPTIX"; pr.get_devices()
    for d in pr.devices: d.use = True
    sc.cycles.device, sc.cycles.samples, sc.cycles.use_denoising = "GPU", 32, True; sc.view_settings.view_transform = "AgX"; sc.render.resolution_x, sc.render.resolution_y = 640, 780
    for k in who:
        t0 = time.time(); C = CAST[k]; c = dict(FACES[C["old"]]) if style == "old" else dict(C["new"]); c.update(dict(nose=c["nose"] * 1.22, jaw=c["jaw"] * (.94 if c["fem"] else 1.08), eye=c["eye"] * 1.02, thick=c.get("thick", 1) * .9) if BOLD else {}); f = head(c)
        A = [obj("skin", f, (-11, -13, 151), (11, 15, 184), .16, skin_tint(c), C["skin"], .5, .2), obj("eye", pair(ball(EYE, LID - .06)), (-7, 3, 166), (7, 11, 173), .07, eye_tint(c), (1, 1, 1), .12)]
        h = crop(.75, 162.5) if C["cut"] == "short" else blend(.8, crop(.55, 163.5, .4), ball((0, -9.4, 177.6), (4, 3.6, 3.8)))
        if C["cut"] == "short": h = blend(.35, h, *[capsule((x, 5.6 - abs(x) * .3, 180.6 - .12 * x * x), (x * 1.12 + 1.7, 9.6 - abs(x + 1.7) * .42, 175.6 + b), 1.25, .22) for x, b in ((-5.2, -1.2), (-3.4, .4), (-1.8, -.5), (-.2, .5), (1.6, -.3), (3.2, -.6))], *[capsule((sx * 6.2, y, 178), (sx * 7.5, y - 1.6, 170.6 + .5 * i), 1.35, .3) for sx in (-1, 1) for i, y in enumerate((3.6, 1.0, -2.0))])
        g = (lambda P: .16 * np.sin(np.arctan2(P[:, 0], P[:, 2] - 172) * 15 + 9 * noise(P, 2.6, 5))) if C["cut"] == "short" else (lambda P: .10 * np.sin(np.arctan2(P[:, 0], P[:, 1] + 9) * 44))
        ht = lambda p, n: np.repeat((.72 + .22 * noise(p * v(1, .3, .6), .7, 7) + 1.1 * g(p))[:, None], 3, 1)
        A += [obj("hair", grow(h, g), (-11, -15, 159), (11, 14, 187), .15, ht, C["hair"], .62), obj("brow", brows(c, f), (-7, 5, 168), (7, 13, 175), .07, lambda p, n: np.repeat((.8 + .3 * noise(p, .3, 4))[:, None], 3, 1), tuple(.8 * x for x in C["hair"]), .7)]
        for i, a in enumerate((0, .6)):
            cam.location = (np.sin(a) * 1.02, np.cos(a) * 1.02 + .02, 1.695); cam.rotation_euler = (np.pi / 2, 0, np.pi - a); sc.render.filepath = os.path.join(out, f"trial-{style}-{k}-{i}.png"); bpy.ops.render.render(write_still=True)
        for o in A: bpy.data.objects.remove(o)
        print("FACE", k, style, round(time.time() - t0, 1), "s")
except Exception: traceback.print_exc()
