// arriving: by cart, by the Homeward Lantern, after dying, and loading a save far away. Is the ground there before the hero stands on it?
import { open, sleep } from './harness.mjs';
const root = process.argv[2] || 'dist';
const FAKE = () => { const real = window.requestAnimationFrame.bind(window); window.__F = null; window.requestAnimationFrame = cb => { if (!window.__F) return real(cb); window.__F.q.push(cb); return 1; };
  window.__go = async ms => { window.__F = { q: [], t: performance.now(), ms }; for (let k = 0; k < 50 && !window.__F.q.length; k++) await new Promise(r => setTimeout(r, 100)); };
  window.__step = n => { const F = window.__F; for (let i = 0; i < n; i++) { F.t += F.ms; const q = F.q; F.q = []; for (const c of q) c(F.t); } }; };
const HELP = () => { window.__mk = (L, D) => { const P = L.player, T = L.world.terrain, box = (m) => { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); return m.geometry.boundingBox; };
  const ground = (x, z) => T.children.some(m => { if (!m.visible || !m.geometry) return false; const b = box(m), px = x - m.position.x, pz = z - m.position.z; return px >= b.min.x - 0.5 && px <= b.max.x + 0.5 && pz >= b.min.z - 0.5 && pz <= b.max.z + 0.5; });
  return (n) => { let miss = 0, below = 0, first = -1; for (let i = 0; i < n; i++) { __step(1); if (!ground(P.x, P.z)) { miss++; if (first < 0) first = i; } if (P.y < D.hAt(P.x, P.z) - 0.6) below++; } return { miss, below, firstMiss: first, at: [Math.round(P.x), Math.round(P.z)], onFloor: Math.abs(P.y - D.hAt(P.x, P.z)) < 0.3 }; }; }; };
const h = await open({ width: 640, height: 360 }, 1, root); const { p, errs } = h; await p.evaluateOnNewDocument(FAKE); await p.evaluateOnNewDocument(HELP);
await p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 }); await sleep(1500);
const r = await p.evaluate(async (CHECK) => { const L = lanternreach, D = L.dbg, w = ms => new Promise(r => setTimeout(r, ms)); L.startAs('bram'); await w(2500); L.S.tut = 9; L.gainXP(400000); L.S.gold = 9999; for (const m of L.mobs) m.def.aggro = 0; await __go(1000 / 30); __step(30); const P = L.player, watch = __mk(L, D);
  const o = {}, far = (a, b) => { const [x, z] = D.WP(a, b); D.tp(x, z); P.x = x; P.z = z; __step(40); };
  // carts: ride from far away, watch the last stretch and the arrival
  for (const dest of ['Dunehold', 'Kettlehearth', 'Murkholm', 'Hollowmere']) { far(dest === 'Hollowmere' ? 56 : -8, dest === 'Hollowmere' ? 266 : 48); try { L.cartTo(dest); } catch (e) { o['cart ' + dest] = 'err ' + e.message; continue; } let k = 0; while ((P.cart || k < 20) && k < 3000) { __step(3); k += 3; } o['cart ' + dest] = watch(40); }
  // the Homeward Lantern from the desert
  far(56, 300); L.S.homeAt = 0; L.useHome(); let k = 0; while (k < 400 && (P.portal || k < 10)) { __step(2); k += 2; } o.lantern = watch(40);
  // dying in the snow and waking at the shrine
  far(80, -190); P.hp = 0; for (let i = 0; i < 90 && !P.dead; i++) __step(1); await w(2500); __step(5); const b = document.getElementById('bRevive'); o.died = P.dead; if (b) b.click(); o.revive = watch(40);
  return o; });
// a save made far away, opened fresh
const dump = await p.evaluate(() => { const L = lanternreach, D = L.dbg, [x, z] = D.WP(6, -268); D.tp(x, z); L.player.x = x; L.player.z = z; __step(10); L.persist(); const d = {}; for (const k of Object.keys(localStorage).filter(k => k.startsWith('adkiller'))) d[k] = localStorage.getItem(k); return d; });
await h.close();
const h2 = await open({ width: 640, height: 360 }, 1, root); await h2.p.evaluateOnNewDocument(FAKE); await h2.p.evaluateOnNewDocument(HELP); await h2.p.evaluateOnNewDocument(d => { for (const k in d) localStorage.setItem(k, d[k]); }, dump);
await h2.p.goto(h2.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 }); await sleep(1500);
r.loadSave = await h2.p.evaluate(async (CHECK) => { const L = lanternreach, D = L.dbg, w = ms => new Promise(r => setTimeout(r, ms)); L.startAs(L.S.hero || 'bram'); await __go(1000 / 30); return __mk(L, D)(40); });
console.log(root, JSON.stringify(r), JSON.stringify(errs.filter(e => !/GPU|WebGL|swiftshader|GL Driver/i.test(e)).slice(0, 3))); await h2.close();
