// The Google Doc "Lanternreach quest text" -> src/quest-text.js.  The doc is fetched by Claude's Drive connector (download_file_content, text/html) and given here as a file; nothing here goes online.
//   node work/questdoc.mjs doc.html             check it and list what it words differently from the game as it is now
//   node work/questdoc.mjs doc.html --apply     the same, then write src/quest-text.js (not if anything is wrong with the doc)
//   node work/questdoc.mjs doc.html --unreal [report.md]   compare with Documents/Lanternreach-UE, by ID. Only reads there
//   node work/questdoc.mjs --selftest doc.html  breaks a copy of the doc in many ways and looks whether each is noticed
import fs from 'fs'; import path from 'path'; import { pathToFileURL, fileURLToPath } from 'url';
const HERE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), load = f => import(pathToFileURL(path.join(HERE, 'src', f)));
globalThis.__LR_NO_DOC = true; process.removeAllListeners('warning');
const { QUESTS } = await load('data.js'), ST = await load('story.js'), { place } = await load('doc-text.js'), { QUEST_TEXT } = await load('quest-text.js');
const BY = Object.fromEntries(QUESTS.map(q => [q.id, q])), LIVE = QUESTS.filter(q => !q.gone);
// two texts are the same if their words are: blank lines between paragraphs and doubled spaces do not count
const paras = t => String(t ?? '').split(/\n+/).map(p => p.replace(/[\s\u00a0]+/g, ' ').trim()).filter(Boolean), flat = t => paras(t).join('\n');

// ---- what the game has: id -> [[label, field, text]] in the doc's order
const LAB = { offer: 'Offer', prog: 'Reminder', done: 'Finished', sub: 'Place', recap: 'Recap', wake: 'Wakes', fall: 'Falls', text: 'Text' };
const game = new Map();
for (const q of LIVE) { const l = [[null, 'name'], ['Offer', 'offer']]; (q.asks || []).forEach((a, i) => l.push([`You ask ${i + 1}`, 'ask' + (i + 1)], [`Answer ${i + 1}`, 'answer' + (i + 1)]));
  q.obj.forEach((o, i) => l.push([`Goal ${i + 1}`, 'goal' + (i + 1)])); if (flat(q.prog)) l.push(['Reminder', 'prog']); l.push(['Finished', 'done']); game.set(q.id, l); }
const lines = a => a.map((_, i) => [`Line ${i + 1}`, 'line' + (i + 1)]), some = (o, ks) => ks.filter(k => flat(o[k])).map(k => [LAB[k], k]);
game.set('PROLOGUE', lines(ST.PROLOGUE)); for (const c of ST.CHAPTERS) game.set('CHAPTERS.' + c.n, [[null, 'name'], ...some(c, ['sub', 'recap'])]);
for (const s of ['WHISPERS', 'FINALE', 'END_LINES']) for (const k in ST[s]) game.set(s + '.' + k, lines(ST[s][k]));
for (const k in ST.BOSS_LINES) game.set('BOSS_LINES.' + k, some(ST.BOSS_LINES[k], ['wake', 'fall'])); for (const k in ST.ENDINGS) game.set('ENDINGS.' + k, [['Text', 'text']]);
const base = (id, f) => { const [o, k] = place(BY, id, f); return o[k]; }, now = (id, f) => QUEST_TEXT[id]?.[f]?.now ?? base(id, f);
const title = id => BY[id] ? `${now(id, 'name')} [${id}]` : `scene ${id}`, labelOf = (id, f) => (game.get(id).find(x => x[1] === f) || [])[0] || 'Name';

// ---- reading the doc
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…', mdash: '—', ndash: '–', middot: '·', eacute: 'é', egrave: 'è', agrave: 'à', ccedil: 'ç', uuml: 'ü', ouml: 'ö', auml: 'ä', times: '×', deg: '°', frac12: '½' };
function readDoc(html) { const bad = [], body = html.slice(html.indexOf('<body')), out = [];
  const text = h => h.replace(/<sup>.*?<\/sup>/gs, m => /#cmnt/.test(m) ? '' : m).replace(/<br[^>]*>/g, '\n').replace(/<[^>]+>/g, '').replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => { if (e[0] === '#') return String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)); if (!(e in ENT)) { bad.push('a sign this tool does not know: ' + m); return m; } return ENT[e]; });
  for (const m of body.matchAll(/<(h[1-6]|p|li|td)\b([^>]*)>(.*?)<\/\1>/gs)) { if (/href="#cmnt_ref/.test(m[3])) continue; // the comments themselves, at the end of the page
    for (const t of text(m[3]).split('\n')) { const s = t.replace(/[\s\u00a0]+/g, ' ').trim(); if (s) out.push([m[1][0] === 'h' ? +m[1][1] : 0, s]); } }
  return { out, bad }; }
const LABEL = /^(Offer|You ask \d+|Answer \d+|Goal \d+|Reminder|Finished|Line \d+|Place|Recap|Wakes|Falls|Text) ?:\s*(.*)$/;
function parse(html) { const { out, bad } = readDoc(html), doc = new Map(), notes = [], title0 = {}; let cur = null, head = null, story = null, started = false;
  const openHead = () => { if (head) bad.push(`the heading "${head}" has no gray [quest …] or [scene …] line below it`); head = null; };
  for (const [h, t] of out) {
    if (h) { openHead(); cur = null; if (h === 3) head = t; else { story = h === 2 && /^Story: /.test(t) ? t.slice(7) : null; if (story) title0[story] = []; } started = started || h > 1; continue; }
    const g = t.match(/^\[\s*(quest|scene)\s+([\w.]+)\s*\]/);
    if (g) { const id = g[2]; cur = { id, name: head, got: [] }; if (!game.has(id) || (g[1] === 'quest') !== !!BY[id]) bad.push(`[${g[1]} ${id}] is not known to the game${BY[id]?.gone ? ' (replaced by ' + BY[id].gone + ')' : ''}`); else if (doc.has(id)) bad.push(`[${g[1]} ${id}] is there twice`); else doc.set(id, cur); if (story && BY[id]) title0[story].push(id);
      if (game.get(id)?.[0]?.[0] === null && !head) bad.push(`${title(id)}: its name is missing, or is no longer a heading`); if (head && game.has(id) && game.get(id)[0]?.[0] !== null) bad.push(`scene ${id}: has a heading "${head}" it should not have`); head = null; continue; }
    if (/^\[\s*(quest|scene)\b/i.test(t)) { bad.push('a gray line cannot be read: ' + t); cur = null; continue; }
    if (head) { bad.push(`the gray line under "${head}" is missing`); head = null; cur = null; continue; }
    if (!cur) { if (started) notes.push(`not used, it belongs to no quest: "${t.slice(0, 80)}"`); continue; }
    const m = t.match(LABEL); if (m) cur.got.push([m[1], m[2] ? [m[2]] : []]); else if (cur.got.length) cur.got.at(-1)[1].push(t); else if (!game.has(cur.id)) {} else bad.push(`${title(cur.id)}: words before the first label: "${t.slice(0, 80)}"`); }
  openHead();
  for (const [id, want] of game) { const d = doc.get(id); if (!d) { bad.push(`${title(id)} is missing from the doc`); continue; } const w = want.filter(x => x[0]).map(x => x[0]), g = d.got.map(x => x[0]);
    for (const l of w) if (!g.includes(l)) bad.push(`${title(id)}: the label "${l}" is missing`); for (const l of new Set(g)) { if (!w.includes(l)) bad.push(`${title(id)}: the label "${l}" does not belong there`); if (g.filter(x => x === l).length > 1) bad.push(`${title(id)}: the label "${l}" is there twice`); }
    if (w.length === g.length && w.every(l => g.includes(l)) && w.some((l, i) => l !== g[i])) bad.push(`${title(id)}: the labels are in another order`); for (const [l, p] of d.got) if (!p.length && w.includes(l)) bad.push(`${title(id)}: nothing is written after "${l}"`); }
  for (const [name, ids] of Object.entries(title0)) for (const id of ids) if (BY[id].tale && BY[id].tale !== name) { notes.push(`the story heading "${name}" is "${BY[id].tale}" in the game: story names are not taken from the doc`); break; }
  return { doc, bad, notes }; }
// the doc's text for one field. Google turns ' into ’ and ... into … while one types: if the game's text has only the plain ones, they are turned back
function wording(d, id, f) { const l = labelOf(id, f); let t = f === 'name' ? d.name : d.got.find(x => x[0] === l)[1].join('\n'); const b = flat(now(id, f)); if (!/[‘’]/.test(b)) t = t.replace(/[‘’]/g, "'"); if (!/[“”]/.test(b)) t = t.replace(/[“”]/g, '"'); if (!b.includes('…')) t = t.replace(/…/g, '...'); return flat(t); }
const shape = (id, f, t) => t.replace(/\n/g, /\n\n/.test(base(id, f)) || ['offer', 'done'].includes(f) ? '\n\n' : '\n');
function differences(doc) { const out = []; for (const [id, want] of game) for (const [, f] of want) { const a = flat(now(id, f)), b = wording(doc.get(id), id, f); if (a !== b) out.push({ id, f, was: a, now: b }); } return out; }
const show = (d, A = 'was', B = 'now') => `${title(d.id)} · ${labelOf(d.id, d.f)}\n   ${A}: ${d.was.replace(/\n/g, ' ¶ ')}\n   ${B}: ${d.now.replace(/\n/g, ' ¶ ')}`;

// ---- the commands
const args = process.argv.slice(2), file = args.find(a => /\.html$/.test(a)), html = fs.readFileSync(file, 'utf8');
if (args[0] === '--selftest') selftest(); else {
  const { doc, bad, notes } = parse(html); console.log(`read ${[...doc.keys()].filter(i => BY[i]).length} quests of ${LIVE.length} and ${[...doc.keys()].filter(i => !BY[i]).length} scenes of ${game.size - LIVE.length}`);
  for (const [id, fs1] of Object.entries(QUEST_TEXT)) for (const [f, v] of Object.entries(fs1)) if (!game.has(id) || !game.get(id).some(x => x[1] === f)) bad.push(`quest-text.js has ${id} ${f}, which the game no longer has`); else if (flat(base(id, f)) !== flat(v.was)) notes.push(`${title(id)} ${f}: the code's own words were changed too since; the doc's are used`);
  for (const n of notes) console.log('note: ' + n); if (bad.length) { console.log(`\n${bad.length} THINGS WRONG WITH THE DOC, nothing is applied:`); for (const b of bad) console.log(' - ' + b); process.exit(1); }
  console.log('every ID is known, no label is missing');
  if (args.includes('--unreal')) unreal(doc, args.find(a => /\.md$/.test(a))); else {
    const ch = differences(doc); console.log(ch.length ? `\n${ch.length} changes in ${new Set(ch.map(c => c.id)).size} quests or scenes:\n` : 'no changes'); for (const c of ch) console.log(show(c) + '\n');
    if (args.includes('--apply') && ch.length) { const out = {}; for (const [id, want] of game) for (const [, f] of want) { const b = wording(doc.get(id), id, f); if (b !== flat(base(id, f))) (out[id] ??= {})[f] = { was: base(id, f), now: shape(id, f, b) }; }
      const F = path.join(HERE, 'src/quest-text.js'), top = fs.readFileSync(F, 'utf8').split('\n')[0]; fs.writeFileSync(F, `${top}\nexport const QUEST_TEXT = ${JSON.stringify(out, null, 1)};\n`); console.log('written to src/quest-text.js'); } } }

function unreal(doc, report) { const R = path.join(HERE, '../Lanternreach-UE/Content/LRData/'), rd = f => JSON.parse(fs.readFileSync(R + f, 'utf8')), W = rd('lanternreach.json'), S = rd('stories.json'), U = new Map(W.quests.map(q => [q.id, structuredClone(q)]));
  for (const [id, e] of Object.entries(S.edits)) { if (!U.has(id)) console.log('note: Unreal edits an unknown quest ' + id); else Object.assign(U.get(id), e); } for (const id of Object.keys(S.gone)) U.delete(id);
  // a dungeon's quest that took the place of an old errand keeps that errand's ID in Unreal (k_squeak); here it is story_part (xwa_3)
  const theirs = {}; for (const q of S.quests) { const id = BY[q.id] && !BY[q.id].gone ? q.id : `${q.story}_${q.part}`; if (U.has(id)) console.log('note: two quests are ' + id); theirs[id] = q.id; U.set(id, q); }
  const get = (q, f) => { const m = f.match(/^(ask|answer|goal)(\d+)$/); if (!m) return q[f]; const i = m[2] - 1, a = (q.ask || q.asks || [])[i]; return m[1] === 'goal' ? q.obj[i]?.label : a && (Array.isArray(a) ? a[m[1] === 'ask' ? 0 : 1] : a[m[1] === 'ask' ? 'ask' : 'text'] ?? Object.values(a)[m[1] === 'ask' ? 0 : 1]); };
  const onlyU = [...U.keys()].filter(i => !doc.has(i)), onlyD = LIVE.map(q => q.id).filter(i => !U.has(i)), diff = [], more = [];
  for (const q of LIVE) { const u = U.get(q.id); if (!u) continue; for (const [, f] of game.get(q.id)) { const a = flat(get(u, f)), b = wording(doc.get(q.id), q.id, f); if (a !== b) diff.push({ id: q.id, f, was: a, now: b }); } const x = []; if (u.obj.length !== q.obj.length) x.push(`goals: Unreal ${u.obj.length}, doc ${q.obj.length}`); if ((u.ask || u.asks || []).length !== (q.asks || []).length) x.push(`questions: Unreal ${(u.ask || u.asks || []).length}, doc ${(q.asks || []).length}`); if (flat(u.prog) && !flat(q.prog)) x.push('only Unreal has a reminder'); if (x.length) more.push(`${title(q.id)}: ${x.join('; ')}`); }
  const scen = [], US = { PROLOGUE: S.intro, WHISPERS: S.whispers, BOSS_LINES: S.bosses, ENDINGS: S.ending, CHAPTERS: S.chapters }; for (const [id, want] of game) { if (BY[id]) continue; const [s, k] = id.split('.'); for (const [, f] of want) { const m = f.match(/^line(\d+)$/), o = s === 'PROLOGUE' ? US.PROLOGUE : s === 'CHAPTERS' ? S.chapters.find(c => c.n === +k) : s === 'FINALE' ? S.whispers[k] : s === 'END_LINES' ? S.whispers.end : US[s]?.[k], v = o == null ? '' : m ? o[m[1] - 1] : typeof o === 'string' ? o : o[f]; const a = flat(v), b = wording(doc.get(id), id, f); if (a !== b) scen.push({ id, f, was: a, now: b }); } }
  const words = t => t.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).join(' '), small = d => words(d.was) === words(d.now), all = [...diff, ...scen];
  console.log(`\nUnreal: ${U.size} quests in play. Only in Unreal: ${onlyU.length}. Only in the doc: ${onlyD.length}. Under another ID in Unreal: ${Object.entries(theirs).filter(([a, b]) => a !== b).length}. Texts that differ: ${diff.length} in ${new Set(diff.map(d => d.id)).size} quests (${diff.filter(small).length} only in signs or capitals), ${scen.length} in scenes. Built differently: ${more.length}`);
  const md = [`# Quest text: Unreal against the doc\n`, `## Only in Unreal (${onlyU.length})\n`, ...onlyU.map(i => `- ${U.get(i).name} [${i}]`), `\n## Only in the doc (${onlyD.length})\n`, ...onlyD.map(i => '- ' + title(i)), `\n## Other number of goals, questions or reminders (${more.length})\n`, ...more.map(m => '- ' + m), `\n## Worded differently (${all.length})\n`, ...all.map(d => `**${title(d.id)}**, ${labelOf(d.id, d.f)}\n- Unreal: ${d.was.replace(/\n/g, ' ¶ ') || '(nothing)'}\n- Doc: ${d.now.replace(/\n/g, ' ¶ ')}\n`)].join('\n');
  if (report) { fs.writeFileSync(report, md); console.log('the whole list: ' + report); } else console.log(md); }

function selftest() { let ok = 0, no = 0; const esc = s => s.replace(/&/g, '&amp;').replace(/'/g, '&#39;'), clean = parse(html), c0 = clean.bad.length ? [] : differences(clean.doc); console.log(`the doc as it is: ${clean.bad.length} faults, ${c0.length} changes`);
  const cut = (from, a, b) => { const i = html.indexOf(from); if (i < 0) throw new Error('not found: ' + from); const j = html.indexOf(a, i); if (j < 0) throw new Error('not found: ' + a); return html.slice(0, j) + b + html.slice(j + a.length); };
  const t = (what, h, test) => { const r = parse(h), ch = r.bad.length ? [] : differences(r.doc).filter(d => !c0.some(c => c.id === d.id && c.f === d.f && c.now === d.now)); const good = test(r.bad, ch); good ? ok++ : no++; console.log((good ? 'ok   ' : 'FAIL ') + what + (r.bad[0] ? ' -> ' + r.bad[0] : ch[0] ? ` -> ${ch.length} change: ${ch[0].id} ${ch[0].f}` : '')); };
  const one = (id, f, has) => (b, c) => !b.length && c.length === 1 && c[0].id === id && c[0].f === f && c[0].now.includes(has), fault = re => b => b.some(x => re.test(x));
  const Q = '[quest nl_wicks]', h3 = html.lastIndexOf('<h3', html.indexOf(Q)), name = html.slice(h3, html.indexOf('</h3>', h3));
  t('new name', html.replace(name, name.replace('Pinched', 'Nipped')), one('nl_wicks', 'name', 'Nipped')); t('new offer', cut(Q, 'Fine. Grubbers', 'Well. Grubbers'), one('nl_wicks', 'offer', 'Well. Grubbers')); t('second paragraph', cut(Q, 'Wind bends a wick', 'Gales bend a wick'), one('nl_wicks', 'offer', 'Gales'));
  t('goal', cut(Q, 'Cold lanterns looked at', 'Cold lamps seen'), one('nl_wicks', 'goal1', 'lamps')); t('reminder', cut(Q, 'Cold lantern posts', 'Dark lantern posts'), one('nl_wicks', 'prog', 'Dark')); t('a new paragraph', cut(Q, 'Wind bends a wick.', 'Wind bends a wick.</span></p><p><span>'), one('nl_wicks', 'offer', 'wick.\nRain')); t('a soft line break', cut(Q, 'Wind bends a wick. ', 'Wind bends a wick.<br>'), one('nl_wicks', 'offer', 'wick.\nRain'));
  t('answer', cut('[quest sv_1]', 'I grew up with rude', 'I was raised on rude'), one('sv_1', 'answer1', 'raised')); t('whisper', cut('[scene WHISPERS.first]', 'You covered it', 'You hid it'), one('WHISPERS.first', 'line1', 'hid')); t('recap', cut('[scene CHAPTERS.1]', 'are going out', 'have gone out'), one('CHAPTERS.1', 'recap', 'have gone'));
  t('typed by hand: curly signs', cut(Q, 'Fine. Grubbers', 'That&rsquo;s fine&hellip; Grubbers'), one('nl_wicks', 'offer', "That's fine... Grubbers")); t('a comment in the doc', cut(Q, 'Fine. Grubbers', 'Fine.<sup><a href="#cmnt1" id="cmnt_ref1">[a]</a></sup> Grubbers').replace('</body>', '<div><p><a href="#cmnt_ref1" id="cmnt1">[a]</a><span>hm</span></p></div></body>'), (b, c) => !b.length && !c.length);
  t('unknown ID', cut(Q, 'nl_wicks', 'nl_wikcs'), fault(/nl_wikcs.*not known/)); t('same ID twice', cut('[quest nl_stranger]', 'nl_stranger', 'nl_wicks'), fault(/twice/)); t('label gone', cut(Q, 'Reminder:', ''), fault(/"Reminder" is missing/)); t('label misspelt', cut(Q, 'Finished:', 'Finnished:'), fault(/"Finished" is missing/)); t('label twice', cut(Q, 'Reminder:', 'Offer:'), fault(/"Offer" is there twice/)); t('a goal too many', cut(Q, 'Reminder:', 'Goal 2: x</p><p>Reminder:'), fault(/"Goal 2" does not belong/));
  t('a text emptied', cut(Q, 'Cold lanterns looked at', ''), fault(/nothing is written after "Goal 1"/)); t('name not a heading', html.replace(name, name.replace('<h3', '<p')).replace(name.replace('<h3', '<p') + '</h3>', name.replace('<h3', '<p') + '</p>'), fault(/name is missing/)); t('gray line gone', cut(Q, '[quest nl_wicks]', ''), fault(/gray line under|nl_wicks\] is missing|is missing from the doc/));
  console.log(`${ok} right, ${no} wrong`); process.exit(no ? 1 : 0); }
