// long walks and rides across zone borders with drawing switched off: how long each frame takes, the longest ones, and whether ground is there under the hero
import { open, sleep } from './harness.mjs';
const root = process.argv[2] || 'dist', speed = +(process.argv[3] || 0.2), tag = process.argv[4] || '';
const FAKE = () => { const real = window.requestAnimationFrame.bind(window); window.__F = null; window.requestAnimationFrame = cb => { if (!window.__F) return real(cb); window.__F.q.push(cb); return 1; };
  window.__go = async ms => { window.__F = { q: [], t: performance.now(), ms }; for (let k = 0; k < 50 && !window.__F.q.length; k++) await new Promise(r => setTimeout(r, 100)); };
  window.__step = n => { const F = window.__F; for (let i = 0; i < n; i++) { F.t += F.ms; const q = F.q; F.q = []; for (const c of q) c(F.t); } }; };
const h = await open({ width: 640, height: 360 }, 1, root); const { p, errs } = h; await p.evaluateOnNewDocument(FAKE);
await p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 }); await sleep(1500);
const r = await p.evaluate(async (speed) => { const L = lanternreach, D = L.dbg, w = ms => new Promise(r => setTimeout(r, ms)); L.startAs('bram'); await w(2500); L.S.tut = 9; L.gainXP(400000); setInterval(() => { L.player.hp = 1e9; for (const m of L.mobs) m.def.aggro = 0; }, 300); D.norender(true); await __go(1000 / 60); __step(60);
  const P = L.player, T = L.world.terrain, legs = [[46, 61], [50, -5], [80, -120], [80, -164], [40, -230], [6, -268], [-70, 10], [-8, 48], [30, 140], [56, 266]].map(([a, b]) => D.WP(a, b));
  const box = (m) => { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); return m.geometry.boundingBox; };
  const ground = (x, z) => T.children.some(m => { if (!m.visible || !m.geometry) return false; const b = box(m), px = x - m.position.x, pz = z - m.position.z; return px >= b.min.x - 0.5 && px <= b.max.x + 0.5 && pz >= b.min.z - 0.5 && pz <= b.max.z + 0.5; });
  const t = [], spikes = []; let miss = 0, checks = 0, fall = 0; let [x, z] = legs[0]; D.tp(x, z); P.x = x; P.z = z; __step(120);
  for (let i = 1; i < legs.length; i++) { const [tx, tz] = legs[i]; for (let k = 0; k < 20000; k++) { const dx = tx - x, dz = tz - z, d = Math.hypot(dx, dz); if (d < speed) break; x += dx / d * speed; z += dz / d * speed; P.x = x; P.z = z; D.yaw(Math.atan2(-dx, -dz)); const a = performance.now(); __step(1); const dt = performance.now() - a; t.push(dt); if (dt > 16.7) spikes.push([Math.round(x), Math.round(z), Math.round(dt)]); if (k % 15 === 0) { checks++; if (!ground(x, z)) miss++; if (P.y < D.hAt(x, z) - 1) fall++; } } }
  const s = [...t].sort((a, b) => a - b), q = f => +s[Math.floor(s.length * f)].toFixed(1);
  return { frames: t.length, mid: q(0.5), p95: q(0.95), p99: q(0.99), max: +s[s.length - 1].toFixed(1), over8: t.filter(v => v > 8.3).length, over16: t.filter(v => v > 16.7).length, over33: t.filter(v => v > 33).length, groundMissing: miss + '/' + checks, below: fall, spikes };
}, speed);
delete r.spikes; console.log(root, tag, JSON.stringify(r), 'errs', JSON.stringify(errs.filter(e => !/GPU|WebGL|swiftshader|GL Driver/i.test(e)).slice(0, 3))); await h.close();
