// walkers and a hero who stands still, in the real game with its real streets: how many come by, how many get past, and a picture. Needs a build that shows window.__ST (never publish that one)
import { open, sleep } from './harness.mjs'; const root = process.argv[2], tag = process.argv[3] || 'x', only = process.argv[4]; const out = {};
const h = await open({ width: 1100, height: 520 }, 2, root); const { p, errs } = h; p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 90000 }).catch(() => {});
for (;;) { try { if (await p.evaluate(() => !!(window.__ST && document.getElementById('loading').hidden))) break; } catch (e) { } await sleep(100); }
await p.evaluate(() => { const L = lanternreach; L.startAs('bram'); L.S.tut = 9; setInterval(() => { L.player.hp = 1e9; for (const m of L.mobs) m.def.aggro = 0; L.WX.force('clear'); }, 300); });
// [town, x, z from its middle, look from]: on the ring street, in the middle of the market lane; on the big bridge, in the bazaar, by the dial
const SPOTS = { Frostwatch: [[27.6, 60, 1], [39.6, 200, 1], [42.4, 300, 1]].map(([r, a]) => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r, a]), Sunspan: [[0, 0.65, 90], [60, 0.65, 90], [44.1, 5, 0]] };
for (const town of Object.keys(SPOTS).filter(t => !only || t === only)) for (const [i, [x, z, a]] of SPOTS[town].entries()) {
  const r = await p.evaluate(async ([town, x, z, a, first]) => { const L = lanternreach, T = __ST[town], w = ms => new Promise(r => setTimeout(r, ms)), P = L.player; const at = town === 'Sunspan' ? (() => { const [cx, cz] = L.dbg.WP(58, 210); return [cx, cz]; })() : L.dbg.WP(-8, -114);
    if (first) { L.dbg.tp(at[0] + (town === 'Sunspan' ? 60 : 0), at[1] + (town === 'Sunspan' ? 0 : 26)); for (let k = 0; k < 120 && !(T.street && T.street.ready); k++) await w(250); } const C = T.street; if (!C || !C.ready) return 'no crowd';
    L.dbg.tp(C.X + x, C.Z + z); P.x = C.X + x; P.z = C.Z + z; L.dbg.yaw(a * Math.PI / 180); L.dbg.pitch(0.32); L.dbg.dist(9); await w(1200);
    const st = new Map(), o = { met: 0, past: 0, closest: 9, stuck: 0, hero: [+(P.x - C.X).toFixed(1), +P.y.toFixed(1), +(P.z - C.Z).toFixed(1)] }, t0 = performance.now(); let nearNow = 0;
    while (performance.now() - t0 < 20000) { await new Promise(r => requestAnimationFrame(r)); for (const f of C.folk) { if (f.clip !== 'walk' || f.v === undefined || !f.set || Math.abs(f.y - P.y) > 2) continue; const q = Math.hypot(f.x + C.X - P.x, f.z + C.Z - P.z); let e = st.get(f.i); if (q < 1.9) { if (!e) st.set(f.i, e = { t: performance.now() }); o.closest = Math.min(o.closest, q); } else if (e && q > 3 && !e.done) e.done = 1; } }
    for (const e of st.values()) { if (e.done) { o.met++; o.past++; } else if (performance.now() - e.t > 9000) { o.met++; o.stuck++; } } o.closest = +o.closest.toFixed(2); return o; }, [town, x, z, a, i === 0]);
  out[town + ' ' + (i + 1)] = r; await p.screenshot({ path: `shots/${tag}-${town}-${i + 1}.jpg`, type: 'jpeg', quality: 88 });
}
console.log(root, JSON.stringify(out), 'errs', JSON.stringify(errs.filter(e => !/GPU|WebGL|swiftshader|GL Driver|404/i.test(e)).slice(0, 4))); await h.close(); process.exit(0);
