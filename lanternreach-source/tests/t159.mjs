// every hero creator choice builds, each weapon style holds its weapon, the frog ride and the cart ride on the new bodies
import { open, sleep } from './harness.mjs';
const root = process.argv[2] || 'dist';
const N = { lk: 4, b: 3, sk: 10, hs: 6, hc: 10, bd: 4, ey: 6, hd: 4, cc: 10 };
const h = await open({ width: 844, height: 390 }, 1, root); const { p, errs } = h;
await p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 }); await sleep(1500);
const r = await p.evaluate(async N => { const L = lanternreach, w = ms => new Promise(r => setTimeout(r, ms)); L.startAs('bram'); await w(2000); const S = L.S; S.tut = 9;
  const base = { nm: 'Test', lk: 0, b: 1, sk: 1, hs: 1, hc: 1, bd: 0, ey: 0, hd: 0, cc: 0 }, out = { built: 0, failed: [] };
  const P = L.player;
  for (const tree of ['valor', 'thorn', 'grave', 'ember']) for (const k in N) for (let v = 0; v < N[k]; v++) {
    try { const g = L.mkHero(S.eq, S.hero, tree, Object.assign({}, base, { [k]: v })); let meshes = 0; g.traverse(o => { if (o.isMesh) meshes++; }); if (!meshes) out.failed.push(tree + ' ' + k + v + ' empty'); else out.built++; L.scene.remove(g); }
    catch (e) { out.failed.push(tree + ' ' + k + v + ' ' + e.message); }
  }
  // the hero in each weapon style, standing near the camera
  out.weapons = {};
  for (const tree of ['valor', 'thorn', 'grave', 'ember']) { const g = L.mkHero(S.eq, S.hero, tree, base); const u = g.userData.p || {}; out.weapons[tree] = { weapon: !!u.weapon, bow: !!(u.handBow || u.backBow), lantern: !!u.lantern, pole: !!u.pole }; L.scene.remove(g); }
  // the frog
  S.lvl = Math.max(S.lvl, 12); S.mount = 1; L.dbg.mountUp(); await w(1500); out.mounted = L.dbg.mounted;
  L.dbg.dist(6); L.dbg.pitch(0.2); await w(800);
  return out; }, N);
await p.screenshot({ path: (process.env.SHOTS || 'shots') + '/l3_frog.png' });
const r2 = await p.evaluate(async () => { const L = lanternreach, w = ms => new Promise(r => setTimeout(r, ms)), S = L.S; L.dbg.dismount && L.dbg.dismount(''); await w(500);
  S.tw = ['Hollowmere', 'Wayrest', 'Frostwatch', 'Kettlehearth', 'Murkholm', 'Dunehold', 'Palmwell']; L.cartTo('Frostwatch'); const t0 = Date.now(); let saw = '';
  while (Date.now() - t0 < 150000) { const c = L.player.cart; if (!c) break; if (c.ph === 'go' && !saw) saw = 'riding'; await w(200); }
  return { cartRide: saw, landed: document.getElementById('zone').textContent }; });
console.log(root, JSON.stringify(r), JSON.stringify(r2), 'errs', JSON.stringify(errs.filter(e => !/GPU|WebGL|swiftshader|GL Driver/i.test(e)).slice(0, 4))); await h.close();
