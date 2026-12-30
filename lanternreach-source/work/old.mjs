import { QUESTS } from '../src/data.js'; const by = Object.fromEntries(QUESTS.map(q => [q.id, q]));
const o = QUESTS.filter(q => q.old), g = QUESTS.filter(q => q.gone); console.log('stories', o.length, 'old', g.length, 'all', QUESTS.length);
for (const q of o) console.log(q.id, q.lv, q.giver + (q.to ? '>' + q.to : ''), 'after', q.req.join(), '| xp', q.rw.xp, 'gold', q.rw.gold, q.rw.item ? q.rw.item.n : '-', '|', q.obj.map(x => (x.m || x.what || x.who) + ' ' + x.n).join(', '), '| nodes', (q.nodes || []).length);
for (const q of QUESTS) if (!q.gone && !q.tale) for (const r of q.req) if (by[r]?.gone) console.log('waits', q.id, r); for (const q of QUESTS) for (const r of q.req) if (!by[r]) console.log('MISSING', q.id, r);
for (const q of QUESTS) if (q.tale && q.rw.item && /^x/.test(q.id)) console.log(JSON.stringify(q.rw.item));
