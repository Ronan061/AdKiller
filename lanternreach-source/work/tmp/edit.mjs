import fs from 'fs'; let s = fs.readFileSync('work/blender/heads.py', 'utf8'); const a = s.indexOf('def cut('), b = s.indexOf('try:\n    bpy.ops');
s = s.slice(0, a) + `def save(name, p, t, col, fine):   # half a head, x >= 0: work/heads.mjs carves and mirrors it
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
`; s = s.replace('from mathutils.bvhtree import BVHTree\n', '').replace(/SKIN, BROW = .*\n/, '').replace('thick=1.12', 'thick=.98').replace('thick=1.05', 'thick=.94'); fs.writeFileSync('work/blender/heads.py', s);
