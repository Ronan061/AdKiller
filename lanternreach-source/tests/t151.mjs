// cart drivers in every main town: rides go only to towns you have reached, and land you in that town
import { open, sleep } from './harness.mjs';
const h = await open({ width: 844, height: 390 }, 1); const { p, errs } = h;
await p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 }); await sleep(1500);
const r = await p.evaluate(async () => { const L = lanternreach, S = L.S, P = L.player, w = ms => new Promise(r => setTimeout(r, ms)), out = { drivers: {}, rides: {} };
  L.startAs('bram'); S.tut = 9; setInterval(() => { P.hp = 1e9; for (const m of L.mobs) { m.def.aggro = 0; if (m.st === 'chase') m.st = 'return'; } }, 100); await w(500);
  const C = { jory: 'Hollowmere', perrin: 'Wayrest', oskar: 'Frostwatch', gunnar: 'Kettlehearth', elsie: 'Murkholm', tamsinw: 'Dunehold', rafi: 'Palmwell' };
  // at the start only Hollowmere is known
  const jory = L.npcs.find(n => n.id === 'jory'); L.dbg.tp(jory.x + 1.5, jory.z + 1.5); await w(400); L.talk(jory); await w(250);
  out.startButtons = [...document.querySelectorAll('[data-cart]')].map(b => b.dataset.cart + (b.disabled ? ' (locked)' : '')).join(', ');
  document.querySelectorAll('[data-close]').forEach(x => x.click());
  // walk up to each driver: the town gets known, and the driver isn't standing inside anything
  for (const [id, t] of Object.entries(C)) { const n = L.npcs.find(x => x.id === id); if (!n) { out.drivers[t] = 'missing'; continue; } L.dbg.tp(n.x + 2, n.z + 2); for (let k = 0; k < 40 && !S.tw.includes(t); k++) await w(250); const [cx, cz] = L.dbg.collide(n.x, n.z, 0.3); out.drivers[t] = { known: S.tw.includes(t), blocked: Math.hypot(cx - n.x, cz - n.z) > 0.05 }; }
  // ride from Palmwell's driver to every town and check you arrive near that town's driver
  for (const t of Object.values(C)) { const rafi = L.npcs.find(n => n.id === 'rafi'); L.dbg.tp(rafi.x + 1.5, rafi.z + 1.5); await w(300); while (P.inCombat) await w(200);
    if (t === 'Palmwell') continue; L.talk(rafi); await w(250); const b = document.querySelector(`[data-cart="${t}"]`); if (!b || b.disabled) { out.rides[t] = 'no button'; document.querySelectorAll('[data-close]').forEach(x => x.click()); continue; } b.click(); for (let k = 0; k < 480 && (P.cart || k < 2); k++) await w(250);
    const dn = L.npcs.find(n => n.id === Object.keys(C).find(k => C[k] === t)); out.rides[t] = Math.round(Math.hypot(P.x - dn.x, P.z - dn.z)); }
  L.persist(); out.saved = JSON.parse(localStorage.getItem('adkiller.lantern.v1')).tw.length; return out; });
console.log(JSON.stringify(r, null, 1)); console.log('errs', JSON.stringify(errs.slice(0, 4))); await h.close();
