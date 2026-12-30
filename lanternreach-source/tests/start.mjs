// The first minutes: time to the title, then play at once: frame times in the forest, riding through Glowcap Wood and at the farm gate, and how soon the small map is there.
// node tests/start.mjs <build folder> <tag> [seconds to stay on the title]      GPU=1 CPU=6 is close to a phone; neither is the old cloud machine
import { open, sleep } from './harness.mjs'; import fs from 'fs';
const root = process.argv[2] || 'dist', tag = process.argv[3] || 'x', wait = +(process.argv[4] || 0);
const h = await open({ width: 844, height: 390 }, 1, root); const { p, errs } = h; const out = { root, tag };
const t0 = Date.now(); p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 }).catch(() => {});
for (;;) { try { if (await p.evaluate(() => !!(window.lanternreach && document.getElementById('loading') && document.getElementById('loading').hidden))) break; } catch (e) { } if (Date.now() - t0 > 180000) throw new Error('no title'); await sleep(50); }
out.title = +((Date.now() - t0) / 1000).toFixed(1); await sleep(wait * 1000); if (process.env.PLAYCPU) await p.emulateCPUThrottling(+process.env.PLAYCPU); // slower only while playing
const r = await p.evaluate(async () => { const L = lanternreach, D = L.dbg, P = L.player, o = { maps: [] }, w = ms => new Promise(r => setTimeout(r, ms));
  // frames: how long each took; the bend of the map is looked at in a copy, so nothing is drawn on it
  const run = async (ms, each) => { const t = []; let last = performance.now(); const end = last + ms; await new Promise(res => { const f = () => { const n = performance.now(); t.push(n - last); each && each(n - last); last = n; n < end ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); }); t.shift(); const s = [...t].sort((a, b) => a - b), q = k => Math.round(s[Math.min(s.length - 1, Math.floor(s.length * k))]); return { n: t.length, mid: q(0.5), p95: q(0.95), max: q(1), over50: t.filter(v => v > 50).length }; };
  // how fine the small map is: mean step between neighbouring dots in its middle, and how much of it is filled
  const mm = () => { const c = document.getElementById('mm'), k = document.createElement('canvas'); k.width = c.width; k.height = c.height; const g = k.getContext('2d', { willReadFrequently: true }); g.drawImage(c, 0, 0); const d = g.getImageData(48, 48, 120, 120).data; let e = 0, full = 0; for (let y = 0; y < 119; y++) for (let x = 0; x < 119; x++) { const i = (y * 120 + x) * 4; if (d[i] + d[i + 1] + d[i + 2] > 24) full++; e += Math.abs(d[i] - d[i + 4]) + Math.abs(d[i + 1] - d[i + 5]) + Math.abs(d[i] - d[i + 480]); } return { sharp: +(e / 14161).toFixed(1), full: Math.round(full / 141.61) }; };
  const pic = async name => { o.maps.push([name, mm(), document.getElementById('mm').toDataURL()]); };
  setInterval(() => { P.hp = 1e9; for (const m of L.mobs) m.def.aggro = 0; L.WX.force('clear'); }, 300);
  const s0 = performance.now(); L.startAs('bram'); L.S.tut = 9; o.startMs = Math.round(performance.now() - s0);
  for (const s of [0.3, 1, 2.5]) { while (performance.now() - s0 < s * 1000) await w(20); await pic('start+' + s); }
  const [fx, fz] = D.WP(50, -5); D.tp(fx, fz); D.yaw(0.8); D.pitch(0.16); D.dist(11); const at = performance.now(); let shot = 0;
  const late = [0.3, 1, 3]; o.forest = await run(10000, () => { if (shot < 3 && performance.now() - at > late[shot] * 1000) { pic('forest+' + late[shot]); shot++; } });
  // riding round Glowcap Wood at the frog's own speed, 15 m a second
  const c = D.WP(50, -5); let a = 0; o.ride = await run(12000, dt => { a += Math.min(dt, 250) / 1000 * 15 / 45; const x = c[0] + Math.cos(a) * 45, z = c[1] + Math.sin(a) * 45; P.x = x; P.z = z; D.yaw(-a + Math.PI); }); await pic('ride end');
  const [X, Z] = D.WP(46, 61); D.tp(X - 44, Z); D.yaw(Math.atan2(-44, 0)); D.pitch(0.15); D.dist(10); const a2 = performance.now(); shot = 0; o.farm = await run(10000, () => { if (shot < 3 && performance.now() - a2 > late[shot] * 1000) { pic('farm+' + late[shot]); shot++; } });
  o.heap = performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : 0; return o; });
fs.mkdirSync('shots/start', { recursive: true }); for (const [n, , u] of r.maps) fs.writeFileSync(`shots/start/${tag}-${n.replace(/\W+/g, '_')}.png`, Buffer.from(u.split(',')[1], 'base64'));
r.maps = Object.fromEntries(r.maps.map(([n, m]) => [n, m.sharp + '/' + m.full + '%'])); await p.screenshot({ path: `shots/start/${tag}-farm-gate.png` });
console.log(JSON.stringify(Object.assign(out, r)), 'errs', JSON.stringify(errs.filter(e => !/GPU|WebGL|swiftshader|GL Driver/i.test(e)).slice(0, 4))); await h.close(); process.exit(0);
