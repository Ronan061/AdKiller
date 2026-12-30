// Dec 30: the stories of the Unreal version. tales/NN_id.txt holds a story word for word as Lanternreach-UE/Tools/story has it (its README.txt explains the signs); this turns them into src/tales-data.js.
// A place, person or creature the web game does not know stops the build. Run by build.mjs.
import fs from 'fs'; import { U, warpObj } from './src/warp.js'; import { LIVES_MARKS } from './src/lives.js'; import { room } from './src/content7.js';
// Unreal's places (SPOT in its build.py) are metres of the finished world, which is the same world here: M turns them into the design map (5.5 m to one)
// how much a circle grows when the map is stretched (5.5 in most places, more on the long roads); data.js spreads the things 1.4 wider still, so the circle on the map is 1.4 wider too, and never under 8 m
const stretch = (x, z) => warpObj({ x, z, r: 1 }).r, circle = (x, z, r) => +Math.max(r * 1.4, 8 / stretch(x, z)).toFixed(3);
const M = (x, z, r, more) => { const [a, b] = U(x, z); return [+a.toFixed(2), +b.toFixed(2), +Math.max(0.4, r / stretch(a, b) / 1.4).toFixed(3), more]; };
// places in the web game's design map: x, z, how far round. near: beside that villager; dx, dz: steps in the finished world
const SPOT = { glowcap: [48, -10, 18], tower: [0, -72, 11], hollow: [70, -72, 8, { dx: 20, dz: 24 }], maren_yard: [0, 0, 5, { near: 'maren', dx: 4, dz: 3 }],
  wayrest: M(-52, 1532, 9), downs_cart: M(-24, 1456, 80), ninefold: M(242, 1768, 8), downs: M(110, 1620, 90), downs_cairn: M(55, 1756, 50), quarry: M(792, 998, 75), pikecamp: M(640, 1146, 14),
  fen: M(-726, 1030, 80), fen_lamp: M(-721, 952, 12) /* Unreal has -740, 975: under water here */, fen_mud: M(-770, 960, 70),
  ridge: M(-199, 170, 80), ridge_den: M(-250, 110, 70), lodge: M(-76, 177, 60),
  barrows: M(-704, 150, 75), mere: M(264, 150, 70), mere_lamp: M(250, 150, 20), springs: M(550, 150, 55),
  gate_road: M(20, 170, 75), gate_ore: M(165, 30, 50), gate_fire: M(11, 72, 12),
  causeway: M(-60, -400, 24), abbey_mud: M(118, -478, 14), abbey_steps: M(118, -470, 14),
  sage: M(330, 2526, 75), oryx: M(440, 2580, 70), pass: M(326, 2012, 45) /* see EACH */, oasis: M(-110, 2850, 50), oasis_e: M(60, 2850, 55), bonefield: M(-594, 2746, 85),
  canyon: M(550, 3208, 95), redcliff: M(655, 3036, 9), temple_road: M(-440, 3170, 60), temple_yard: M(-363, 3300, 35),
  crater: M(187, 3340, 60),
  aby_bank: M(118, -478, 14), dune_market: M(319, 2406, 42), hollow_bank: M(-130, -520, 18), pan: M(-220, 2538, 90), reed_shore: M(-108, -405, 16),
  murk_edge: M(4, -272, 20), dunes: M(616, 2680, 90), ash_camp: M(-550, 3088, 26),
  maren_garden: M(-32, 1205, 30), kettle_road: M(438, 124, 90), white_hills: M(401, 338, 60) /* Unreal has 407, 348: a fir stands on it here */, mire_w: M(-40, -300, 18), cobb_pool: M(40, -300, 8) };
// places where nothing may be scattered: every single thing has its own spot in the finished world. The pass is a narrow gorge; the lamps stand along its road, the first by Halim's shrine
const EACH = { pass: { at: [[318, 2014], [323, 2190], [321, 2300]], area: M(321, 2157, 160) } }, HALLS = new Set(['drowned', 'rotroot', 'mudwallow', 'vaults', 'storm', 'marrow', 'wurmhollow', 'hive']); // drowned.3 is that dungeon's room 3 (from 0)
const KIND = { flower: 'flower', mushroom: 'mushroom', eggsac: 'eggsac', wood: 'wood',  card: 'paper', page: 'paper', letter: 'paper', ledger: 'paper', recipe: 'paper', wool: 'wool', rune: 'rune', chisel: 'tools', ore: 'ore', iceflower: 'iceflower', herb: 'herb', boot: 'boots', feather: 'feather', crumb: 'crumbs', glove: 'gloves', cheese: 'cheese', crate: 'crate', root: 'mound', trap: 'trap', banner: 'banner', mound: 'mound', keg: 'keg', brazier: 'brazier', goldherb: 'goldherb', relic: 'relic', badge: 'relic', lamp: 'coldlamp', post: 'post', stones: 'stones' };
// things whose sign in the stories stands for something else: known by their label
const SPECIAL = [[/water skins/i, 'skin'], [/snowshoe/, 'snowshoe'], [/coats of/, 'coat'], [/Boot posts/, 'bootpost'], [/Oil cans/, 'can'], [/Blue feathers/, 'bluefeather'], [/Blue cloths/, 'bluecloth'], [/red pane/, 'pane'], [/white hair/, 'wool'], [/trunk fetched/, 'crate'], [/Hour marks/, 'look']];
const ARMOUR = { 5: 52, 11: 118, 14: 153, 17: 189, 19: 212, 21: 236, 23: 260, 30: 345 }; // health of a coat of that level (as Rustback Plate)
const WEAPON = { 14: 35, 15: 39, 20: 55, 22: 62, 25: 70 }; // damage (Bogmaw Tooth Blade, a better one of the same level, has 36)
const CHARM = { 8: [8, 5], 11: [10, 7], 14: [12, 8], 17: [14, 10], 19: [16, 12], 25: [21, 16] }; // what a charm of that level gives: critical, regeneration (as the ones that are there: level 7 has 7 and 4, level 10 has 9 and 6)
// from level 30 on: a little better than what the desert's own quests give (reward() in content5.js)
Object.assign(WEAPON, { 24: 68, 28: 85, 29: 89 }); Object.assign(ARMOUR, { 24: 262, 25: 268, 26: 275, 27: 283, 28: 292 }); Object.assign(CHARM, { 23: [19, 14], 24: [20, 15], 26: [22, 18], 27: [24, 20], 28: [25, 22], 29: [27, 24] });
for (let l = 30; l <= 40; l++) { WEAPON[l] ??= Math.round(l * 2.85 * 1.08); ARMOUR[l] ??= Math.round((l * 8.6 + 30) * 1.08); CHARM[l] ??= [l - 1, l - 4]; }
export function buildTales() {
  const all = fs.readdirSync('src').filter(f => /^(data|content\d|story|lives|sun-city)\.js$/.test(f)).map(f => fs.readFileSync('src/' + f, 'utf8')).join('\n');
  const names = Object.fromEntries([...all.matchAll(/\b[PD]\('(\w+)', (?:'((?:[^'\\]|\\.)*)'|"([^"]*)")/g), ...all.matchAll(/id: '(\w+)', name: (?:'((?:[^'\\]|\\.)*)'|"([^"]*)")/g)].map(m => [m[1], m[2] || m[3]])), knows = m => new RegExp('\\n\\s*' + m + ': (B\\()?\\{ name:').test(all);
  const out = [], bad = [], gone = {};
  for (const f of fs.readdirSync('tales').filter(f => /^\d+_.*\.txt$/.test(f)).sort()) { let ch, q, before, step, last; const err = s => bad.push(f + ': ' + s), who = n => { if (!names[n]) err('nobody called ' + n); return names[n]; };
    for (const line of fs.readFileSync('tales/' + f, 'utf8').split(/\r?\n/)) { if (!line.trim()) continue; const m = line.match(/^(==|@\+|@|=|&|T|K|L|C|U|>|~|<|\?|\*) (.*)$/); if (m && m[1] === '&') { q.req = [...q.req, ...m[2].split(',').map(s => s.trim())]; for (const r of q.req) if (!all.includes("'" + r + "'") && !out.some(o => o.id === r)) err('no quest ' + r); continue; } if (!m) { if (last) q[last] += '\n' + line; else err('? ' + line.slice(0, 40)); continue; }
      const [, t, r] = m; last = { '>': 'offer', '<': 'done' }[t];
      if (t === '==') { const [id, name, after] = r.split('|').map(s => s.trim()); ch = { id, name, n: 0 }; before = after === '-' ? [] : after.split(',').map(s => s.trim()); step = []; continue; }
      if (t === '=') { q.old = r.split(',').map(s => s.trim()); for (const o of q.old) { if (!all.includes("'" + o + "'") && !/^dg_[a-z]+_[0-3]$/.test(o)) err('no old errand ' + o); if (gone[o]) err(o + ' is used twice'); gone[o] = q.id; } continue; }
      if (t === '@' || t === '@+') { if (t === '@' && step.length) { before = step; step = []; } // @+: on offer together with the one above
        const [lv, g, name] = r.split('|').map(s => s.trim()), [giver, to] = g.split('>'); who(giver); if (to) who(to); q = { id: ch.id + '_' + ++ch.n, name, giver, to, req: before, lv: +lv, tale: ch.name, obj: [], nodes: [], asks: [] }; step.push(q.id); out.push(q); continue; }
      if ('TKLCU'.includes(t)) { const at = r.indexOf(' : '), a = r.slice(0, at).split(' '), label = r.slice(at + 3);
        if (t === 'T') q.obj.push({ t: 'talk', who: a[0], n: 1, label: 'Speak with ' + who(a[0]), say: label });
        else if (t === 'K') { if (!knows(a[0])) err('no creature ' + a[0]); q.obj.push({ t: 'kill', m: a[0], n: +a[1], label }); }
        else if (t === 'L') { if (!knows(a[0])) err('no creature ' + a[0]); q.obj.push({ t: 'loot', m: a[0], item: a.slice(3).join(' '), n: +a[1], ch: +a[2], label }); }
        else { const n = +a.at(-2), mark = LIVES_MARKS[a.at(-1)], [hall, no] = a.at(-1).split('.'), R = HALLS.has(hall) && no && room(hall, +no), s = mark || (R ? [R.x, R.z, R.r - 5] : SPOT[a.at(-1)]), kind = (SPECIAL.find(([w]) => w.test(label)) || [])[1] || (/chalk/.test(label)) ? (SPECIAL.find(([w]) => w.test(label)) || [])[1] || 'chalk' : /Skate marks/.test(label) ? 'loops' : a[0] === 'lamp' && a[1] === 'Light' ? 'post' : KIND[a[0]], what = q.id + '_' + q.obj.length; if (!s) { err('no place ' + a.at(-1)); continue; } if (!kind) err('no model for ' + a[0]);
          q.obj.push({ t: t === 'C' ? 'collect' : 'use', what, n, label }); if (mark) { if (mark.at.length !== n) err('marks ' + a.at(-1)); q.nodes.push({ what, kind: (SPECIAL.find(([w]) => w.test(label)) || [])[1] || (mark.city ? kind : 'look'), act: a.slice(1, -2).join(' '), x: 0, z: 0, r: 0, n, once: true, city: mark.city || 'frost', near: mark.near, at: mark.at }); q.area ??= { near: mark.near, r: 28 }; continue; }
          if (EACH[a.at(-1)]) { const e = EACH[a.at(-1)]; if (e.at.length < n) err('EACH ' + a.at(-1)); for (const [x, z] of e.at.slice(0, n)) { const s = M(x, z, 1); q.nodes.push({ what, kind, act: a.slice(1, -2).join(' '), x: s[0], z: s[1], r: 1, n: 1, once: true }); } q.area ??= { x: e.area[0], z: e.area[1], r: circle(...e.area) }; continue; }
          q.nodes.push({ what, kind, act: a.slice(1, -2).join(' '), x: s[0], z: s[1], r: s[2], n, once: true, ...s[3], ...(s[3] && s[3].near && q.nodes.length ? { dx: s[3].dx + 2.4 } : {}) }); // two things in one yard stand side by side
          if (R) { q.area ??= { x: R.x, z: R.z, r: R.r + 4 }; continue; }
          q.area ??= { x: s[0], z: s[1], r: s[3] && s[3].near ? 28 : circle(...s), // beside a villager the size is worked out differently: 28 comes out as 8 m
            ...(s[3] && s[3].near ? { near: s[3].near } : {}) }; }
        continue; }
      if (t === '>') q.offer = r; else if (t === '<') q.done = r; else if (t === '~') q.prog = r;
      else if (t === '?') { const at = r.indexOf(' : '); q.asks.push([r.slice(0, at), r.slice(at + 3)]); }
      else { const [k, rar, ...n] = r.split(' '); if (k === 'a' && ARMOUR[q.lv]) q.item = { n: n.join(' '), k, r: Math.min(4, +rar), l: q.lv, h: ARMOUR[q.lv] }; else if (k === 'w' && WEAPON[q.lv]) q.item = { n: n.join(' '), k, r: Math.min(4, +rar), l: q.lv, d: WEAPON[q.lv] }; else if (k !== 'c' || !CHARM[q.lv]) err('reward not set up: ' + r + ' level ' + q.lv); else q.item = { n: n.join(' '), k, r: Math.min(4, +rar), l: q.lv, cr: CHARM[q.lv][0], rg: CHARM[q.lv][1] }; } } }
  for (const q of out) { for (const k of ['offer', 'prog', 'done']) if (!q[k]) bad.push(q.id + ' has no ' + k); q.req = [...new Set(q.req.map(r => gone[r] || r))]; if (!q.area && !q.old) q.area = { near: (q.obj.find(o => o.t === 'talk') || {}).who, r: 14 }; }
  const chat = fs.readFileSync('tales/chat.txt', 'utf8').split(/\r?\n/).filter(Boolean).map(l => { const m = l.match(/^(\w+) \[(\w*)\] (.*)$/); if (!names[m[1]]) bad.push('chat: ' + m[1]); return { npc: m[1], after: m[2], text: m[3] }; });
  const topics = fs.readFileSync('tales/topics.txt', 'utf8').split(/\r?\n/).filter(Boolean).map(l => { const [npc, after, ask, text] = l.split(' | '); if (!names[npc]) bad.push('topic: ' + npc); return { npc, after, ask, text: text.replace(/\\n/g, '\n') }; });
  if (bad.length) throw new Error('tales:\n' + bad.join('\n'));
  fs.writeFileSync('src/tales-data.js', `// made by tales.mjs from tales/*.txt: do not edit\nexport const TALES = ${JSON.stringify(out, null, 1)};\nexport const TALE_CHAT = ${JSON.stringify(chat, null, 1)};\nexport const TALE_TOPICS = ${JSON.stringify(topics, null, 1)};\n`);
  return out.length;
}
