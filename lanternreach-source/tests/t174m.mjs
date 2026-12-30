// frame times in and around Frostwatch and the usual towns, plus load time, for comparing builds
import { open, sleep } from './harness.mjs';
const root = process.argv[2] || 'dist';
const h = await open({ width: 844, height: 390 }, 1, root); const { p, errs } = h;
const t0 = Date.now(); await p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => window.lanternreach && document.getElementById('loading') && document.getElementById('loading').hidden, { timeout: 300000 }).catch(() => {}); const load = (Date.now() - t0) / 1000;
await sleep(1500);
await p.evaluate(async () => { const L = lanternreach; L.startAs('bram'); L.S.tut = 9; setInterval(() => { L.player.hp = 1e9; for (const m of L.mobs) m.def.aggro = 0; L.WX.force('clear'); }, 300); });
await sleep(4000);
const D2R = Math.PI / 180, out = { load: +load.toFixed(1) };
// city places: [name, angle, distance, look toward angle, distance]
const CITYP = [['fw outside far', 95, 150, 95, 60], ['fw gate street', 95, 45, 95, 20], ['fw forge', 95, 14, 95, 0], ['fw market', 200, 22, 20, 22], ['fw outside gate', 95, 112, 95, 60]];
for (const [nm, a, r, b, q] of CITYP) out[nm] = await p.evaluate(async ([a, r, b, q]) => { const L = lanternreach, D = Math.PI / 180, [cx, cz] = L.dbg.WP(-8, -114), x = cx + Math.cos(a * D) * r, z = cz + Math.sin(a * D) * r, X = cx + Math.cos(b * D) * q, Z = cz + Math.sin(b * D) * q; L.dbg.tp(x, z); L.dbg.yaw(Math.atan2(x - X, z - Z)); L.dbg.pitch(0.14); L.dbg.dist(9); await new Promise(r => setTimeout(r, 5000));
  const t = []; let last = performance.now(); await new Promise(res => { let n = 0; const f = () => { const now = performance.now(); t.push(now - last); last = now; if (++n < 25) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); }); t.sort((a, b) => a - b); const i = L.renderer.info.render; return { ms: Math.round(t[Math.floor(t.length / 2)]), max: Math.round(t[t.length - 1]), calls: i.calls, ktris: Math.round(i.triangles / 1000) }; }, [a, r, b, q]);
const SUNP = [['sun plaza', -63, 5, -20, 0], ['sun bazaar', 70, 6, 40, 0], ['sun from desert road 95m', 0, 95, 0, 0], ['sun from desert 240m', 0, 240, 0, 0], ['sun from snow side 100m', 0, -100, 0, 0], ['sun from snow side 190m', 0, -190, 0, 0]];
for (const [nm, a, b, c, d] of SUNP) out[nm] = await p.evaluate(async ([a, b, c, d]) => { const L = lanternreach, [cx, cz] = L.dbg.WP(58, 210), X = cx + 19.3, x = X + a, z = cz + b, tx = X + c, tz = cz + d; L.dbg.tp(x, z); L.dbg.yaw(Math.atan2(x - tx, z - tz)); L.dbg.pitch(0.14); L.dbg.dist(9); await new Promise(r => setTimeout(r, 7000));
  const t = []; let last = performance.now(); await new Promise(res => { let n = 0; const f = () => { const now = performance.now(); t.push(now - last); last = now; if (++n < 25) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); }); t.sort((a, b) => a - b); const i = L.renderer.info.render; return { ms: Math.round(t[Math.floor(t.length / 2)]), max: Math.round(t[t.length - 1]), calls: i.calls, ktris: Math.round(i.triangles / 1000) }; }, [a, b, c, d]);
for (const [nm, x, z, yaw] of [['village', 4, 58, 2.6], ['forest', 50, -5, 0.8], ['snowroad', 80, -164, 2.2], ['well', 6, 50, 0.6], ['kettle', 100, -150, 2.4], ['murkholm', 6, -268, 0.8], ['dunehold', 56, 266, 3.4], ['palmwell', 0, 360, 3.0]]) {
  out[nm] = await p.evaluate(async ([x, z, yaw]) => { const L = lanternreach, [wx, wz] = L.dbg.WP(x, z); L.dbg.tp(wx, wz); L.dbg.yaw(yaw); L.dbg.pitch(0.16); L.dbg.dist(11); await new Promise(r => setTimeout(r, 4000));
    const t = []; let last = performance.now(); await new Promise(res => { let n = 0; const f = () => { const now = performance.now(); t.push(now - last); last = now; if (++n < 25) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
    t.sort((a, b) => a - b); const i = L.renderer.info.render; return { ms: Math.round(t[Math.floor(t.length / 2)]), max: Math.round(t[t.length - 1]), calls: i.calls, ktris: Math.round(i.triangles / 1000) }; }, [x, z, yaw]);
}
for (const [nm, u, v, lu, lv] of [['farm gate', -44, 0, 0, 0], ['farm yard', -48, 4, -60, 0], ['farm field', -5, 0, 30, 0], ['farm pasture', -14, -36, 10, -40], ['farm sheep', 0, 30, 0, 40]]) {
  out[nm] = await p.evaluate(async ([u, v, lu, lv]) => { const L = lanternreach, [X, Z] = L.dbg.WP(46, 61), x = X + u, z = Z + v; L.dbg.tp(x, z); L.dbg.yaw(Math.atan2(x - X - lu, z - Z - lv)); L.dbg.pitch(0.15); L.dbg.dist(10); await new Promise(r => setTimeout(r, 5000));
    const t = []; let last = performance.now(); await new Promise(res => { let n = 0; const f = () => { const now = performance.now(); t.push(now - last); last = now; if (++n < 25) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
    t.sort((a, b) => a - b); const i = L.renderer.info.render; return { ms: Math.round(t[Math.floor(t.length / 2)]), max: Math.round(t[t.length - 1]), calls: i.calls, ktris: Math.round(i.triangles / 1000) }; }, [u, v, lu, lv]);
}
console.log(root, JSON.stringify(out), 'errs', JSON.stringify(errs.filter(e => !/GPU|WebGL|swiftshader|GL Driver/i.test(e)).slice(0, 4))); await h.close();
