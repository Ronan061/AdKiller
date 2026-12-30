// the big map straight after starting and the chart of a cave, on a given build; also the finished maps, to compare builds dot by dot
import { open, sleep } from './harness.mjs'; import fs from 'fs';
const root = process.argv[2], tag = process.argv[3]; const h = await open({ width: 844, height: 390 }, 1, root); const { p, errs } = h; p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 90000 }).catch(() => {});
for (;;) { try { if (await p.evaluate(() => !!(window.lanternreach && document.getElementById('loading').hidden))) break; } catch (e) { } await sleep(100); }
fs.mkdirSync('shots/maps', { recursive: true }); const shot = n => p.screenshot({ path: `shots/maps/${tag}-${n}.png` });
await p.evaluate(() => { lanternreach.startAs('bram'); lanternreach.S.tut = 9; setInterval(() => { lanternreach.player.hp = 1e9; for (const m of lanternreach.mobs) m.def.aggro = 0; }, 200); });
await sleep(700); await p.evaluate(() => document.getElementById('mm').click()); const open1 = await p.evaluate(() => !document.getElementById('map').hidden);
await sleep(300); await shot('big-0.3s'); await sleep(2500); await shot('big-3s'); await sleep(9000); await shot('big-12s');
await p.evaluate(() => document.querySelectorAll('[data-close]').forEach(x => x.click())); await sleep(400);
const cave = await p.evaluate(() => { const L = lanternreach, c = L.CAVES[0]; L.dbg.tp(c.cx, c.cz); L.player.x = c.cx; L.player.z = c.cz; return c.id; }); await sleep(500); await shot('cave-0.5s');
await p.evaluate(() => document.getElementById('mm').click()); await sleep(300); await shot('cavemap-0.3s'); await sleep(3500); await shot('cavemap-4s');
console.log(root, JSON.stringify({ open1, cave }), 'errs', JSON.stringify(errs.filter(e => !/GPU|WebGL|swiftshader|GL Driver|404/i.test(e)).slice(0, 4))); await h.close(); process.exit(0);
