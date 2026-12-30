// two players side by side: one casts every kind of spell at a creature, the other must see them drawn, lose no health and deal no damage twice
import { srv } from './sig.mjs'; import { open, sleep } from './harness.mjs'; const root = process.argv[2], other = process.argv[3] || root;
const A = await open({ width: 900, height: 440 }, 1.5, root), B = await open({ width: 900, height: 440 }, 1.5, other), H = [A, B];
await Promise.all(H.map(h => { h.p.goto(h.url('lanternreach.html') + '?sig=127.0.0.1:9000', { waitUntil: 'load', timeout: 90000 }).catch(() => {}); }));
await Promise.all(H.map(async h => { for (;;) { try { if (await h.p.evaluate(() => !!(window.lanternreach && document.getElementById('loading').hidden))) break; } catch (e) { } await sleep(100); } }));
await Promise.all(H.map((h, i) => h.p.evaluate(i => { const L = lanternreach; L.startAs(['wren', 'bram'][i]); L.S.tut = 9; L.gainXP(9e6); setInterval(() => { L.player.hp = L.maxHp(); L.WX.force('clear'); }, 200); }, i))); await sleep(1500);
await A.p.evaluate(() => lanternreach.NET.host({ name: 'Wren', hero: 'wren', tree: 'grave', lvl: 1, eq: {} })); let code = ''; for (let i = 0; i < 40 && !code; i++) { await sleep(300); code = await A.p.evaluate(() => lanternreach.NET.state === 'on' ? lanternreach.NET.code : ''); }
await B.p.evaluate(c => lanternreach.NET.join(c, { name: 'Bram', hero: 'bram', tree: 'valor', lvl: 1, eq: {} }), code); for (let i = 0; i < 40; i++) { await sleep(300); if (await B.p.evaluate(() => lanternreach.NET.roster.size === 2)) break; }
const spot = await A.p.evaluate(() => { const L = lanternreach, m = L.mobs.filter(m => !m.dead && m.id !== undefined && m.x < 1500 && !m.def.boss).sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z))[0]; return { id: m.id, x: m.x, z: m.z, kind: m.kind }; });
await Promise.all(H.map((h, i) => h.p.evaluate((s, i) => { const L = lanternreach, m = L.MOBI.get(s.id); m.def.aggro = 0; L.dbg.tp(s.x + (i ? 7 : 5), s.z + (i ? 6 : -4)); setInterval(() => { if (!m.dead) { m.hp = m.max; m.stun = 2; m.x = s.x; m.z = s.z; } }, 50); L.dbg.yaw(i ? 0.9 : 2.2); L.dbg.pitch(0.35); L.dbg.dist(13); }, spot, i))); await sleep(2500);
await B.p.evaluate(() => { setInterval(() => { lanternreach.player.auto = false; lanternreach.setTarget(null); }, 16); window.__got = { n: 0, k: {} }; lanternreach.NET.on('fx', m => { __got.n++; for (const e of m.a) __got.k[e[0]] = (__got.k[e[0]] || 0) + 1; }); });
const out = { seen: await B.p.evaluate(() => [...lanternreach.others.values()].map(o => o.have && o.g.visible)) };
// whatever B did to a creature would come to A as 'h': there must be none
await A.p.evaluate(() => { window.__back = 0; lanternreach.NET.on('h', () => __back++); });
const spells = await A.p.evaluate(() => Object.entries(lanternreach.TALENTS).filter(([, t]) => !t.passive).map(([id, t]) => [id, t.tree])); out.spells = spells.length; const got = {}, not = [];
for (const [n, [id, tree]] of spells.entries()) {
  const before = await B.p.evaluate(() => __got.n);
  const cast = await A.p.evaluate(async ([id, tree, mob, back]) => { const L = lanternreach, P = L.player, m = L.MOBI.get(mob); L.S.tal = Object.keys(L.TALENTS).filter(k => L.TALENTS[k].tree === tree); L.S.bar = [id]; P.cdm = {}; P.dash = null; m.dead = false; m.st = 'idle'; if (back) { L.dbg.tp(back.x + 2.2, back.z - 1.6); } await new Promise(r => setTimeout(r, 60)); L.setTarget(m); L.useAbility(0); return Object.keys(P.cdm).length > 0; }, [id, tree, spot.id, spot]);
  await sleep(id === 'pierce' || n % 12 === 0 ? 260 : 700); if (['wildfire', 'flash', 'curse', 'volley', 'wail'].includes(id)) { await B.p.screenshot({ path: 'shots/spell-' + id + '-friend.jpg', type: 'jpeg', quality: 88 }); await A.p.screenshot({ path: 'shots/spell-' + id + '-caster.jpg', type: 'jpeg', quality: 88 }); }
  await sleep(150); const after = await B.p.evaluate(() => __got.n); got[id] = after - before; if (!(after > before)) not.push(id + (cast ? '' : ' (not cast)'));
}
out.shown = spells.length - not.length; out.notShown = not; out.kinds = await B.p.evaluate(() => __got.k); out.hitsFromFriend = await A.p.evaluate(() => __back); out.leftOver = await B.p.evaluate(() => lanternreach.shots.length); out.errs = H.map(h => h.errs.filter(e => !/GPU|WebGL|swiftshader|GL Driver|404/i.test(e)).slice(0, 3));
console.log(JSON.stringify(out)); await A.close(); await B.close(); srv.close(); process.exit(0);
