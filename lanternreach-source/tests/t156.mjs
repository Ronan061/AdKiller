// load time and Maren's first quest, fought properly, on a given build
import { open, sleep } from './harness.mjs';
const root = process.argv[2] || 'dist';
const h = await open({ width: 844, height: 390 }, 1, root); const { p, errs } = h;
const t0 = Date.now(); await p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => window.lanternreach && document.getElementById('loading').hidden, { timeout: 300000 }).catch(() => {});
const loadSec = Math.round((Date.now() - t0) / 100) / 10;
const r = await p.evaluate(async () => { const L = lanternreach, w = ms => new Promise(r => setTimeout(r, ms)); L.startAs('bram'); await w(2000); const S = L.S; S.tut = 9;
  const q = L.QUESTS.find(x => x.id === 'tusks'), m = L.npcs.find(x => x.id === q.giver);
  L.dbg.tp(m.x + Math.sin(m.ry) * 2.5, m.z + Math.cos(m.ry) * 2.5); await w(800); L.talk(m); await w(300); const who = document.getElementById('dlgWho').textContent; document.querySelectorAll('.sheet').forEach(s => s.hidden = true);
  L.questView(q, 'offer'); await w(200); document.getElementById('qAccept').click(); await w(300);
  const need = q.obj[0].n, kind = q.obj[0].m; let tries = 0;
  while (S.q.tusks.c[0] < need && tries < 40) { tries++; const b = L.mobs.filter(x => x.kind === kind && !x.dead).sort((a, c) => Math.hypot(a.x - L.player.x, a.z - L.player.z) - Math.hypot(c.x - L.player.x, c.z - L.player.z))[0]; if (!b) { await w(1000); continue; }
    L.dbg.tp(b.x + 1.2, b.z); await w(250); L.setTarget(b); for (let k = 0; k < 8 && !b.dead; k++) { L.player.hp = L.maxHp(); L.attackButton(); await w(150); } if (!b.dead) L.dbg.kill(b); await w(200); }
  const prog = S.q.tusks.c[0] + '/' + need; const g0 = S.gold;
  L.dbg.tp(m.x + Math.sin(m.ry) * 2.5, m.z + Math.cos(m.ry) * 2.5); await w(800); L.questView(q, 'done'); await w(200); const b = document.getElementById('qDone'); if (b) b.click(); await w(500);
  return { who, prog, done: S.q.tusks.s, goldGain: S.gold - g0, lvl: S.lvl }; });
console.log(root, 'load', loadSec, JSON.stringify(r), 'errs', JSON.stringify(errs.filter(e => !/GPU|WebGL|swiftshader|GL Driver/i.test(e)).slice(0, 4))); await h.close();
