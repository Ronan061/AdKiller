// new Hollowmere: a save from the live game opens, the five new villagers talk, the first quest works, load time and draw calls
import { open, sleep } from './harness.mjs';
const out = {};
let dump;
{ const h = await open({ width: 844, height: 390 }, 1, process.env.OLD || '/home/user/rpg/dist'); const { p } = h;
  await p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 }); await sleep(1500);
  const r = await p.evaluate(async () => { const L = lanternreach, w = ms => new Promise(r => setTimeout(r, ms)); L.startAs('bram'); await w(1500); const S = L.S; S.tut = 9;
    let n = 0; for (const q of L.QUESTS) { if (n >= 60) break; if (q.id === 'tusks' || q.id.startsWith('ds') || q.story) continue; if (q.lv <= 8) { S.q[q.id] = { s: 2, c: q.obj.map(o => o.n) }; n++; } }
    L.gainXP(30000); S.gold = 777; L.persist(); await w(500);
    const dump = {}; for (const k of Object.keys(localStorage).filter(k => k.startsWith('adkiller'))) dump[k] = localStorage.getItem(k);
    return { lvl: S.lvl, done: Object.values(S.q).filter(e => e.s === 2).length, gold: S.gold, hero: S.hero, dump }; });
  dump = r.dump; delete r.dump; out.oldSave = r; await h.close(); }
const h = await open({ width: 844, height: 390 }, 1); const { p, errs } = h;
await p.evaluateOnNewDocument(d => { if (!sessionStorage.getItem('seeded')) { for (const k in d) localStorage.setItem(k, d[k]); sessionStorage.setItem('seeded', '1'); } }, dump);
const t0 = Date.now(); await p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => window.lanternreach && document.getElementById('loading') && document.getElementById('loading').hidden, { timeout: 300000 }).catch(() => {});
out.loadSec = Math.round((Date.now() - t0) / 100) / 10;
out.newLoad = await p.evaluate(async hero => { const L = lanternreach, w = ms => new Promise(r => setTimeout(r, ms)); L.startAs(hero); await w(3000); const S = L.S;
  return { lvl: S.lvl, done: Object.values(S.q).filter(e => e.s === 2).length, gold: S.gold }; }, out.oldSave.hero);
out.talk = await p.evaluate(async () => { const L = lanternreach, w = ms => new Promise(r => setTimeout(r, ms)), r = {};
  for (const id of ['maren', 'pip', 'tobbin', 'ysolde', 'jory']) { const n = L.npcs.find(x => x.id === id); if (!n) { r[id] = 'missing'; continue; }
    L.dbg.tp(n.x + Math.sin(n.ry) * 2.5, n.z + Math.cos(n.ry) * 2.5); await w(900); L.talk(n); await w(300);
    let skinned = false; n.g.traverse(o => { if (o.isSkinnedMesh) skinned = true; });
    r[id] = { who: document.getElementById('dlgWho').textContent, open: !document.getElementById('dlg').hidden, newModel: skinned }; document.querySelectorAll('.sheet').forEach(s => s.hidden = true); await w(200); }
  return r; });
await p.screenshot({ path: (process.env.SHOTS || 'shots') + '/village_jory.png' });
out.firstQuest = await p.evaluate(async () => { const L = lanternreach, w = ms => new Promise(r => setTimeout(r, ms)), S = L.S, q = L.QUESTS.find(x => x.id === 'tusks'), m = L.npcs.find(x => x.id === q.giver);
  L.dbg.tp(m.x + Math.sin(m.ry) * 2.5, m.z + Math.cos(m.ry) * 2.5); await w(800); L.questView(q, 'offer'); await w(200); document.getElementById('qAccept').click(); await w(300);
  const acc = S.q.tusks && S.q.tusks.s; const g0 = S.gold;
  // fight the boars for real, close by
  const boars = L.mobs.filter(x => q.obj[0].m === x.kind && !x.dead).sort((a, b) => Math.hypot(a.x - m.x, a.z - m.z) - Math.hypot(b.x - m.x, b.z - m.z));
  for (const b of boars) { if (S.q.tusks.c[0] >= q.obj[0].n) break; L.dbg.tp(b.x + 1.5, b.z); await w(300); L.setTarget(b); for (let k = 0; k < 60 && !b.dead; k++) { L.attackButton(); await w(150); } L.player.hp = L.maxHp(); }
  const prog = S.q.tusks.c.join(',') + '/' + q.obj.map(o => o.n).join(',');
  L.dbg.tp(m.x + Math.sin(m.ry) * 2.5, m.z + Math.cos(m.ry) * 2.5); await w(800); L.questView(q, 'done'); await w(200); const b = document.getElementById('qDone'); if (b) b.click(); await w(500);
  return { giver: m.name, accepted: acc, progress: prog, done: S.q.tusks.s, goldGain: S.gold - g0 }; });
out.calls = await p.evaluate(async () => { const L = lanternreach, w = ms => new Promise(r => setTimeout(r, ms)), m = L.npcs.find(x => x.id === 'maren'); L.dbg.tp(m.x + 4, m.z + 4); L.dbg.dist(14); L.dbg.pitch(0.3); await w(2500); const i = L.renderer.info.render; return { calls: i.calls, tris: Math.round(i.triangles / 1000) + 'k' }; });
await p.screenshot({ path: (process.env.SHOTS || 'shots') + '/village_town.png' });
out.errs = errs.filter(e => !/GPU|WebGL|swiftshader|GL Driver/i.test(e)).slice(0, 6);
console.log(JSON.stringify(out, null, 1)); await h.close();
