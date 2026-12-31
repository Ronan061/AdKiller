import { TALE_CHAT, TALE_TOPICS } from './tales-data.js';
// Lanternreach: how the story in story.js shows up while you play. There is no story text in here: all of it is in story.js.
// main.js calls initStory once, storyTick every frame, and asks storyGreet / storyTopics / storyLog for words when it draws a sheet.
// Nothing extra is saved. Where the story has got to is worked out from which quests are finished, so old saves simply join in.
import { GONE, STORY_NPCS, STORY_QUESTS, CHAPTERS, ENDINGS, PROLOGUE, WHISPERS, FINALE, END_LINES, BOSS_LINES, TOPICS, GREETINGS, HERO_BLURB, HERO_ASIDE, DUSK_CRIES, DUSK_RUNS, STORY_MOUTH, CAVE_OX, CAVE_OZ, VOICES, TITLE_TAG } from './story.js';

let C = null, S = null, seen = null, slow = 0, now = 0;
const $ = id => document.getElementById(id), rnd = a => a[Math.floor(Math.random() * a.length)];
const Q = {}, NPC = {}, FAR = -9000;
const st = id => S.q[id] ? S.q[id].s : 0, done = id => st(id) === 2 || (GONE[id] && st(GONE[id]) === 2);
const ready = id => done(id) || (st(id) === 1 && Q[id].obj.every((o, i) => S.q[id].c[i] >= o.n));
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const longDark = () => done('nl_noon') && !ready('nl_end');
const fits = t => (!t.after || done(t.after)) && (!t.before || !done(t.before)) && (!t.ready || ready(t.ready));
TOPICS.push(...TALE_TOPICS);
const last = (list, f) => { for (let i = list.length - 1; i >= 0; i--) if (f(list[i])) return list[i]; return null; };

// ---------- words on the screen ----------
const CSS = `
#dlgBody p,#logBody p{white-space:pre-line}
#stdark{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity 2.5s;background:radial-gradient(circle at 50% 56%,rgba(8,5,24,0) 9%,rgba(7,5,22,.58) 44%,rgba(4,3,14,.86) 82%)}
#stdark.on{opacity:1}
#stsay{position:absolute;left:50%;top:calc(var(--st) + 62px);transform:translateX(-50%);width:max-content;max-width:min(460px,44vw);padding:6px 12px;border-radius:12px;background:rgba(14,11,24,.8);border:1px solid rgba(170,150,255,.35);font-size:13px;line-height:1.3;text-align:center;opacity:0;transition:opacity .35s;pointer-events:none}
#stsay.on{opacity:1}
#stsay b{color:#c9b8ff}#stsay.gold b{color:var(--gold2)}
@media (max-height:500px){#stsay{top:calc(var(--st) + 92px)}}
@media (max-width:560px){#stsay{top:calc(var(--st) + 200px);max-width:84vw}}
#stwh{position:fixed;left:0;right:0;top:19%;padding:26px 12vw;background:radial-gradient(ellipse at center,rgba(8,5,20,.62),rgba(8,5,20,0) 68%);text-align:center;pointer-events:none;z-index:9;opacity:0;transition:opacity .9s;font:600 clamp(16px,2.5vw,23px)/1.45 Cinzel,Georgia,serif;color:#e6deff;text-shadow:0 0 18px rgba(120,90,255,.9),0 1px 3px #000,0 0 40px #000}
#stwh.on{opacity:1}
body.sthush #big{opacity:0!important}
#stveil{position:fixed;inset:0;background:#fff3cf;opacity:0;pointer-events:none;z-index:8;transition:opacity 1.6s}
.qopt.ask{background:rgba(150,130,230,.12);border-color:rgba(170,150,255,.35);font-weight:500}
.qopt.ask.old{opacity:.6}
#logBody details{margin:6px 0}#logBody summary{color:#d8c48f;font-weight:600;cursor:pointer;padding:4px 0}
#logBody .stnext{padding:8px 10px;border-radius:10px;background:rgba(242,195,91,.12);border:1px solid rgba(242,195,91,.3)}`;
function el(id, parent, before) { const e = document.createElement('div'); e.id = id; before ? parent.insertBefore(e, before) : parent.appendChild(e); return e; }

let whQ = [], whT = 0, whOn = false;           // the Shadow speaking: slow lines in the middle of the screen
function whisper(lines) { if (lines) whQ = [...lines]; } // anything it had not got round to saying is dropped
const cards = []; const card = (a, b, ms) => cards.push([a, b, ms]); // big titles wait until the Shadow has finished
let sayT = 0;                      // people speaking: a line near the top
function say(who, text, secs, gold) {
  if (whOn) return;
  const e = $('stsay'); e.innerHTML = (who ? `<b>${C.esc(who)}:</b> ` : '') + C.esc(text); e.classList.toggle('gold', !!gold); e.classList.add('on');
  sayT = secs || Math.min(9, 2.2 + text.length * 0.052);
}
const brief = t => { t = t.split('\n')[0]; const m = t.match(/^.{40,150}?[.!?](?= |$)/); return m ? m[0] : t; };

// ---------- the people who travel ----------
function spotFor(n, stop) {
  if (stop.hidden) return { x: FAR, z: 1200, hidden: true };
  let x, z;
  if (stop.cave) return { x: CAVE_OX + stop.cave[0], z: CAVE_OZ + stop.cave[1] };
  if (stop.near) { const b = NPC[stop.near]; x = b.x + (stop.dx || 0); z = b.z + (stop.dz || 0); } else [x, z] = C.WP(...stop.at);
  const h0 = stop.near ? C.hAt(NPC[stop.near].x, NPC[stop.near].z) : C.hAt(x, z);
  return clear(x, z, h0, n) || { x, z };
}
function clear(x, z, h0, n) { // the nearest clear, dry, level spot
  for (let i = 0; i < 90; i++) {
    const r = i ? 0.6 + i * 0.13 : 0, a = i * 2.4, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r, h = C.hAt(px, pz);
    if (h < 0.15 || Math.abs(h - h0) > 1.6) continue;
    const [cx, cz] = C.collide(px, pz, 0.8); if (Math.hypot(cx - px, cz - pz) > 0.01) continue;
    if (C.npcs.some(o => o !== n && Math.hypot(o.x - px, o.z - pz) < 2.6)) continue;
    return { x: px, z: pz };
  }
  return null;
}
function placeNodes() { // the things there is only one of go exactly where the story says
  for (const t of C.qnodes) {
    if (!t.nd.spot) continue; const nd = t.nd;
    if (t.q.id === 'nl_door') { t.x = mouth.x + 2.6; t.z = mouth.z + 0.4; continue; }
    if (nd.x > 1500) { t.x = nd.x; t.z = nd.z; continue; }
    const x = nd.x + (nd.dx || 0), z = nd.z + (nd.dz || 0), p = clear(x, z, C.hAt(x, z), null) || { x, z }; t.x = p.x; t.z = p.z;
  }
}
function place(n, stop) {
  const p = spotFor(n, stop), y = p.hidden ? -50 : C.hAt(p.x, p.z);
  n.x = n.d.x = p.x; n.z = n.d.z = p.z; n.y = y; n.stop = stop; n.away = !!p.hidden;
  if (stop.ry !== undefined) n.ry = n.d.ry = stop.ry;
  n.g.position.set(p.x, y, p.z); n.g.rotation.y = n.ry; n.lab.position.set(p.x, y + 2.55, p.z); n.mk.position.set(p.x, y + 3.35, p.z);
  if (n.blob) n.blob.position.set(p.x, y + 0.04, p.z);
  for (const q of STORY_QUESTS) if (q.area.near === n.id && !q.nodes) { q.area.x = p.x; q.area.z = p.z; }
}
function settle(all) {
  for (const s of STORY_NPCS) {
    const n = NPC[s.id]; if (!n) continue;
    const want = last(s.stops, fits) || s.stops[0]; if (n.stop === want) continue;
    // nobody blinks out in front of you: they leave once you are well away, unless the story needs them this minute
    if (!all && !want.now && !n.away && dist(n, C.player) < 45) continue;
    const near = !all && !want.hidden; place(n, want);
    if (near && dist(n, C.player) < 40) C.burst(n.x, n.y + 1, n.z, s.id === 'aldreth' || s.id === 'osanne' ? 0xffd27a : 0x9a8aff, 26, 1.6, 2.6, 0.9, 0.35);
  }
}

// ---------- the fights: the Duskward shout and run away, and bosses have something to say ----------
let watch = null, watchN = 0, cryT = 0; const runners = [], pool = {}, woke = new Set();
function watchList() { if (watch && watchN === C.mobs.length) return; watchN = C.mobs.length; watch = C.mobs.filter(m => m.def.dusk || BOSS_LINES[m.kind]); }
function runAway(m) {
  const key = m.kind, g = (pool[key] = pool[key] || []).pop() || C.castAll(C.humanoid(m.def.look));
  C.scene.add(g); g.visible = true; m.anim.dt = 9; m.g.visible = false; if (m.sh) m.sh.visible = false;
  const a = Math.atan2(m.x - C.player.x, m.z - C.player.z) + (Math.random() - 0.5) * 0.9;
  runners.push({ g, key, x: m.x, z: m.z, a, t: 0, anim: { speed: 0, atk: 0, atkDur: 0.6, hit: 0 } });
}
function runTick(dt) {
  for (let i = runners.length - 1; i >= 0; i--) {
    const r = runners[i]; r.t += dt; const v = 6.4;
    if (r.t > 0.25) {
      let nx = r.x + Math.sin(r.a) * v * dt, nz = r.z + Math.cos(r.a) * v * dt; const [cx, cz] = C.collide(nx, nz, 0.5);
      if (Math.hypot(cx - nx, cz - nz) > 0.02 || C.hAt(cx, cz) < -0.3) r.a += dt * 7;
      if (C.hAt(cx, cz) > -0.5) { r.x = cx; r.z = cz; }
      r.anim.speed = v;
    }
    const y = C.hAt(r.x, r.z); r.g.position.set(r.x, y, r.z); r.g.rotation.set(0, r.a, 0); C.animate(r.g, r.anim, dt);
    if (r.t > 4.2) { C.burst(r.x, y + 1, r.z, 0x6a5a9a, 14, 1.2, 1.6, 0.8, 0.4); C.scene.remove(r.g); pool[r.key].push(r.g); runners.splice(i, 1); }
  }
}
function fights() {
  watchList();
  for (const m of watch) {
    if (dist(m, C.player) > 60) { if (!m.dead) m.fled = false; continue; }
    const L = BOSS_LINES[m.kind];
    if (m.dead) {
      if (m.fled) continue; m.fled = true;
      if (m.anim.dt > 2) continue; // it was already gone before you got here
      if (m.def.dusk) { runAway(m); if (cryT <= 0 && Math.random() < 0.5) { cryT = 7; const t = rnd(DUSK_RUNS); say(t.startsWith('“') ? m.def.name : '', t); } }
      else if (L && L.fall) say('', L.fall, 0, true);
      if (m.kind === 'theshadow') whisper(FINALE.fall);
      continue;
    }
    m.fled = false;
    if (m.st !== 'chase') continue;
    if (m.def.dusk) { if (cryT <= 0 && sayT <= 0) { cryT = 11; say(m.def.name, rnd(DUSK_CRIES)); } }
    else if (L && L.wake && !woke.has(m.kind)) { woke.add(m.kind); say('', L.wake, 0, true); }
    if (m.kind === 'theshadow') { const f = m.hp / m.max; if (f < 0.5 && !woke.has('half')) { woke.add('half'); whisper(FINALE.half); } if (f < 0.25 && !woke.has('quarter')) { woke.add('quarter'); whisper(FINALE.quarter); } }
  }
}

// ---------- the iron door, the First Lantern, and the Long Dark ----------
let door = null, mouth = null, first = null, doorT = 0;
function box(w, h, d, mat, x, y, z, p) { const m = new C.THREE.Mesh(new C.THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); p.add(m); return m; }
function buildDoor() {
  mouth = C.mouths.find(m => m.cave === STORY_MOUTH.cave); if (!mouth) return;
  const T = C.THREE, iron = new T.MeshLambertMaterial({ color: 0x3a3a46 }), rim = new T.MeshLambertMaterial({ color: 0x5a5866 }), glow = new T.MeshBasicMaterial({ color: 0x8a7aff });
  door = new T.Group(); box(12.4, 9.5, 0.7, iron, 0, 4.2, 0, door);
  for (const y of [1.4, 4.4, 7.4]) box(12.4, 0.5, 0.9, rim, 0, y, 0, door);
  for (const x of [-4.2, 0, 4.2]) box(0.45, 9.5, 0.9, rim, x, 4.2, 0, door);
  box(0.3, 1.1, 0.5, rim, 0, 3.1, -0.7, door); box(1.1, 0.25, 0.5, rim, 0, 2.6, -0.7, door);
  for (const x of [-2.1, 2.1]) box(0.5, 0.5, 0.3, glow, x, 5.6, -0.45, door); // two small panes, like eyes
  door.position.set(mouth.x, C.hAt(mouth.x, mouth.z) - 0.3, mouth.z + 2.4); C.castAll(door); C.scene.add(door);
}
function buildLantern() {
  const T = C.THREE, g = new T.Group(), brass = new T.MeshLambertMaterial({ color: 0xa8843c }), tin = new T.MeshLambertMaterial({ color: 0x6a6a72 }), stone = new T.MeshLambertMaterial({ color: 0x4a4660 });
  const pane = new T.MeshBasicMaterial({ color: 0x5a4fae, transparent: true, opacity: 0.85 }), core = new T.MeshBasicMaterial({ color: 0xffc860 });
  const cyl = (a, b, h, n, m, y) => { const c = new T.Mesh(new T.CylinderGeometry(a, b, h, n), m); c.position.y = y; g.add(c); return c; };
  cyl(3.4, 4.2, 1.1, 6, stone, 0.5); cyl(1.9, 2.4, 0.5, 6, brass, 1.3); cyl(0.3, 2.3, 1.5, 6, brass, 7.1); cyl(0.7, 0.7, 0.5, 8, brass, 8);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2, s = new T.Group(); s.rotation.y = a; g.add(s);
    box(1.75, 4.6, 0.12, i === 3 ? tin : pane, 0, 3.9, 1.62, s); box(0.22, 4.8, 0.22, brass, 1.0, 3.9, 1.6, s);
  }
  const flame = new T.Mesh(new T.SphereGeometry(0.75, 12, 10), core); flame.position.y = 3.6; flame.scale.y = 1.6; g.add(flame);
  g.position.set(CAVE_OX, C.hAt(CAVE_OX, CAVE_OZ + 266), CAVE_OZ + 266.5); C.scene.add(g);
  const halo = new T.Group(), ray = (r, h, o, y) => { const m = new T.Mesh(new T.CylinderGeometry(r, r, h, 28), new T.MeshBasicMaterial({ color: 0xffcf7a, transparent: true, opacity: o, depthWrite: false })); m.position.y = y; m.renderOrder = 3; halo.add(m); };
  ray(24, 0.04, 0.16, 0.16); ray(16, 0.04, 0.2, 0.2); ray(9, 0.04, 0.25, 0.24); halo.visible = false; g.add(halo);
  first = { g, pane, core, flame, halo, open: null };
}
function land(dt) {
  const p = C.player, shut = !(ready('nl_door'));
  if (door) {
    door.visible = shut;
    if (shut && p.x < 1500 && Math.abs(p.x - mouth.x) < 7 && p.z > mouth.z + 1.2 && p.z < mouth.z + 6) {
      p.z = mouth.z + 1.2; p.goal = null;
      if ((doorT -= dt) <= 0) { doorT = 6; C.toast(st('nl_door') === 1 ? 'The door has a hook, about the height of a lantern.' : 'Cold iron. There is no keyhole, only a hook.', '', 3000); }
    } else doorT -= dt;
  }
  if (first) {
    const open = ready('nl_end'); first.flame.scale.setScalar((open ? 1.7 : 0.75) * (1 + Math.sin(now * 9) * 0.05)); first.flame.scale.y *= 1.5;
    if (first.open !== open) { first.open = open; first.halo.visible = open; first.pane.color.set(open ? 0xffe6a0 : 0x5a4fae); first.core.color.set(open ? 0xfffbe6 : 0xffc860); }
  }
  const dark = longDark(), out = p.x < 1500;
  if (C.longDark) C.longDark(dark); $('stdark').classList.toggle('on', dark && out);
  if (C.fires) for (const f of C.fires) for (const o of f) if (o.visible === dark) o.visible = !dark;
}

// ---------- noticing that the story has moved ----------
const chapter = () => last(CHAPTERS, c => st(c.from) > 0);
function snapshot() { const o = {}; for (const id in Q) o[id] = (ready(id) ? 1 : 0) + st(id) * 2; return o; }
function moved() {
  const cur = snapshot();
  if (!seen || seen.S !== S.q) { // a hero has just been loaded, so nothing here is news
    seen = { S: S.q, cur, ch: chapter(), hero: null, voices: new Set() }; settle(true); woke.clear(); whQ.length = 0; return;
  }
  const was = seen.cur; seen.cur = cur;
  for (const id in Q) {
    if (cur[id] === was[id]) continue;
    const q = Q[id], nowReady = cur[id] & 1, wasReady = was[id] & 1, isDone = cur[id] >= 4, wasDone = was[id] >= 4;
    if (q.whisper && (q.obj.length ? nowReady && !wasReady : isDone && !wasDone)) whisper(WHISPERS[q.whisper]);
    if (id === 'nl_door' && nowReady && !wasReady) { C.sfx('level'); C.bigText('The door knows you', 'Only a lit lantern opens it', 3600); }
    if (id === 'nl_noon' && isDone && !wasDone) { C.sfx('die'); C.refresh(); }
    if (id === 'nl_end' && nowReady && !wasReady) {
      whisper(END_LINES.nl_end); C.sfx('level'); $('stveil').style.opacity = 1; setTimeout(() => $('stveil').style.opacity = 0, 1500);
      card('The lanterns are lit', 'Every road. Every door.', 5200);
    }
    if (id === 'nl_end' && isDone && !wasDone) card('The end of the Long Dark', 'Five sides to see by, and one to be kind with', 6000);
  }
  const ch = chapter();
  if (ch !== seen.ch) { seen.ch = ch; if (ch) card('Chapter ' + ch.n + ': ' + ch.name, ch.sub, 4600); }
  settle(false);
}
let place0 = '';
function places() {
  const p = C.player, here = p.x > 1500 && Math.abs(p.z - (CAVE_OZ + 120)) < 260 ? 'hall' : '';
  if (here && !place0 && !done('nl_shadow')) whisper(FINALE.enter); place0 = here;
  // the Duskward, and the three who lead the story, call out the first time you come by
  if (sayT <= 0 && !whOn && !p.inCombat && !C.busy() && !$('big').classList.contains('on')) for (const s of STORY_NPCS) {
    const n = NPC[s.id]; if (!n || n.away || seen.voices.has(s.id) || dist(n, p) > 11 || dist(n, p) < 3) continue;
    seen.voices.add(s.id); say(n.name, brief(storyGreet(n, n.d.hello)), 0, s.id === 'aldreth' || s.id === 'osanne'); break;
  }
  if (seen.hero !== S.hero) { seen.hero = S.hero; const q = Q.nl_stranger; q.done0 = q.done0 || q.done; q.done = q.done0 + (HERO_ASIDE[S.hero] ? '\n\n' + HERO_ASIDE[S.hero] : ''); }
}

// ---------- called from main.js ----------
export function storyGreet(n, old) { if (!C || !(S = C.S())) return old;
  const c = NPC[n.id] === n && (!done('nl_noon') || done('nl_end')) ? TALE_CHAT.filter(t => t.npc === n.id && (!t.after || done(t.after))) : []; if (c.length) { const i = n.chatN = (n.chatN || 0) + 1; if (i % 2) return c[(i >> 1) % c.length].text; } // every other time, what has changed since
  const g = last(GREETINGS, t => t.npc === n.id && NPC[n.id] === n && fits(t)); return g ? g.text : old; }
const asked = new Set();
export function storyTopics(n) {
  if (!C || !(S = C.S()) || NPC[n.id] !== n) return '';
  const list = TOPICS.map((t, i) => [t, i]).filter(([t]) => t.npc === n.id && fits(t)).slice(-5);
  return list.map(([t, i]) => `<button class="qopt ask${asked.has(i) ? ' old' : ''}" data-ask="${i}">${C.esc(t.ask)}</button>`).join('');
}
function answer(i) {
  const t = TOPICS[i], n = NPC[t.npc]; asked.add(i); C.sfx('ui');
  $('dlgBody').innerHTML = `<p><i>${C.esc(t.ask)}</i></p><p>${C.esc(t.text.replace(/\n/g, '\n\n'))}</p>${storyTopics(n)}<div class="btnrow"><button class="btn" data-stback="${t.npc}">Back</button><button class="btn alt" data-close>Goodbye</button></div>`;
  $('dlgBody').querySelectorAll('[data-close]').forEach(b => b.onclick = () => C.closeSheets()); $('dlg').querySelector('.card').scrollTop = 0;
}
function next() { // what to do to move the story on
  const M = {}; for (const q of C.QUESTS) M[q.id] = q;
  const goal = STORY_QUESTS.find(q => q.id.startsWith('nl_') && !done(q.id)); if (!goal) return '';
  let q = goal; for (let i = 0; i < 700 && !st(q.id); i++) { const need = q.req.map(r => M[r]).find(r => r && !done(r.id)); if (!need) break; q = need; }
  const who = n => (C.QUESTS && NPC[n] ? NPC[n].name : '');
  const t = !st(q.id) ? `Talk to ${who(q.giver)} (${q.name}, level ${q.lv}).` : ready(q.id) ? `Talk to ${who(q.to || q.giver)} (${q.name}).` : q.prog || q.name;
  return `<p class="stnext"><b>Next in the story:</b> ${C.esc(t)}</p>`;
}
export function storyLog() {
  if (!C || !(S = C.S())) return '';
  const ch = chapter(), old = CHAPTERS.filter(c => ch && c.n < ch.n), end = Object.keys(ENDINGS).find(done);
  let h = '<h3>The story so far</h3>';
  if (end) h += `<p>${C.esc(ENDINGS[end])}</p>`; else if (ch) h += `<p><b>Chapter ${ch.n}: ${C.esc(ch.name)}.</b> ${C.esc(ch.recap)}</p>`; else h += '<p>The lanterns of Mossbrook Vale are going dark. Maren, at the Hollowmere inn, knows more than she is saying.</p>';
  h += next();
  if (old.length) h += `<details><summary>Earlier chapters</summary>${old.map(c => `<p><b>${c.n}. ${C.esc(c.name)}.</b> ${C.esc(c.recap)}</p>`).join('')}</details>`;
  return h + '<h3>Your quests</h3>';
}
export function initStory(ctx) {
  C = ctx; for (const q of STORY_QUESTS) Q[q.id] = q;
  for (const n of C.npcs) if (!NPC[n.id]) NPC[n.id] = n;
  for (const s of STORY_NPCS) { const n = NPC[s.id], k = C.scene.children; n.blob = k[k.indexOf(n.g) + 1]; } // the soft round shadow under their feet is added just after them
  document.head.appendChild(document.createElement('style')).textContent = CSS;
  const hud = $('hud'); el('stdark', hud, hud.firstChild); el('stsay', hud); el('stwh', document.body); el('stveil', document.body);
  $('dlgBody').addEventListener('click', e => { const b = e.target.closest('[data-ask],[data-stback]'); if (!b) return; if (b.dataset.stback) C.talk(NPC[b.dataset.stback]); else answer(+b.dataset.ask); });
  for (const id in HERO_BLURB) if (C.HEROES[id]) C.HEROES[id].blurb = HERO_BLURB[id];
  const tag = document.querySelector('#title .tag'); if (tag) tag.textContent = TITLE_TAG;
  // the Shadow's creatures: the same shapes as the living ones, gone dark
  const dark = new C.THREE.MeshLambertMaterial({ color: 0x1a1626, emissive: 0x120e20 }), eye = new C.THREE.MeshBasicMaterial({ color: 0xd8ccff });
  for (const m of C.mobs) if (m.def.shade) m.g.traverse(o => { if (o.isMesh && !o.userData.shade) o.material = o.material && o.material.isMeshBasicMaterial ? eye : dark; });
  buildDoor(); buildLantern(); placeNodes();
}
let opened = false;
export function storyTick(dt) {
  if (!C || !(S = C.S()) || !C.started()) return;
  now += dt; cryT -= dt;
  if (sayT > 0 && (sayT -= dt) <= 0) $('stsay').classList.remove('on');
  if (!opened) { opened = true; if (S.lvl === 1 && !S.kills && !Object.keys(S.q).length) whisper(PROLOGUE); }
  if (whT > 0) { whT -= dt; if (whOn && whT < 1) { whOn = false; $('stwh').classList.remove('on'); } if (whT <= 0 && !whQ.length) document.body.classList.remove('sthush'); }
  else if (whQ.length && !C.busy() && !$('big').classList.contains('on')) { const t = whQ.shift(); $('stwh').textContent = t; $('stwh').classList.add('on'); document.body.classList.add('sthush'); $('stsay').classList.remove('on'); sayT = 0; whOn = true; whT = 2.6 + t.length * 0.055; }
  else if (cards.length && !C.busy() && !$('big').classList.contains('on')) C.bigText(...cards.shift());
  runTick(dt); land(dt);
  if ((slow -= dt) <= 0) { slow = 0.2; moved(); fights(); places(); }
}
