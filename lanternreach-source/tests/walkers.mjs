// Do townspeople get past a hero who stands still? The game's own crowd code, without pictures, on thousands of spots.
// node tests/walkers.mjs <src folder> [detail]      a spot: a walker's own way, 3 to 30 m ahead, and the hero on it or a little beside it
import * as esbuild from 'esbuild'; import fs from 'fs'; import path from 'path';
const src = path.resolve(process.argv[2] || 'src'), detail = process.argv[3];
const show = { name: 'show', setup(b) { b.onLoad({ filter: /(frost-city|sun-city)\.js$/ }, a => ({ contents: fs.readFileSync(a.path, 'utf8') + '\nexport { streetPlan as __plan };', loader: 'js' })); } };
const r = await esbuild.build({ stdin: { contents: `import { crowd } from './crowd.js'; import * as f from './frost-city.js'; import * as s from './sun-city.js'; import * as fp from './frost-plan.js'; import * as sp from './sun-plan.js'; export { crowd, f, s, fp, sp };`, resolveDir: src }, bundle: true, format: 'esm', write: false, plugins: [show], nodePaths: [path.resolve('node_modules')], logLevel: 'error' });
globalThis.document = { createElement: () => ({ getContext: () => new Proxy({}, { get: () => () => ({ addColorStop() { }, data: [] }) }) }) }; globalThis.window = globalThis;
const G = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
const deep = (p, x, z) => Math.hypot(p[0] - x, p[1] - z);
const TOWN = { Frostwatch: { plan: G.f.__plan(), ground: (x, z) => G.fp.floor(x, z) ?? G.fp.CITY.T, wall: (x, z, r) => deep(G.fp.collide(x, z, r) || [x, z], x, z) },
  Sunspan: { plan: G.s.__plan(), ground: (x, z, p) => G.sp.floor(x, z, !p.low) ?? G.sp.SUN.G, wall: (x, z, r, p) => deep(p.low ? G.sp.foot(x, z, r) : G.sp.walk(x, z, r, true), x, z) } };
for (const [name, T] of Object.entries(TOWN)) {
  const make = () => G.crowd(T.plan, T.ground, T.wall), base = make(), dt = 1 / 30, by = {}; let n = 0, ok = 0, inWall = 0, deepest = 0, usual = {}, close = 9, secs = [], bad = [];
  const walkers = base.folk.map((p, i) => i).filter(i => base.folk[i].clip === 'walk');
  // how deep walkers are in walls anyway, with the hero far away
  { const C = make(); for (const i of walkers) { const p = C.folk[i]; for (let k = 0; k < 1500; k++) { C.step(p, dt, 1e4, 1e4, p.y); if (k > 60) usual[i] = Math.max(usual[i] || 0, T.wall(p.x, p.z, 0.25, p)); } } }
  for (const i of walkers) for (const ahead of [4, 11, 19, 30]) for (const beside of [-0.9, -0.45, 0, 0.45, 0.9]) {
    const A = make(), a = A.folk[i]; for (let k = 0; k < 90; k++) A.step(a, dt, 1e4, 1e4, 0); const d0 = a.d; let go = 0, last = [a.x, a.z]; while (go < ahead) { A.step(a, dt, 1e4, 1e4, 0); go += Math.hypot(a.x - last[0], a.z - last[1]); last = [a.x, a.z]; if (a.v === 0) break; }
    let hx = a.x + Math.cos(a.ry) * beside, hz = a.z - Math.sin(a.ry) * beside; const hy = a.y; if (T.wall(hx, hz, 0.45, a) > 0.01) continue; // the hero can't stand there
    const C = make(), p = C.folk[i]; for (let k = 0; k < 90; k++) C.step(p, dt, 1e4, 1e4, 0); let min = 9, met = -1, past = -1, wall = 0;
    for (let k = 0; k < 30 * (ahead / 0.9 + 25); k++) { C.step(p, dt, hx, hz, hy); const q = Math.hypot(p.x - hx, p.z - hz); min = Math.min(min, q); if (q < 1.9 && met < 0) met = k; if (met >= 0) { wall = Math.max(wall, T.wall(p.x, p.z, 0.25, p)); if (q > 3 && past < 0) { past = k; break; } } }
    if (met < 0) continue; n++; const w = T.plan.walks.findIndex(w => w.path === p.P), e = by[w] || (by[w] = [0, 0]); e[1]++; if (past >= 0) { ok++; e[0]++; secs.push((past - met) * dt); } else bad.push([i, w, ahead, beside]); if (usual[i] < 1 && wall > Math.max(0.12, usual[i] + 0.05)) { inWall++; deepest = Math.max(deepest, wall); } close = Math.min(close, min);
  }
  secs.sort((a, b) => a - b); console.log(name, `past ${ok} of ${n} (${(ok / n * 100).toFixed(1)}%)`, 'closest', close.toFixed(2) + ' m', 'seconds: middle', secs[secs.length >> 1]?.toFixed(1), 'longest', secs[secs.length - 1]?.toFixed(1), '| in a wall', inWall, 'deepest', deepest.toFixed(2)); console.log('  by route', JSON.stringify(by)); if (detail) console.log('  stuck', JSON.stringify(bad.slice(0, 12)));
}
