// does any villager or driver stand inside something solid?
import { open, sleep } from './harness.mjs';
const root = process.argv[2] || 'dist';
const h = await open({ width: 844, height: 390 }, 1, root); const { p, errs } = h;
await p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 }); await sleep(1500);
const r = await p.evaluate(async () => { const L = lanternreach; L.startAs('bram'); await new Promise(r => setTimeout(r, 2000));
  const bad = []; for (const n of L.npcs) { if (n.x > 1500 || n.away) continue; const [cx, cz] = L.dbg.collide(n.x, n.z, 0.3); const d = Math.hypot(cx - n.x, cz - n.z); if (d > 0.05) bad.push([n.id, +d.toFixed(2)]); }
  return { npcs: L.npcs.length, blocked: bad }; });
console.log(root, JSON.stringify(r), 'errs', JSON.stringify(errs.filter(e => !/GPU|WebGL|swiftshader|GL Driver/i.test(e)).slice(0, 4))); await h.close();
