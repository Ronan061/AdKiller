"""The game's own carved heads (the user's choice: half-realistic faces cut into planes). Unreal's sculpt is only read.
blender --background --factory-startup --python heads.py -- <workdir>   ->  <workdir>/tmp/head-<name>.json, one process per name: -- <workdir> m|f|mo|fo"""
import sys, os, json, traceback; W, which = sys.argv[sys.argv.index('--') + 1:][:2]
sys.argv = sys.argv[:sys.argv.index('--') + 1] + [W, 'aclight']; s = open(os.path.join(W, 'blender', 'faces.py'), encoding='utf-8').read(); exec(compile(s[:s.index('\ntry:\n    bpy.ops.wm.read_factory')], 'faces', 'exec'))
OPT = {'m': dict(fem=0, jaw=1.06, nose=1.0, brow=.9, lip=.95, eye=.84, age=.1, bone=.9, frown=-.1, thick=.98, beard=.35, smile=.24), 'f': dict(fem=1, jaw=.90, nose=.80, brow=.35, lip=1.25, eye=.94, age=0, bone=.95, frown=-.1, beard=0, smile=.24),
       'mo': dict(fem=0, jaw=1.03, nose=1.12, brow=1.05, lip=.72, eye=.74, age=1, bone=1.0, frown=.1, thick=.94, beard=.45, smile=.2), 'fo': dict(fem=1, jaw=.93, nose=.92, brow=.5, lip=.9, eye=.80, age=1, bone=1.0, frown=0, beard=0, smile=.24)}
to = lambda p: np.stack([p[:, 0] * .0112, 1.7625 + (p[:, 2] - 170) * .0115, p[:, 1] * .0112 + .004], 1)   # Unreal's centimetres to the wardrobe's metres
young = bare
def bare(c):
    f = young(c)
    if c['age'] < .5: return f
    f = carve(f, pair(ball((5.0, 7.6, 163.9), (1.5, 1.6, 2.1))), 1.3); f = carve(f, pair(capsule((1.75, 10.6, 166.0), (3.1, 8.9, 162.4), .22)), .7); f = carve(f, pair(capsule((.8, 10.2, 173.9), (3.6, 8.9, 174.3), .13)), .5); return blend(.8, f, pair(ball((3.9, 6.6, 160.3), (1.1, 1.3, 1.0))))
def save(name, p, t, col, fine):   # half a head, x >= 0: work/heads.mjs carves and mirrors it
    with open(os.path.join(W, 'tmp', name + '.bin'), 'wb') as h: np.array([len(p), len(t)], np.int32).tofile(h); to(p).astype(np.float32).tofile(h); np.asarray(col, np.float32).tofile(h); np.asarray(fine, np.float32).tofile(h); np.asarray(t, np.int32).tofile(h)
try:
    c = dict(OPT[which]); f = head(c); c['_lash'] = lambda p: np.full(len(p), 9., np.float32); fem = c['fem']
    p, n, t = mesh(f, (0, -13, 151.87), (11, 15, 184), .16); p, n = np.asarray(p, np.float32), np.asarray(n, np.float32)
    fine = np.clip(1.3 * blob(p, (3.46, 8.6, 169.4), (2.6, 3, 1.6)) + 1.0 * blob(p, (0, 10.0, 162.7), (3.5, 4, 1.05)) + .8 * blob(p, (0, 11.4, 166.4), (1.9, 2, 1.5)), 0, 1)
    save('skin-' + which, p, t, np.clip(skin_tint(c)(p, n), 0, 1.3) ** 2.2, fine)
    b, bn, bt = mesh(brows(c, f), (0, 5, 168), (7, 13, 175), .07); save('brow-' + which, np.asarray(b, np.float32), bt, np.full((len(b), 3), .8), np.zeros(len(b)))
    v_, x_ = [], np.linspace(-.93, 1.07, 8)   # the dark edge of the upper lid, one clean strip
    for i, x in enumerate(x_):
        u = float(lids(c, np.array([min(x, 1.)]))[0][0]) - EYE[2]; X = x * HALF; k = np.sin(np.pi * min(1, (i + .5) / 6.2)) if i < 4 else 1
        for dz, r in ((-.06, .07), (.10 + (.12 + .10 * fem) * k, .16 + .06 * fem)): z = u + dz + (.10 * fem if i == 7 and dz > 0 else 0); v_.append((EYE[0] + X, EYE[1] + np.sqrt(max(.05, (LID + r) ** 2 - X * X * .85 - z * z)), EYE[2] + z))
    save('lash-' + which, np.array(v_), [q_[::-1] for i in range(7) for q_ in ((2 * i, 2 * i + 2, 2 * i + 1), (2 * i + 1, 2 * i + 2, 2 * i + 3))], np.full((16, 3), .03), np.zeros(16)); json.dump(dict(eye=EYE, lid=LID, big=BIG), open(os.path.join(W, 'tmp', 'eye-' + which + '.json'), 'w'))
except Exception: open(os.path.join(W, 'tmp', 'head-' + which + '.err'), 'w').write(traceback.format_exc())
