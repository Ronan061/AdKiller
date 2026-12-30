// what one square of map costs, for each of the maps: its dots and what is drawn on them
import { open, sleep } from './harness.mjs';
const h = await open({ width: 640, height: 360 }, 1, 'work/probe/dist'); const { p } = h; p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 90000 }).catch(() => {});
for (;;) { try { if (await p.evaluate(() => !!(window.__MAP && document.getElementById('loading').hidden))) break; } catch (e) { } await sleep(100); }
await sleep(9000); if (process.env.PLAYCPU) await p.emulateCPUThrottling(+process.env.PLAYCPU);
console.log(JSON.stringify(await p.evaluate(() => { const o = []; for (const [cv, s] of [...__MAP.askMap.sheets]) { const { B, S } = s, n = Math.ceil(B / 16) + 4; const r = { S, B, left: s.left }; let a = performance.now(); for (const [u, v] of [[0.4, 0.4], [0.55, 0.5]]) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) s.dot(Math.floor(B * u) + i, Math.floor(B * v) + j); r.dots = +((performance.now() - a) / 2).toFixed(1); a = performance.now(); const w = S / 16; for (const t of [6, 8]) { s.g.save(); s.g.beginPath(); s.g.rect(t * w, 7 * w, w, w); s.g.clip(); s.over({ x0: t * w, y0: 7 * w, x1: t * w + w, y1: 7 * w + w }); s.g.restore(); } s.g.getImageData(0, 0, 1, 1); r.over = +((performance.now() - a) / 2).toFixed(1); o.push(r); } return o; })));
await h.close(); process.exit(0);
