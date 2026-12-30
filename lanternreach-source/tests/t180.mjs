// two players together in Dunehold with its new homes, stalls and townspeople (local matchmaking server)
import { open, sleep } from './harness.mjs';
const h = await open({ width: 640, height: 300 }, 1, process.argv[2] || 'dist'); const { b, errs } = h;
const pages = [h.p]; { const p = await b.newPage(); await p.setViewport({ width: 640, height: 300, deviceScaleFactor: 1, isMobile: true, hasTouch: true }); pages.push(p); }
const url = h.url('lanternreach.html') + '?sig=127.0.0.1:9000';
await Promise.all(pages.map(p => p.goto(url, { waitUntil: 'load', timeout: 300000 }))); await sleep(1500);
await Promise.all(pages.map((p, i) => p.evaluate(i => { lanternreach.startAs(['bram', 'wren'][i]); lanternreach.S.tut = 9; }, i))); await sleep(2000);
await pages[0].evaluate(() => lanternreach.NET.host({ name: 'P0', hero: 'bram', tree: 'valor', lvl: 1, eq: {} }));
let code = ''; for (let i = 0; i < 40 && !code; i++) { await sleep(500); code = await pages[0].evaluate(() => lanternreach.NET.state === 'on' ? lanternreach.NET.code : ''); }
await pages[1].evaluate(c => lanternreach.NET.join(c, { name: 'P1', hero: 'wren', tree: 'thorn', lvl: 1, eq: {} }), code);
for (let i = 0; i < 60; i++) { await sleep(500); if ((await Promise.all(pages.map(p => p.evaluate(() => lanternreach.NET.roster.size === 2)))).every(Boolean)) break; }
const out = { code: !!code };
const spots = [[319 + 6, 2405 + 3], [319 + 2, 2405 - 5]];
await Promise.all(pages.map((p, i) => p.evaluate(([x, z]) => { lanternreach.dbg.tp(x, z); }, spots[i]))); await sleep(8000);
const look = () => Promise.all(pages.map(p => p.evaluate(() => { const L = lanternreach; return [...L.others.values()].map(o => ({ d: +Math.hypot(o.x - L.player.x, o.z - L.player.z).toFixed(1), vis: o.g.visible, y: +o.g.position.y.toFixed(2), floor: +L.dbg.hAt(o.x, o.z).toFixed(2) })); })));
out.seen = await look();
await pages[1].evaluate(() => { lanternreach.dbg.setJoy(0.6, -1); }); await sleep(3000); await pages[1].evaluate(() => { lanternreach.dbg.setJoy(0, 0); }); await sleep(3000);
out.afterWalk = await look();
out.errs = errs.filter(e => !/GPU|WebGL|swiftshader|GL Driver/i.test(e)).slice(0, 4);
console.log(JSON.stringify(out)); await h.close();
