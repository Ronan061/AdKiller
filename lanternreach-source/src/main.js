import { houseMaterials } from './village.js';
import { smallCrowds, TOWNS } from './folk.js';
import { settleTowns } from './market.js';
import { fpsBox, makePace } from './pace.js';
import { lie } from './gait.js';
import { nameRoom } from './names.js';
import { cullSparks, freezeWorld, makeWarm, oneSkin } from './rig.js';
import { cells as landCells, CITY, CITY_AT, onShown, setFar, SUN, FARM } from './world.js';
import { farShadows, natureHere, stepAside, wholeSteps , dimShine, PC } from './nature.js';
import { mapPainter } from './painter.js';
import { dressMenus, itemSquare, emptySquare, sharpMap, drawChart, WORLD } from './menus.js';
import { makeEffects } from './effects.js';
import { LIVES, lives } from './lives.js';
import { makeSky, softBeam } from './sky.js';
import { townsperson } from './village.js';
import * as THREE from 'three';
import { CRAGS, openCrags } from './crags.js';
import { fireTime } from './fires.js';
import { newGrid, Inst as LandInst, buildWorld, hAt as hAtW, collide, deep, PW as P, P as PD, PATHS, EXT, ZE, ZE_S, DZ, SZ, ZMIN, groundColor, rng, occl, colliders, occlAround, cullScenery, treeTime, SUNW, updateGlow, eveGlow, glowSpots, waterTime, pathDist, inOutpost, inBounds } from './world.js';
import { startSamples, boneTick, play as sample, need as needVoice, say as voice, throat, hitOn, samplesDebug } from './samples.js';
import { startSound, duckMusic, setBiome, setMuted, snapBiome, soundDebug, setWeatherSound } from './sound.js';
import { makeWeather } from './weather.js';
import { CAVES, CAVE_X0, caveAt, caveById, caveCeil, caveFloor, caveMargin, caveInside, buildCaves, furnishCaves, buildQuarry, TUBES, tubeSL, tubeFloorS, tubeFloorAt, tubeOf, TUBE_HW, TUBE_H, PORTALS, caveAir, caveTone } from './caves.js';
// the ground under your feet: the land, or the floor of a tunnel sloping down into the quarry
const hAt = (x, z) => { const c = CITY.y(x, z) ?? SUN.y(x, z); if (c !== null) return c; const f = tubeFloorAt(x, z); if (f !== null) return f; const h = hAtW(x, z); return h - SUN.low(x, z, h); };
import { W as WP, U as UP, K, Z0, OLD2, OLD3 } from './warp.js';
import { makeNet, cleanCode, MAX_PLAYERS } from './net.js';
import { initDesktop, desk, keyLabel } from './desktop.js';
import { HR, EVE, pass, look, clock, awake, makeLamps } from './hours.js';
import { initStory, storyTick, storyGreet, storyTopics, storyLog } from './storyplay.js'; /* story */
import { WTYPE, TYPE_TREE, TYPES, LOOTW, convertName, weaponArt, weaponIcon } from './weapons.js';
import { humanoid, animHuman, hero, slimHero, bonewalker, creature, animCreature, makeTextures, TEX, label, shadow, M, MB, APP_SKINS, APP_HAIRC, APP_CLOTH, APP_OUTFITS, APP_BUILDS, APP_HAIRS, APP_BEARDS, APP_EYES, APP_HEADS } from './models.js';
import { ZONE, AREAS, MOBS, SPAWNS, NPCS, QUESTS, START_GEAR, SHOP, SHOPS, TOWN_ORDER, CARTERS, LOOT_NAMES, HEROES, HERO_IDS, TREES, TREE_IDS, TIER_NEED, TALENTS, OLD_CLS, MAX_LVL, xpNeed, TAL_ROWS, EVOLVE, EVO_IDS, EVO_EVERY, LANTERNS, BEACON, SHRINE, SHRINES } from './data.js';

const $ = id => document.getElementById(id);
const EMBED = /embed=1/.test(location.search) && window.parent !== window;
const LK = 'adkiller.lantern.v1';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (a, b) => a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rnd(a, b + 1));
const d2 = (a, b) => { const x = a.x - b.x, z = a.z - b.z; return Math.sqrt(x * x + z * z); }; // many thousand times a frame: Math.hypot is several times slower
// Dec 22: the same seed gives every phone the same creatures in the same spots, so players together share one world
function seeded(seed, fn) { const R = Math.random; let a = seed >>> 0; Math.random = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; try { return fn(); } finally { Math.random = R; } }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const QBY = Object.fromEntries(QUESTS.map(q => [q.id, q]));
const NBY = Object.fromEntries(NPCS.map(n => [n.id, n]));
const RM = [0.6, 1, 1.3, 1.7, 2.1];
const RNAME = ['Junk', 'Common', 'Uncommon', 'Rare', 'Heirloom'];

// ---------------- save ----------------
let S;
const HERO = h => HEROES[h] || HEROES.bram;
// Dec 23: heroes made in the creator have their own name and look (app); the four first heroes still work as before
const APP_N = { lk: APP_OUTFITS.length, b: APP_BUILDS.length, sk: APP_SKINS.length, hs: APP_HAIRS.length, hc: APP_HAIRC.length, bd: APP_BEARDS.length, ey: APP_EYES.length, hd: APP_HEADS.length, cc: APP_CLOTH.length };
const cleanName = n => String(n || '').replace(/[^A-Za-z\u00C0-\u024F' -]/g, '').replace(/\s+/g, ' ').replace(/^[ '-]+|[ '-]+$/g, '').slice(0, 16);
function cleanApp(a) {
  if (!a || typeof a !== 'object') return null;
  const nm = cleanName(a.nm); if (nm.length < 2) return null;
  const o = { nm }; for (const [k, n] of Object.entries(APP_N)) { const v = Math.floor(+a[k]); o[k] = isFinite(v) && v >= 0 && v < n ? v : 0; }
  return o;
}
const heroDef = (h, app) => app ? Object.assign({}, HERO(h), { name: app.nm, look: APP_OUTFITS[app.lk].look, tag: APP_OUTFITS[app.lk].name, blurb: '', app }) : HERO(h);
const okHid = (h, app) => HERO_IDS.includes(h) || (/^c[a-z0-9]{2,14}$/.test(h) && !!cleanApp(app));
// 4 tap slots, then 4 swipe slots per button (up, right, down, left)
const NSLOT = 20, DIRS = ['up', 'right', 'down', 'left'], DIRA = ['↑', '→', '↓', '←'];
const slotOf = (b, d) => d < 0 ? b : 4 + b * 4 + d;
const slotName = i => desk.pc ? 'key ' + keyLabel(i) : i < 4 ? 'button ' + (i + 1) : 'button ' + (((i - 4) >> 2) + 1) + ', swipe ' + DIRS[(i - 4) & 3];
const fresh = (hero = 'bram') => ({ v: 2, reset: 0, t: 0, at: 0, hero, alts: {}, lvl: 1, xp: 0, gold: 0, hp: -1, x: WP(2, 47)[0], z: WP(2, 47)[1], ry: 0.9, wv: 4, q: {}, bag: [], eq: { w: Object.assign({}, HERO(hero).start.w), a: Object.assign({}, HERO(hero).start.a), c: null }, pot: 3, lant: [], beacon: 0, tal: [], evo: {}, bar: Array(NSLOT).fill(null), opt: { mute: 0, gfx: 0 }, tut: 0, kills: 0, deaths: 0, app: null, hat: 0, mount: 0, home: 'Hollowmere', homeAt: 0, tw: ['Hollowmere'] });
// what belongs to one hero; the rest of the save is shared by all of them
const CHAR = ['hat', 'mount', 'home', 'homeAt', 'tw', 'app', 'lvl', 'xp', 'gold', 'hp', 'x', 'z', 'ry', 'q', 'bag', 'eq', 'pot', 'lant', 'beacon', 'tal', 'evo', 'bar', 'kills', 'deaths'];
// Dec 25: the Homeward Lantern in your bag takes you to your home town; the elder of each town can make it your home.
// It works once every 10 minutes, timed by the clock, so closing the game or switching devices doesn't reset the wait.
const HOMES = { maren: 'Hollowmere', hedda: 'Wayrest', brannoc: 'Frostwatch', hesk: 'Kettlehearth', maudrey: 'Murkholm', saffa: 'Dunehold', nadira: 'Palmwell' };
const HOME_TOWNS = Object.values(HOMES), HOME_CD = 10 * 60 * 1000;
const charOf = s => { const o = {}; for (const k of CHAR) o[k] = s[k]; return JSON.parse(JSON.stringify(o)); };
// weapons are saved under their sword names and shown with the name that fits how you fight
const CANON = {};
for (const t of TREE_IDS) { const T = TREES[t]; for (const [k, v] of Object.entries(T.rename)) CANON[v] = k; if (T.wnames) T.wnames.forEach((row, i) => row.forEach((n, j) => { CANON[n] = LOOT_NAMES.w[i][j]; })); }
const canonW = it => { if (it && it.k === 'w' && !it.t && CANON[it.n]) it.n = CANON[it.n]; return it; };
// talents are kept in the order learned; replay them so the rules always hold
function cleanTal(list, lvl) {
  const out = [], cnt = { valor: 0, grave: 0, thorn: 0, ember: 0 };
  if (Array.isArray(list)) for (const id of list) { const T = TALENTS[id]; if (!T || out.includes(id) || out.length >= lvl || cnt[T.tree] < TIER_NEED[T.tier]) continue; out.push(id); cnt[T.tree]++; }
  return out;
}
// evolutions: one every 10 levels, each basic skill can evolve twice
function cleanEvo(e, tal, lvl) {
  const out = {}; let left = Math.floor(lvl / EVO_EVERY);
  if (e && typeof e === 'object') for (const id of EVO_IDS) { const v = Math.floor(+e[id]) || 0; if (v <= 0 || (id !== 'attack' && !tal.includes(id))) continue; const n = Math.min(v, 2, left); if (n > 0) { out[id] = n; left -= n; } }
  return out;
}
function cleanItem(it) {
  if (!it || typeof it !== 'object' || typeof it.n !== 'string') return null;
  const o = { n: it.n.slice(0, 60), k: ['w', 'a', 'c', 'j'].includes(it.k) ? it.k : 'j', r: clamp(Math.floor(+it.r) || 0, 0, 4), l: clamp(Math.floor(+it.l) || 1, 1, MAX_LVL) };
  for (const f of ['d', 'h', 'cr', 'rg', 'v']) { const v = Math.floor(+it[f]); if (isFinite(v) && v > 0) o[f] = Math.min(v, 9999); }
  if (o.k === 'w' && TYPES.includes(it.t)) o.t = it.t;
  return o;
}
function clean(d) {
  if (!d || typeof d !== 'object') return fresh();
  const hid = okHid(d.hero, d.app) ? d.hero : OLD_CLS[d.cls] || 'bram';
  const s = cleanChar(d, hid);
  if (d.alts && typeof d.alts === 'object') for (const [k, v] of Object.entries(d.alts)) { const h = okHid(k, v && v.app) ? k : OLD_CLS[k]; if (h && h !== hid && v && typeof v === 'object' && !s.alts[h]) s.alts[h] = charOf(cleanChar(v, h)); }
  return s;
}
function cleanChar(d, hero) {
  const s = fresh(hero);
  const num = (v, a, b, def) => { v = +v; return isFinite(v) ? clamp(v, a, b) : def; };
  s.app = cleanApp(d.app);
  s.reset = num(d.reset, 0, 9e15, s.reset); s.t = Math.floor(num(d.t, 0, 1e9, 0)); s.at = num(d.at, 0, 9e15, 0);
  s.lvl = Math.floor(num(d.lvl, 1, MAX_LVL, 1)); s.xp = Math.floor(num(d.xp, 0, 1e7, 0)); s.gold = Math.floor(num(d.gold, 0, 1e8, 0));
  s.hp = num(d.hp, -1, 1e5, -1); s.x = num(d.x, -EXT, 3400, s.x); if (s.x > EXT && !caveInside(s.x, num(d.z, -9e9, 9e9, 0), 0.4)) { const m = MOUTH('warren'); s.x = m.x + m.dx * 6; d.z = m.z + m.dz * 6; } s.z = num(d.z, ZMIN, s.x > EXT ? 9000 : ZE, s.z); if (d.wv !== 4 && typeof d.x === 'number' && typeof d.z === 'number') { const [dx, dz] = d.wv === 3 ? OLD3.U(d.x, d.z) : d.wv === 2 ? OLD2.U(d.x, d.z) : [d.x, d.z], [wx, wz] = WP(dx, dz); s.x = wx; s.z = wz; } s.wv = 4; // move saves from earlier, smaller layouts to the same spot
  s.ry = num(d.ry, -99, 99, 0); s.hat = num(d.hat, 0, 9e15, 0); s.home = HOME_TOWNS.includes(d.home) ? d.home : 'Hollowmere'; s.homeAt = num(d.homeAt, 0, 9e15, 0); s.tw = ['Hollowmere', ...(Array.isArray(d.tw) ? d.tw.filter(t => TOWN_ORDER.includes(t) && t !== 'Hollowmere') : [])].filter((t, i, a) => a.indexOf(t) === i); s.mount = d.mount ? 1 : 0; // Dec 25: the riding frog stays yours once Jory gives it to you
  if (d.q && typeof d.q === 'object') for (const q of QUESTS) { const e = d.q[q.id]; if (e && (e.s === 1 || e.s === 2)) { s.q[q.id] = { s: e.s, c: q.obj.map((o, i) => clamp(Math.floor(+(e.c || [])[i]) || 0, 0, o.n)) }; if (e.s === 1 && Array.isArray(e.k)) s.q[q.id].k = [...new Set(e.k.map(v => Math.floor(+v)).filter(v => v >= 0 && v < 99))]; } }
  if (Array.isArray(d.bag)) s.bag = d.bag.map(cleanItem).filter(Boolean).map(canonW).slice(0, 40);
  if (d.eq && typeof d.eq === 'object') for (const k of ['w', 'a', 'c']) { if (k in d.eq) { const it = canonW(cleanItem(d.eq[k])); s.eq[k] = it && it.k === k ? it : null; } }
  s.pot = Math.floor(num(d.pot, 0, 99, 3));
  s.tal = cleanTal(d.tal, s.lvl);
  s.evo = cleanEvo(d.evo, s.tal, s.lvl);
  { const t = WTYPE[mainTree(s.tal, hero)]; for (const it of [s.eq.w, ...s.bag]) if (it && it.k === 'w' && !it.t) { it.n = convertName(it.n, t); it.t = t; } } // older saves: every weapon becomes the kind its hero fights with
  if (Array.isArray(d.bar)) s.bar = Array.from({ length: NSLOT }, (_, i) => { const id = d.bar[i]; return s.tal.includes(id) && !TALENTS[id].passive && d.bar.indexOf(id) === i ? id : null; });
  if (!Array.isArray(s.bar) || s.bar.length !== NSLOT) s.bar = Array(NSLOT).fill(null);
  for (const id of s.tal) if (!TALENTS[id].passive && !s.bar.includes(id)) { const e = s.bar.indexOf(null); if (e >= 0) s.bar[e] = id; }
  if (Array.isArray(d.lant)) s.lant = [...new Set(d.lant.map(v => Math.floor(+v)).filter(v => v >= 0 && v < LANTERNS.length))];
  s.beacon = d.beacon ? 1 : 0; s.tut = Math.floor(num(d.tut, 0, 99, 0)); s.kills = Math.floor(num(d.kills, 0, 1e9, 0)); s.deaths = Math.floor(num(d.deaths, 0, 1e9, 0));
  if (d.opt && typeof d.opt === 'object') { s.opt.mute = d.opt.mute ? 1 : 0; s.opt.gfx = clamp(Math.floor(+d.opt.gfx) || 0, 0, 2); if (typeof d.opt.mpName === 'string') s.opt.mpName = d.opt.mpName.replace(/[\u0000-\u001f]/g, '').slice(0, 18); }
  return s;
}
// Dec 24: heroes sync between devices through the Ad killer player's GitHub saves. Two saves are merged hero by hero: each hero
// keeps whichever copy was played last (hat, the time it was last played), so heroes made or played on different devices all
// survive. The same merge runs on the Ad killer page (adkiller-code.js); keep the two alike.
const SHARED = new Set(['v', 'reset', 't', 'at', 'hero', 'alts', 'opt', 'tut']);
function mergeSaves(a, b) {
  const ok = d => d && typeof d === 'object' && !Array.isArray(d);
  if (!ok(a)) return b; if (!ok(b)) return a;
  const ra = +a.reset || 0, rb = +b.reset || 0; if (ra !== rb) return ra > rb ? a : b; // a start-over wins everywhere
  const base = (+a.at || 0) >= (+b.at || 0) ? a : b, other = base === a ? b : a;
  const used = c => c && ((+c.lvl || 1) > 1 || (+c.xp || 0) > 0 || (+c.kills || 0) > 0 || c.app || (c.q && Object.keys(c.q).length) || (Array.isArray(c.tal) && c.tal.length));
  const heroes = d => { const o = {}; if (d.hero) { const c = {}; for (const k in d) if (!SHARED.has(k)) c[k] = d[k]; c.hat = +d.hat || +d.at || 0; if (used(c) || d === base) o[d.hero] = c; }
    if (ok(d.alts)) for (const [k, v] of Object.entries(d.alts)) if (ok(v) && !o[k]) o[k] = Object.assign({}, v, { hat: +v.hat || 0 }); return o; };
  const hb = heroes(base), ho = heroes(other), all = Object.assign({}, ho, hb);
  for (const k of Object.keys(ho)) if (hb[k] && ho[k].hat > hb[k].hat && (k !== base.hero || used(ho[k]))) all[k] = ho[k];
  const out = {}; for (const k of SHARED) if (k in base) out[k] = base[k];
  out.t = Math.max(+a.t || 0, +b.t || 0); out.at = Math.max(+a.at || 0, +b.at || 0);
  Object.assign(out, all[base.hero] || {}); out.hero = base.hero; out.alts = {};
  for (const k of Object.keys(all).sort()) if (k !== base.hero) out.alts[k] = all[k];
  return out;
}
const newer = (a, b) => !b || a.reset > b.reset || (a.reset === b.reset && (a.t > b.t || (a.t === b.t && a.at > b.at)));
let dirty = false, lastSaveT = 0, parentAnswered = false, playerName = '';
function persist() {
  dirty = false; S.at = Date.now(); S.hat = S.at; S.x = +player.x.toFixed(2); S.z = +player.z.toFixed(2); S.ry = +player.ry.toFixed(2); S.hp = Math.round(player.hp);
  if (EMBED && parentAnswered) { try { window.parent.postMessage({ type: 'lr-save', save: JSON.parse(JSON.stringify(S)) }, location.origin === 'null' ? '*' : location.origin); } catch (e) { } }
  else { try { localStorage.setItem(LK, JSON.stringify(S)); } catch (e) { } }
}
const saveSoon = () => { dirty = true; };

// ---------------- renderer ----------------
const canvas = $('gl');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: (window.devicePixelRatio || 1) < 2, stencil: true /* never used, but some browsers measure depth more finely with it */, powerPreference: 'high-performance' }); }
catch (e) { $('loading').hidden = true; const er = $('err'); er.hidden = false; er.textContent = 'This device could not start 3D graphics. Try another browser, or turn off Low Power Mode.'; throw e; }
const DPR = Math.min(window.devicePixelRatio || 1, 2);
// Dec 31: a phone's screen can be finer than the 2x the game draws at. "Full sharpness" (off unless chosen, kept on this device only, not in the save) draws every point of it.
const FULL_DPR = Math.min(window.devicePixelRatio || 1, 4), FULL_KEY = 'adkiller.lantern.full', canFull = FULL_DPR > DPR + 0.05;
let fullOn = false; try { fullOn = canFull && localStorage.getItem(FULL_KEY) === '1'; } catch (e) { }
const topPr = () => fullOn ? FULL_DPR : DPR;
// what share r of the sharpness comes to; at the lowest looks full sharpness ends where the normal picture does, so a slow phone is never worse off
const prFor = r => { const v = DPR * r + (fullOn ? (FULL_DPR - DPR) * Math.max(0, (r - 0.5) * 2) : 0); return Math.max(DPR > 1 ? 1 : 0.7, v); };
let pr = topPr();
renderer.setPixelRatio(pr); renderer.debug.checkShaderErrors = false; // asking for errors makes the game wait for the graphics chip each time a new paint is first seen
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// Dec 25: a gentle filmic curve keeps bright skies and fires from clipping and gives the colours more depth
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
const FOG = 0xc6d6dc;
scene.fog = new THREE.Fog(FOG, 55, 165);
scene.background = new THREE.Color(FOG);
// Blackmire's air: thick green-grey fog that closes in as you come down the pass
const FOG_A = new THREE.Color(FOG), FOG_B = new THREE.Color(0xb3c1cc), SKY_B = new THREE.Color(0xb4bea4), WHITE = new THREE.Color(0xffffff);
let airK = -1, airNear = 55, airFar = 165;
const airCol = new THREE.Color(FOG), MIST = new THREE.Color(0xb8c0c4), SNOWFOG = new THREE.Color(0xe4ecf0), STORMC = new THREE.Color(0x6e7a80);
const FOG_D = new THREE.Color(0xe6d2a8), SKY_D = new THREE.Color(0xfff0d0), DES_Z0 = WP(0, 200)[1], DES_Z1 = WP(0, 240)[1];
function swampAir(z) {
  const t = Math.min(1, Math.max(0, (-200 - z) / 50)), d = Math.min(1, Math.max(0, (z - DES_Z0) / (DES_Z1 - DES_Z0))), key = t - d * 2; if (Math.abs(key - airK) < 0.004) return; airK = key;
  airCol.copy(FOG_A).lerp(FOG_B, t).lerp(FOG_D, d); airNear = 55 - 22 * t + 15 * d; airFar = 165 - 40 * t + 45 * d; // Dec 24: the desert's air is warm, dusty and clear
  const sky = scene.userData.sky; if (sky) sky.material.color.copy(WHITE).lerp(SKY_B, t).lerp(SKY_D, d);
}
// the weather thickens the air: mist and blizzards pull the fog in, storms darken it, lightning lights everything for a moment
const HEMI_SKY = new THREE.Color(0xdcecff), HEMI_GND = new THREE.Color(0x55602f);
// how far underground the air is: 0 out in the open, rising as you walk down a tunnel, 1 at its foot and in the caves
function underK() { if (selOpen && selModel) return 0; const t = tubeOf(player.x, player.z); if (t) return Math.max(0, Math.min(1, t.s / (t.tb.Ls * 0.8))); return player.x > CAVE_X0 ? 1 : 0; }
function applyWeatherAir() {
  setHour();
  const u = underK(), inside = player.x > CAVE_X0 && !(selOpen && selModel), TONE = u > 0 ? caveTone(inside ? caveAt(player.x, player.z) : (tubeOf(player.x, player.z) || { tb: {} }).tb.c) : null, CAVE_AIR = u > 0 ? TONE.air : HEMI_SKY, CAVE_SKY = u > 0 ? TONE.sky : HEMI_SKY, CAVE_GND = u > 0 ? TONE.ground : HEMI_GND;
  if (scene.userData.sky) scene.userData.sky.visible = !inside; clouds.visible = !inside; sun.castShadow = !!shadowsOn; sun.shadow.intensity = u < 0.5 ? 1 : 0; // underground the shadows are made clear, not switched off: that would make every paint anew, a stop of half a second at the door
  hemi.color.copy(HEMI_SKY).multiply(HR.above).lerp(CAVE_SKY, u); hemi.groundColor.copy(HEMI_GND).multiply(HR.above).lerp(CAVE_GND, u); sun.color.copy(SUN_COL).multiply(HR.beam).lerp(SUN_COL, u);
  { const ca = inside ? caveAir(caveAt(player.x, player.z) || {}) : null; // Dec 24: the hall in the clouds is open to the sky
    if (ca) { if (scene.userData.sky) scene.userData.sky.visible = true; clouds.visible = true; hemi.color.copy(HEMI_SKY); hemi.groundColor.set(0xc8d8e8); scene.fog.near = ca.near; scene.fog.far = ca.far; scene.fog.color.set(ca.fog); scene.background.set(ca.fog); hemi.intensity = ca.hemi; sun.intensity = ca.sun; return; } }
  if (u >= 1) { scene.fog.near = 16; scene.fog.far = 92; scene.fog.color.copy(CAVE_AIR); scene.background.copy(CAVE_AIR); hemi.intensity = 1.45; sun.intensity = 0.55; return; }
  const w = WX.state, f = w.fog;
  scene.fog.near = airNear * (1 - 0.65 * f); scene.fog.far = airFar * (1 - 0.55 * f);
  scene.fog.color.copy(airCol).lerp(w.white > 0.05 ? SNOWFOG : w.storm > 0.05 ? STORMC : MIST, Math.min(0.7, f * 0.8));
  scene.fog.color.multiply(HR.air); if (WX.flash > 0) scene.fog.color.lerp(WHITE, WX.flash * 0.5 * (0.3 + 0.7 * HR.day));
  scene.background.copy(scene.fog.color);
  hemi.intensity = HEMI_I * HR.fill * (1 - 0.35 * w.dim) + WX.flash * 2.5; sun.intensity = SUN_I * (1 - 0.65 * w.dim);
  if (u > 0) { scene.fog.near += (16 - scene.fog.near) * u; scene.fog.far += (92 - scene.fog.far) * u; scene.fog.color.lerp(CAVE_AIR, u); scene.background.copy(scene.fog.color); hemi.intensity += (1.45 - hemi.intensity) * u; sun.intensity += (0.55 - sun.intensity) * u; }
}
const camera = new THREE.PerspectiveCamera(58, 1, 0.25, 200);
const HEMI_I = 1.5, SUN_I = 3.0; // Dec 25: less flat fill and a stronger, warmer sun, so shapes and shadows read better
const hemi = new THREE.HemisphereLight(0xdcecff, 0x55602f, HEMI_I); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe8c4, SUN_I); sun.position.set(60, 90, 40); scene.add(sun); scene.add(sun.target);
const WXG = new THREE.Group(); scene.add(WXG); // everything that falls, so that none of it is drawn under the rock of Frostwatch
const WX = makeWeather(WXG, renderer);
const SUN_DIR = new THREE.Vector3(60, 90, 40).normalize(), SH_NEAR = 34; let SH_R = SH_NEAR; SUNW.value.copy(SUN_DIR);
{ const c = sun.shadow.camera; c.left = c.bottom = -SH_R; c.right = c.top = SH_R; c.near = 1; c.far = 260; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.05; sun.shadow.mapSize.set(1024, 1024); }
const SUN_COL = sun.color.clone(), LAMPS = makeLamps(scene), LAMP_AT = []; let hourSaid = '', hourT = 0;
// the hour you see: on the hero screen, in the caves and in the hall in the clouds it is always the same bright morning
function setHour() {
  const kept = selOpen && selModel, inside = player.x > CAVE_X0, open = !kept && !inside; look(open ? HR.h : 9.5); SUN_DIR.copy(HR.light); SUNW.value.copy(SUN_DIR).multiplyScalar(Math.cbrt(HR.high > 0 ? HR.high : 0.05 * HR.low));
  const G = houseMaterials().glow.color; G.setScalar(0.75 + 1.45 * HR.lamp); eveGlow(open ? HR.lamp : 0); dimShine(1 - 0.45 * HR.lamp); W.water.material.specular.setHex(0xdff4ff).multiplyScalar(0.06 + 0.94 * HR.high * (1 - HR.lamp)); // a lamp close by would lie on the water as a white patch
  const rock = CITY.inside > 0.5; LAMPS.tick(open && !rock, player, LAMP_AT, S && S.opt.gfx === 2); const t = SUN.lamps; if (t) LAMPS.town(open ? t : [], camera.position.x, camera.position.y, camera.position.z);
}
let shadowsOn = null;
function reachShadows(s) { // the better the look, the further the shadows reach, just as sharp
  const r = s > 2.5 ? 62 : s > 2 ? 46 : SH_NEAR; if (r === SH_R) return; SH_R = r; const c = sun.shadow.camera; c.left = c.bottom = -r; c.right = c.top = r; c.updateProjectionMatrix(); const on = shadowsOn; shadowsOn = null; setShadows(on);
}
function setShadows(on) { // real sun shadows on auto and sharp; off on fast, or when the phone is struggling
  if (on === shadowsOn) return; shadowsOn = on; sun.castShadow = on;
  const big = !on ? 1024 : SH_R > 50 || S && S.opt.gfx === 1 ? 2048 : SH_R > SH_NEAR ? 1408 : 1024; if (sun.shadow.map && sun.shadow.mapSize.x !== big) { sun.shadow.map.dispose(); sun.shadow.map = null; } sun.shadow.mapSize.set(big, big);
  heroShadow.material.opacity = on ? 0.5 : 1;
}
function castAll(g) { g.traverse(o => { if (o.isMesh && !o.material.transparent && !o.isSprite) o.castShadow = true; }); return g; }
function followSun(x, z) { // keep the shadow box on the player, snapped to its texels so edges do not crawl
  if (sun.castShadow && sun.shadow.intensity > 0) farShadows(renderer, SUN_DIR, x, hAt(x, z), z); // and the coarse picture of what stands further off
  if (!(selOpen && selModel)) { x -= Math.sin(camYaw) * 9; z -= Math.cos(camYaw) * 9; }
  let y; [x, y, z] = wholeSteps(x, hAt(x, z), z, SUN_DIR, SH_R * 2 / sun.shadow.mapSize.x);
  sun.target.position.set(x, y, z); sun.position.set(x + SUN_DIR.x * 120, y + SUN_DIR.y * 120, z + SUN_DIR.z * 120);
}
{ // Dec 30: the sky: clouds that drift, a sun, and far hills, ice or mesas all the way round
  const sky = makeSky({ sunDir: SUN_DIR, weather: () => { WX.state.flash = WX.flash; return WX.state; }, land: z => [clamp((-200 - z) / 50, 0, 1), clamp((z - DES_Z0) / (DES_Z1 - DES_Z0), 0, 1)], outside: x => x > CAVE_X0 && !(selOpen && selModel), light: { above: HEMI_SKY, below: HEMI_GND, sun: SUN_COL } });
  scene.add(sky); scene.userData.sky = sky;
}
makeTextures();
const LAND = new THREE.Group(); scene.add(LAND); // the open land, put away while you are inside Frostwatch
const W = buildWorld(LAND); for (const e of glowSpots()) LAMP_AT.push(e);
// Dec 22: the spires and tunnel mouths on the quarry floor, and the two rat kobold caves below
const CV = buildCaves(scene, colliders, occl), QY = buildQuarry(scene, hAtW, colliders, occl);
const MOUTH = id => QY.mouths.find(m => m.cave === id) || PORTALS.find(m => m.cave === id); // Dec 24: a dungeon's way in may be a whirlpool or a tornado
// pollen and fireflies in the air around the hero (the clouds are part of the sky now)
const clouds = new THREE.Group(); scene.userData.sky.add(clouds);
const MOTES = 150;
const motes = (() => {
  const g = new THREE.BufferGeometry(), p = new Float32Array(MOTES * 3), c = new Float32Array(MOTES * 3), r = rng(33);
  for (let i = 0; i < MOTES; i++) { p[i * 3] = (r() - 0.5) * 44; p[i * 3 + 1] = 0.4 + r() * 4.5; p[i * 3 + 2] = (r() - 0.5) * 44; }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const cv = document.createElement('canvas'); cv.width = cv.height = 32; const x = cv.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
  const m = new THREE.PointsMaterial({ size: 0.32, map: new THREE.CanvasTexture(cv), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: true });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 5; o.userData.seed = Array.from({ length: MOTES }, () => [r() * 6.28, 0.4 + r() * 0.8]); scene.add(o); return o;
})();
const moteCol = new THREE.Color(), moteGlow = new THREE.Color(0x9ff0c0), motePollen = new THREE.Color(0xfff2c0), moteMire = new THREE.Color(0xc6ff7a), moteFly = new THREE.Color(0xffd860);
let ambT = 0;
function updateAmbient(dt) {
  for (const sp of clouds.children) { sp.userData.a += dt * 0.004; sp.position.x = Math.cos(sp.userData.a) * sp.userData.d; sp.position.z = Math.sin(sp.userData.a) * sp.userData.d; }
  if (!motes.visible) return;
  ambT += dt;
  const pa = motes.geometry.attributes.position, ca = motes.geometry.attributes.color, sd = motes.userData.seed, cx = player.x, cz = player.z;
  const forest = clamp(1 - (Math.hypot(cx - P.forest.x, cz - P.forest.z) - 20 * K) / (20 * K), 0, 1), mire = clamp(1 - (Math.hypot(cx - P.mire.x, cz - P.mire.z) - 14 * K) / (18 * K), 0, 1);
  moteCol.copy(motePollen).lerp(moteFly, HR.night).lerp(moteGlow, forest).lerp(moteMire, mire);
  for (let i = 0; i < MOTES; i++) {
    const [ph, sp] = sd[i]; let x = pa.getX(i) + Math.sin(ambT * 0.6 * sp + ph) * dt * 0.6 + dt * 0.25, z = pa.getZ(i) + Math.cos(ambT * 0.5 * sp + ph * 1.3) * dt * 0.6;
    if (x - cx > 22) x -= 44; else if (x - cx < -22) x += 44; if (z - cz > 22) z -= 44; else if (z - cz < -22) z += 44;
    const y = hAt(x, z); const base = Math.max(y, 0.1) + 0.5 + (i % 9) * 0.45 + Math.sin(ambT * sp + ph) * 0.3;
    pa.setXYZ(i, x, base, z);
    const tw = 0.35 + 0.65 * Math.max(0, Math.sin(ambT * (1.2 + sp) + ph * 3)), k = (0.35 + 0.65 * Math.max(forest, mire)) * tw;
    ca.setXYZ(i, moteCol.r * k, moteCol.g * k, moteCol.b * k);
  }
  pa.needsUpdate = true; ca.needsUpdate = true;
}

// ---------------- entities ----------------
const player = { x: WP(2, 47)[0], z: WP(2, 47)[1], y: 0, ry: Math.PI, hp: 100, tgt: null, auto: false, swingT: 0, cdm: {}, potCd: 0, combatT: 99, dead: false, anim: { speed: 0, atk: 0, atkDur: 0.42, cast: 0 }, dash: null, goal: null, r: 0.45, inCombat: false, jy: 0, vy: 0, air: false };
let heroModel = null;
const heroShadow = shadow(0.6); scene.add(heroShadow);
// ---- Dec 23: riding. A frog (Dec 24, was a pony) from Jory the carter at level 10, twice as fast as running; roads speed up everyone a little ----
const MOUNT_LVL = 10, RIDE_K = 2, ROAD_WALK = 1.3, ROAD_RIDE = 1.15, HIP_Y = 0.95;
const STEED_K = 1.3, mkSteed = () => { const g = oneSkin(creature('ridefrog'), 'ridefrog'); g.scale.setScalar(STEED_K); return g; }; // Dec 24: the mount is a big riding frog
const steed = castAll(mkSteed()), steedAnim = { speed: 0 }; steed.visible = false; scene.add(steed);
const SEAT = (steed.userData.seat || 1.52) * STEED_K, hopY = g => g.userData.body.position.y * STEED_K; // the rider rises and falls with each hop
let townT = 0, nearTown = false;
function nearVillagers(x, z) { for (const n of npcs) if (Math.abs(n.x - x) + Math.abs(n.z - z) < 24) return true; return false; }
function placeBlocksRide(p) { if (p.x > CAVE_X0 || tubeOf(p.x, p.z, 3)) return 'cave'; nearTown = nearVillagers(p.x, p.z); if (nearTown) return 'town'; return ''; }
function dismount(why) {
  const p = player; if (!p.mounted) return; p.mounted = false; p.anim.ride = false; p.autoRe = why === 'cave' || why === 'town';
  burst(p.x, p.y + 0.4, p.z, 0xb89a72, 8, 1.2, 1.2, 0.5, 0.3); refreshMountBtn();
  if (why === 'town') toast('Your frog hops along beside you through town.', '', 1800); else if (why === 'cave') toast('No room to ride down here. Your frog follows you on foot.', '', 2200);
}
function mountUp(quiet) {
  const p = player; if (!S.mount || p.mounted || p.dead) return false;
  if (p.inCombat) { if (!quiet) toast('Not while you are fighting.', 'r', 1800); return false; }
  const why = placeBlocksRide(p); if (why) { if (!quiet) toast(why === 'cave' ? 'No room to ride down here.' : 'Walk through town, then ride again past the edge of it.', '', 2200); return false; }
  p.mounted = true; p.anim.ride = true; p.autoRe = false; p.dash = null; sfx('jump'); burst(p.x, p.y + 0.6, p.z, 0xb89a72, 12, 1.6, 1.5, 0.6, 0.35); refreshMountBtn(); return true;
}
function refreshMountBtn() { const b = $('mountB'); if (!b) return; b.hidden = !S || !S.mount; b.classList.toggle('on', !!player.mounted); b.setAttribute('aria-label', player.mounted ? 'Get off your frog' : 'Ride your frog'); }
function getMount() {
  if (!S || S.mount || S.lvl < MOUNT_LVL) return; S.mount = 1; closeSheets(); refreshMountBtn(); sfx('level');
  bigText('A frog of your own', 'Tap the frog button to ride'); toast('Riding is twice as fast as running. You get off in caves, in towns, and when something hits you.', 'q', 6000); saveSoon();
}
let heroTree = '';
function fixWeapon() {
  const t = myType();
  for (const it of [S.eq.w, ...S.bag]) if (it && it.k === 'w' && !it.t) { it.n = convertName(it.n, t); it.t = t; }
  const w = S.eq.w; if (!w || w.t === t) return;
  S.bag.push(w); S.eq.w = null;
  let best = -1; S.bag.forEach((it, i) => { if (it.k === 'w' && it.t === t && (best < 0 || itemScore(it) > itemScore(S.bag[best]))) best = i; });
  if (best >= 0) S.eq.w = S.bag.splice(best, 1)[0];
  else S.eq.w = { n: convertName('Worn Shortsword', t).replace(/^Worn /, 'Plain '), k: 'w', r: 1, l: w.l, d: Math.max(3, Math.round((2 + w.l * 1.3) * RM[1])), t };
  if (started) toast(`Your ${esc(dname(w))} isn't a ${TREES[mainTree()].path}'s weapon, so it went in your bag. You're holding ${iname(S.eq.w)}.`, 'q', 5200);
  saveSoon(); updateBagBadge();
}
function rebuildHero() {
  if (S) fixWeapon();
  if (heroModel) scene.remove(heroModel);
  heroModel = castAll(hero(S.eq, H().look, mainTree(), S.app)); scene.add(heroModel); heroTree = mainTree();
}
// Dec 29: the old village makes room for the capital, its people move in, and the quests that sent you to the square still do
CITY.clear(LAND, [colliders, occl]); CITY.open({ scene, renderer, time: treeTime, warm: g => { if (warmG) { warmG.also(g); for (const q of g.children) warmG.add(q); } } });
// Dec 30: Sunspan: the rocks and trees on its summit go, and its people, shrine, cart stop and home join the lists the game already keeps
SUN.clear(LAND, [colliders, occl]); SUN.open({ scene, time: treeTime, warm: g => { if (warmG) { warmG.also(g); for (const q of g.children) warmG.add(q); } } });
FARM.open({ scene, time: treeTime });
SUN.join({ people: NPCS, towns: TOWN_ORDER, carters: CARTERS, homes: HOMES, homeTowns: HOME_TOWNS, areas: AREAS });
for (const n of NPCS) NBY[n.id] = n; // Sunspan's people give quests too
for (const n of NPCS) CITY.folk(n);
const LIFE = lives(), spotIn = (nd, p) => (nd.city === 'sun' ? SUN : CITY).spot(...p); LIFE.frost.position.set(CITY.x, 0, CITY.z); { const [x, z] = SUN.spot(0, 0); LIFE.high.position.set(x, 0, z); LIFE.low.position.set(x, 0, z); } scene.add(LIFE.frost, LIFE.high, LIFE.low); // Dec 30: the oven, the mushrooms, the wall of names, the pump, the dye vats and the pigeon tower
{ const inTown = new Set([...LIVES.map(l => l.id), 'dalia', 'noor', 'zafir', 'marrash', 'pimm', 'rasha', 'ashka', 'bebo', 'hadi']); // where the map's circle goes, when the place is in one of the two cities
  for (const q of QUESTS) { if (!q.tale) continue; const nd = q.nodes && q.nodes[0].city && q.nodes[0]; if (nd) { const p = nd.at.map(e => spotIn(nd, e)), x = p.reduce((s, e) => s + e[0], 0) / p.length, z = p.reduce((s, e) => s + e[1], 0) / p.length; Object.assign(q.area, { x, z, r: Math.max(8, ...p.map(e => Math.hypot(e[0] - x, e[1] - z) + 3)) }); } else if (q.area.near && inTown.has(q.area.near)) { const n = NPCS.find(n => n.id === q.area.near); Object.assign(q.area, { x: n.x, z: n.z, r: 8 }); } } }
for (const a of AREAS) if (a.name === 'Frostwatch') a.r = CITY_AT.area;
for (const q of QUESTS) if (q.area && q.area.r < 20 && Math.hypot(q.area.x - CITY.x, q.area.z - CITY.z) < 1) q.area.r = 66;
const npcs = NPCS.map(d => {
  const g = townsperson(d.id) || humanoid(d.look, d.id); if (d.look.staff || d.look.pole) g.userData.fixedArm = true;
  const y = hAt(d.x, d.z); g.position.set(d.x, y, d.z); g.rotation.y = d.ry; scene.add(castAll(g));
  const sh = shadow(0.55); sh.position.set(d.x, y + 0.04, d.z); scene.add(sh);
  const lab = label(d.name, '#9fe79a', d.title); lab.position.set(d.x, y + 2.55, d.z); scene.add(lab);
  const mk = new THREE.Sprite(new THREE.SpriteMaterial({ map: TEX.offer, depthWrite: false, transparent: true })); mk.scale.set(1.1, 1.1, 1); mk.position.set(d.x, y + 3.35, d.z); mk.visible = false; mk.renderOrder = 6; scene.add(mk);
  return { d, id: d.id, x: d.x, z: d.z, y, ry: d.ry, g, mk, lab, anim: { speed: 0, idle: Math.random() * 10 }, friendly: true, top: 2.0, r: 0.5, name: d.name };
});
const mobs = [];
let mobId = 0;
const R0 = rng(99);
// creatures roam wide, well apart from each other and out of the towns
const SPREAD = 2.3, GAP = 9, TOWN_GAP = 17, SOUTH_GAP = 6, SAME_K = 0.5; // in the south a group of one kind keeps 6 apart and other kinds keep 12 away
for (const sp of SPAWNS) { if (sp.r && sp.x < CAVE_X0) sp.r = Math.round(sp.r * SPREAD); sp.south = UP(sp.x, sp.z)[1] > Z0; }
// boss lairs stay clear, so a boss fight isn't joined by a stream of full-strength creatures wandering past
const LAIR_GAP = 24, LAIRS = SPAWNS.filter(sp => sp.r === 0 && !sp.back && MOBS[sp.m].boss);
// named creatures and bosses that stand alone keep a clear patch round them, so you meet them one at a time, not with a pocket alongside
const NAMED = SPAWNS.filter(sp => sp.r === 0 && !sp.back), NAMED_GAP = 22;
// Dec 22: creatures live in pockets of 3 to 10 of one kind, spread evenly over their ground, with the odd loner
const POCKETS = [];
const okSpot = (sp, x, z) => inBounds(x, z, 168) && hAt(x, z) >= -0.5 && !deep(x, z) && (() => { const [cx, cz] = collide(x, z, 0.8); return Math.hypot(cx - x, cz - z) <= 0.01; })() && !NPCS.some(n => Math.hypot(n.x - x, n.z - z) < TOWN_GAP) && !LAIRS.some(b => b !== sp && Math.hypot(b.x - x, b.z - z) < LAIR_GAP) && !NAMED.some(b => Math.hypot(b.x - x, b.z - z) < NAMED_GAP);
// the best of many tries: as far as possible from every other pocket, while the edge of the creature's ground counts as a neighbour, so pockets don't pile up round the rim
function pocketCenter(sp) {
  let best = null, bestS = -1;
  for (let i = 0; i < 60; i++) {
    const a = R0() * 6.283, r = Math.sqrt(R0()) * sp.r, x = sp.x + Math.cos(a) * r, z = sp.z + Math.sin(a) * r;
    if (!okSpot(sp, x, z)) continue;
    let d = (sp.r - r) * 3.5 + 20; for (const p of POCKETS) d = Math.min(d, Math.hypot(p.x - x, p.z - z));
    if (d > bestS) { bestS = d; best = [x, z]; }
  }
  return best || [sp.x, sp.z];
}
function pocketSpot(pk, self) {
  if (!pk.rad) return [pk.x, pk.z];
  let best = null, bestD = -1;
  for (let i = 0; i < 30; i++) {
    const a = R0() * 6.283, r = Math.sqrt(R0()) * pk.rad, x = pk.x + Math.cos(a) * r, z = pk.z + Math.sin(a) * r;
    if (!okSpot(pk.sp, x, z) || (pk.field && !inField(x, z))) continue;
    let near = 1e9; for (const o of pk.mobs) if (o !== self && !o.dead) near = Math.min(near, Math.hypot(o.x - x, o.z - z));
    if (near >= 4.5) return [x, z];
    if (near > bestD) { bestD = near; best = [x, z]; }
  }
  return best || [pk.x, pk.z];
}
function spawnSpot(sp, self) {
  if (self && self.pocket) return pocketSpot(self.pocket, self);
  if (sp.r === 0) return [sp.x, sp.z];
  let best = null, bestD = -1;
  for (let i = 0; i < 60; i++) {
    const a = R0() * 6.283, r = Math.sqrt(R0()) * sp.r, x = sp.x + Math.cos(a) * r, z = sp.z + Math.sin(a) * r;
    if (!inBounds(x, z, 168)) continue;
    if (hAt(x, z) < -0.5 || deep(x, z)) continue; const [cx, cz] = collide(x, z, 0.8); if (Math.hypot(cx - x, cz - z) > 0.01) continue;
    if (NPCS.some(n => Math.hypot(n.x - x, n.z - z) < TOWN_GAP)) continue;
    if (LAIRS.some(b => b !== sp && Math.hypot(b.x - x, b.z - z) < LAIR_GAP)) continue;
    // Dec 20: each kind keeps to its own ground, so a group is one kind and other kinds don't wander in among it
    if (sp.south && SPAWNS.some(o => o !== sp && o.r > 0 && o.m !== sp.m && Math.hypot(o.x - x, o.z - z) < o.r * 0.85)) continue;
    let near = 1e9; for (const o of mobs) if (o !== self && !o.dead) near = Math.min(near, Math.hypot(o.x - x, o.z - z) * (!sp.south || o.kind === sp.m ? 1 : SAME_K));
    if (near >= (sp.south ? SOUTH_GAP : GAP)) return [x, z];
    if (near > bestD) { bestD = near; best = [x, z]; }
  }
  return best || [sp.x, sp.z];
}
// creatures are tougher than they first were: more health, harder hits, faster swings
// Dec 18: each fight costs about 5 times the health it used to (2.5 times the creature's health, 2 times its hits)
const MOB_HP = 1.85, MOB_DMG = 1.75, MOB_ATK = 0.9, SLAM_K = 2;
// Dec 18: from creature level DIFF.full on, a fight costs about 5 times the health it used to: 2.5 times the creature's health and 2 times its hits.
// Level 1 creatures start as they were and climb to the full 5 times by level 8, so a brand new hero can still win its first fights.
const DIFF = { r0: 0, full: 8, hp: 2.5, dmg: 2, bossHp: 1.6, bossDmg: 1.5 };
// Bosses already carry several times a normal creature's health and summon helpers, so at the full 5 times (helpers included) no hero could beat them alone; they get about 2.4 times instead.
const dRamp = L => Math.min(1, DIFF.r0 + (1 - DIFF.r0) * (L - 1) / (DIFF.full - 1));
const hpK = (L, b) => 1 + ((b ? DIFF.bossHp : DIFF.hp) - 1) * dRamp(L), dmgK = (L, b) => 1 + ((b ? DIFF.bossDmg : DIFF.dmg) - 1) * dRamp(L);
// past level 15 the vale grows with you: every creature gains the levels you gain
let partyN = 1; // players in the room
// Dec 23: a creature scales with the players actually fighting it (m.pk), not with everyone online. Tried six ways in a bot
// simulation (sim/scale.mjs); this one leaves players fighting alone untouched, keeps each extra player's step small (45% of
// solo health at most, shrinking after), spreads the extra toughness over health, damage and attack speed, and shares the
// experience so a group levels about a quarter faster than alone at any size, with the holder taking about as much per kill.
// Dec 24: gentler again, so a group of five can just beat ten creatures at once (sim/group.mjs: about three wins in four,
// with two heroes down on average and little health left), while twelve beat them. Each hero still earns about 1.2 times solo XP.
const pkHp = k => 1 + 0.22 * Math.pow(Math.max(0, k - 1), 0.85), pkDmg = k => 1 + 0.05 * Math.max(0, k - 1), pkSpd = k => 1 + 0.05 * Math.sqrt(Math.max(0, k - 1));
const pkXp = k => Math.min(1, 1.2 * pkHp(k) / Math.max(1, k));
function scaleMob(m) {
  m.sc = S ? S.lvl : 1; // every creature has its own level now: the south is 1 to 15, the snow 15 to 22, Blackmire 22 to 30
  const L = m.base, K = m.pk || 1; if (L === m.lvl && m.max && m.pn === K) return;
  // Dec 23: with more players online together every creature has more health (and hits a little harder, see mobDmg)
  const f = m.max ? m.hp / m.max : 1, lost = m.max ? m.max - m.hp : 0, sameLvl = L === m.lvl && m.max; m.lvl = L; m.pn = K; m.max = Math.round((28 + 24 * (L - 1)) * m.def.hp * MOB_HP * hpK(L, m.def.boss || m.temp) * pkHp(K)); m.hp = Math.max(1, sameLvl ? m.max - lost : Math.round(m.max * f)); // a new fighter adds health but never heals the wounds
}
function makeMob(kind, x, z, lvl, extra) {
  const def = MOBS[kind]; const g = castAll(def.look ? humanoid(def.look) : oneSkin(creature(def.model || kind), def.model || kind, def.shade)); scene.add(g);
  if (def.look) { g.userData.human = true; if (def.scale) g.scale.setScalar(def.scale); }
  const sh = shadow(def.r * (def.boss ? 1.3 : 1.1)); scene.add(sh);
  const m = { id: ++mobId, kind, def, lvl, x, z, y: hAt(x, z), sx: x, sz: z, ry: Math.random() * 6.28, st: 'idle', wt: rnd(1, 6), tx: x, tz: z, atkT: 1, stun: 0, dead: false, respawn: 0, g, sh, anim: { speed: 0, atk: 0, atkDur: 0.6, hit: 0 }, r: def.r, top: Math.max(def.top, Math.min(g.userData.tall || 0, def.top * 1.6)), name: def.name, slamCd: 8, slamT: 0, summoned: false, temp: false };
  Object.assign(m, extra || {});
  if (!m.temp) m.home0 = [x, z, lvl];
  m.base = lvl; m.sc = -1; scaleMob(m); m.hp = m.max;
  // far creatures stay hidden until you come near, so their meshes reach the graphics card only when needed
  if (!extra || !extra.temp) { m.far = true; g.visible = false; sh.visible = false; scene.remove(g); scene.remove(sh); m.out = true; }
  mobs.push(m); return m;
}
// Dec 22: Haybarrow Farm is its own place: most of its boars rummage in pockets inside the fenced field,
// and the few outside the fence wander alone or in pairs, well apart from each other
const FIELD = { x0: 40.4, x1: 51.6, z0: 57.8, z1: 64.2 }; // the fenced field at design size, just inside the fence
const inField = (x, z) => { const [a, b] = UP(x, z); return a > FIELD.x0 && a < FIELD.x1 && b > FIELD.z0 && b < FIELD.z1; };
function farmSpawns(sp, d) {
  const nIn = Math.round(sp.n * 0.75); let nOut = sp.n - nIn;
  const fieldSpot = () => { const [x, z] = WP(FIELD.x0 + R0() * (FIELD.x1 - FIELD.x0), FIELD.z0 + R0() * (FIELD.z1 - FIELD.z0)); return [x, z]; };
  // inside: pockets of 3 to 10, spread over the field as evenly as the best of many tries allows
  let left = nIn; const sizes = []; while (left > 0) { const g = Math.min(left, 3 + Math.floor(R0() * 8)); sizes.push(left - g > 0 && left - g < 3 ? left : g); left -= sizes[sizes.length - 1]; }
  const mine = [];
  for (const g of sizes) {
    let best = null, bestS = -1; for (let i = 0; i < 60; i++) { const [x, z] = fieldSpot(); if (!okSpot(sp, x, z)) continue; let dd = 1e9; for (const p of mine) dd = Math.min(dd, Math.hypot(p.x - x, p.z - z)); if (dd > bestS) { bestS = dd; best = [x, z]; } }
    const [x, z] = best || fieldSpot(), pk = { x, z, rad: 3 + Math.sqrt(g) * 2.6, sp, mobs: [], field: true }; POCKETS.push(pk); mine.push(pk);
    for (let i = 0; i < g; i++) { const [mx, mz] = pocketSpot(pk); pk.mobs.push(makeMob(sp.m, mx, mz, ri(d.lv[0], d.lv[1]), { spawn: sp, pocket: pk })); }
  }
  // outside: loners and pairs, at least 15 steps from the fence and 30 from each other
  const outs = [];
  while (nOut > 0) {
    const g = nOut >= 2 && R0() < 0.35 ? 2 : 1; nOut -= g;
    let best = null, bestS = -1;
    for (let i = 0; i < 80; i++) {
      const a = R0() * 6.283, r = Math.sqrt(R0()) * sp.r, x = sp.x + Math.cos(a) * r, z = sp.z + Math.sin(a) * r;
      if (!okSpot(sp, x, z) || inField(x, z)) continue;
      const [da, db] = UP(x, z), edge = Math.max(FIELD.x0 - da, da - FIELD.x1, FIELD.z0 - db, db - FIELD.z1) * 5.5; if (edge < 15) continue;
      let dd = (sp.r - r) * 2 + 25; for (const p of outs) dd = Math.min(dd, Math.hypot(p.x - x, p.z - z));
      if (dd > bestS) { bestS = dd; best = [x, z]; }
    }
    const [x, z] = best || [sp.x + sp.r * 0.7, sp.z], pk = { x, z, rad: g === 2 ? 3.5 : 0, sp, mobs: [] }; POCKETS.push(pk); outs.push(pk);
    for (let i = 0; i < g; i++) { const [mx, mz] = pocketSpot(pk); pk.mobs.push(makeMob(sp.m, mx, mz, ri(d.lv[0], d.lv[1]), { spawn: sp, pocket: pk })); }
  }
}
CITY.on = false; // the packs are thrown as they always were, then those under the hill step aside
seeded(20261222, () => { for (const sp of SPAWNS) {
  const d = MOBS[sp.m];
  if (sp.m === 'boar' && sp.r > 0 && (() => { const [a, b] = UP(sp.x, sp.z); return Math.hypot(a - 46, b - 61) < 4; })()) { farmSpawns(sp, d); continue; }
  if (sp.r === 0) { for (let i = 0; i < sp.n; i++) makeMob(sp.m, sp.x, sp.z, ri(d.lv[0], d.lv[1]), { spawn: sp }); continue; }
  // split the creatures into pockets of 3 to 10, with about one in eight on its own
  let left = sp.n; const sizes = [];
  if (sp.pk) while (left > 0) { const g = Math.min(left, sp.pk[0] + Math.floor(R0() * (sp.pk[1] - sp.pk[0] + 1))); sizes.push(g); left -= g; } // in the caves: small knots of two to four
  while (left > 0) { if (left <= 2 || R0() < 0.12) { sizes.push(1); left--; } else { const g = Math.min(left, 3 + Math.floor(R0() * 8)); sizes.push(left - g > 0 && left - g < 3 ? left : g); left -= sizes[sizes.length - 1]; } }
  for (const g of sizes) {
    const [x, z] = pocketCenter(sp), pk = { x, z, rad: g === 1 ? 0 : sp.pk ? 2.5 + Math.sqrt(g) * 1.8 : 4 + Math.sqrt(g) * 3.2, sp, mobs: [] }; POCKETS.push(pk);
    for (let i = 0; i < g; i++) { const [mx, mz] = pocketSpot(pk); pk.mobs.push(makeMob(sp.m, mx, mz, ri(d.lv[0], d.lv[1]), { spawn: sp, pocket: pk })); }
  }
} });
CITY.on = true; for (const m of mobs) CITY.shift(m);
FARM.settle(mobs, colliders, occl); const FOLK = townFolk(); // after every creature has its place, so nobody else moves
const MOBI = new Map(); for (const m of mobs) if (!m.temp) MOBI.set(m.id, m);
// where a creature comes back after its nth death: worked out the same way on every phone
function respawnSpot(m) { seeded(m.id * 7919 + (m.life || 0) * 104729, () => { const [x, z] = m.spawn ? spawnSpot(m.spawn, m) : [m.sx, m.sz]; m.x = m.sx = x; m.z = m.sz = z; CITY.shift(m); if (m.def.lv[0] !== m.def.lv[1]) { m.base = ri(m.def.lv[0], m.def.lv[1]); m.sc = -1; scaleMob(m); } }); }

// target ring
const ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: TEX.ring, transparent: true, depthWrite: false, color: 0xff5a4a })); ring.renderOrder = 2; ring.visible = false; scene.add(ring);
// slam telegraph
const tele = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: TEX.danger, transparent: true, depthWrite: false })); tele.renderOrder = 2; tele.visible = false; scene.add(tele);

// ---------------- stats ----------------
const H = () => heroDef(S.hero, S.app), myName = () => S.opt.mpName || (S.app && S.app.nm) || playerName || H().name, has = id => S.tal.includes(id);
const treePts = (tal = S.tal) => { const c = { valor: 0, grave: 0, thorn: 0, ember: 0 }; for (const id of tal) c[TALENTS[id].tree]++; return c; };
// you fight with your biggest tree; on a tie, the one you started first
function mainTree(tal = S.tal, hero = S.hero) { const c = treePts(tal); let best = null; for (const id of tal) { const t = TALENTS[id].tree; if (!best || c[t] > c[best]) best = t; } return best || HERO(hero).lean; }
const C = () => TREES[mainTree()];
const AB = () => S.bar.map(id => id ? Object.assign({ id }, TALENTS[id], { name: abName(id) }) : null);
const ptsFree = () => Math.max(0, S.lvl - S.tal.length);
const evoFree = () => Math.max(0, Math.floor(S.lvl / EVO_EVERY) - Object.values(S.evo || {}).reduce((a, b) => a + b, 0));
const canEvolve = id => EVOLVE[id] && evoFree() > 0 && evo(id) < 2 && (id === 'attack' || has(id));
const canLearn = id => { const T = TALENTS[id]; return T && !has(id) && ptsFree() > 0 && treePts()[T.tree] >= TIER_NEED[T.tier]; };
// all the bonuses from talents, added up; worked out again whenever the talents change
let fxRef = null, fxLen = -1, fxC = null;
function FX() {
  if (fxRef === S.tal && fxLen === S.tal.length && fxC) return fxC;
  const o = { ab: {}, cdab: {} };
  for (const id of S.tal) { const f = TALENTS[id].fx; if (!f) continue; for (const [k, v] of Object.entries(f)) { if (k === 'ab' || k === 'cdab') { for (const [a, b] of Object.entries(v)) o[k][a] = (o[k][a] || 0) + b; } else o[k] = (o[k] || 0) + v; } }
  for (const k of ['hp', 'dmg', 'crit', 'critd', 'haste', 'dr', 'dodge', 'regen', 'ooc', 'speed', 'cdr', 'range', 'heal', 'leech', 'exec', 'pot', 'gold', 'min', 'minhp', 'mincap', 'dot', 'dotn', 'stun', 'thorns', 'kill', 'lowdr', 'lowdmg', 'splash', 'aura', 'cheat', 'armort', 'riposte', 'chain']) o[k] = o[k] || 0;
  o.splash = Math.min(o.splash, 0.6); o.aura = Math.min(o.aura, 0.45); o.cdr = Math.min(o.cdr, 0.5); o.leech = Math.min(o.leech, 0.12);
  fxRef = S.tal; fxLen = S.tal.length; fxC = o; return o;
}
const evo = id => (S.evo && S.evo[id]) || 0;
const BF = k => player.buf && player.bufT > 0 ? player.buf[k] || 0 : 0;
// how much harder an ability hits, from talents and evolutions
function abk(id) { let k = 1 + (FX().ab[id] || 0); if (id === 'cleave' && evo('cleave')) k *= 1.4; if (id === 'bash' && evo('bash')) k *= 1.5; if (id === 'pierce' && evo('pierce')) k *= 1.5; if ((id === 'emberstrike' || id === 'kindle') && evo(id)) k *= 1.4; return k; }
const abName = id => id && EVOLVE[id] && evo(id) ? EVOLVE[id].st[evo(id) - 1].name : TALENTS[id] ? TALENTS[id].name : '';
const tIcon = id => ICON[id] || (TALENTS[id] && ICON[TALENTS[id].icon]) || ICON.star;
const stunT = (m, s) => m.def.boss ? Math.min(s, 1.2) : s + FX().stun;
// Dec 24: the lantern paladin fights up close without a shield, and in the solo arena it lost to two creatures more often than the
// other paths, so a paladin carries a tenth more health
const maxHp = () => Math.round((90 + 22 * (S.lvl - 1)) * (has('stout') ? 1.15 : 1) * (S.tal && S.tal.length && mainTree() === 'ember' ? 1.1 : 1) * Math.max(0.5, 1 + FX().hp)) + (S.eq.a ? S.eq.a.h || 0 : 0);
function wname(n, tree) { const T = TREES[tree || mainTree()]; if (T.rename[n]) return T.rename[n]; if (T.wnames) for (let i = 0; i < 3; i++) { const j = LOOT_NAMES.w[i].indexOf(n); if (j >= 0) return T.wnames[i][j]; } return n; }
const myType = () => WTYPE[mainTree()];
const dname = it => it.k === 'w' && !it.t ? convertName(it.n, myType()) : it.n;
// a weapon with no kind yet (a quest reward, a shop's stock) is made as the kind you fight with
const forClass = it => it && it.k === 'w' && !it.t ? Object.assign({}, it, { n: convertName(it.n, myType()), t: myType() }) : it;
const usable = it => !it || it.k !== 'w' || !it.t || it.t === myType();
const classFor = t => TREES[TYPE_TREE[t]].path;
const wicon = it => it && it.k === 'w' ? weaponIcon(weaponArt(forClass(it), myType())) : '';
const wDmg = () => S.eq.w ? S.eq.w.d || 0 : 0;
const lowHp = () => player.hp < maxHp() * 0.5;
const baseDmg = () => (6 + 3 * S.lvl + wDmg()) * (has('keen') ? 1.1 : 1) * (1 + FX().dmg + BF('dmg') + (lowHp() ? FX().lowdmg : 0));
const crit = () => 5 + (has('focus') ? 10 : 0) + FX().crit + BF('crit') + (S.eq.c ? S.eq.c.cr || 0 : 0);
const reach = () => C().range + (C().shot ? (has('longdraw') ? 3 : 0) + FX().range : 0);
const swingTime = () => C().swing / (has('quick') ? 1.15 : 1) / (1 + FX().haste + BF('haste'));
const regenIC = () => S.eq.c ? S.eq.c.rg || 0 : 0;
function itemStat(it) { if (!it) return ''; if (it.k === 'w') return '+' + it.d + ' damage'; if (it.k === 'a') return '+' + it.h + ' health'; if (it.k === 'c') return '+' + it.cr + '% critical hits' + (it.rg ? ', +' + it.rg + ' health a second in a fight' : ''); return 'Sells for ' + it.v + ' gold'; }
function itemScore(it) { if (!it) return 0; return it.k === 'w' ? it.d : it.k === 'a' ? it.h : it.k === 'c' ? it.cr * 3 + (it.rg || 0) * 2 : 0; }
const better = it => it && it.k !== 'j' && usable(it) && itemScore(it) > itemScore(S.eq[it.k]);
function itemValue(it) { if (it.k === 'j') return it.v || 1; return Math.max(1, Math.round((2 + it.l * 2.5) * RM[it.r] * RM[it.r])); }
function genItem(lvl, minR = 1) {
  const k = ['w', 'a', 'c'][ri(0, 2)], x = Math.random();
  let r = x < 0.05 ? 3 : x < 0.32 ? 2 : 1; r = Math.max(r, minR);
  const l = clamp(lvl + ri(-1, 1), 1, MAX_LVL), names = LOOT_NAMES[k][Math.min(2, r - 1)];
  const it = { n: names[ri(0, names.length - 1)], k, r, l };
  if (k === 'w') { it.t = myType(); it.n = LOOTW[it.t][Math.min(2, r - 1)][names.indexOf(it.n)] || it.n; }
  if (k === 'w') it.d = Math.round((2 + l * 1.3) * RM[r]);
  if (k === 'a') it.h = Math.round((6 + l * 6) * RM[r]);
  if (k === 'c') { it.cr = Math.max(1, Math.round((1 + l * 0.4) * RM[r])); if (r >= 2) it.rg = Math.max(1, Math.round(l * 0.5 * (r - 1))); }
  return it;
}

// ---------------- audio ----------------
let AC = null, master = null;
function audioInit() { if (AC) { if (AC.state === 'suspended') AC.resume(); return; } try { AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = S && S.opt.mute ? 0 : 0.5; master.connect(AC.destination); setMuted(S && S.opt.mute); snapBiome(biomeAt(player.x, player.z)); startSound(AC, master); startSamples(AC, master, SOUND_FILE); } catch (e) { AC = null; } }
// which biome's music and background sounds play where (worked out at design size)
function biomeAt(x, z) { if (x > CAVE_X0) return 'cave'; { const t = tubeOf(x, z); if (t && t.s > t.tb.Ls * 0.35) return 'cave'; } const [a, b] = UP(x, z), dd = (p, r) => Math.hypot(a - p.x, b - p.z) < r; if (b > 206) return 'desert'; if (b < -211) return 'swamp'; if (b < -86) return 'snow'; if (dd(PD.forest, 40)) return 'forest'; if (dd(PD.fen, 46) || dd(PD.mire, 28) || dd(PD.lake, 26)) return 'fen'; if (dd(PD.quarry, 42) || dd(PD.banditcamp, 24)) return 'quarry'; if (dd(PD.downs, 66)) return 'downs'; return 'vale'; }
let biomeT = 0, curBiome = 'vale', thunderSoon = false;
function tone(f, d, type = 'sine', v = 0.3, f2, t0 = 0) {
  if (!AC || !master || (S && S.opt.mute)) return; const t = AC.currentTime + t0, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.05);
}
let noiseBuf = null;
function noise(d, f1, f2, v = 0.3, t0 = 0, q = 1.2) {
  if (!AC || !master || (S && S.opt.mute)) return; if (!noiseBuf) { noiseBuf = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const a = noiseBuf.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; }
  const t = AC.currentTime + t0, s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = noiseBuf; f.type = 'bandpass'; f.Q.value = q;
  f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + d + 0.05);
}
const SFX = {
  swing: () => noise(0.16, 2200, 500, 0.25),
  hit: () => { tone(150, 0.12, 'sine', 0.35, 60); noise(0.08, 900, 300, 0.2); },
  crit: () => { tone(160, 0.15, 'sine', 0.4, 50); tone(1200, 0.18, 'triangle', 0.12, 1800); noise(0.1, 1500, 400, 0.25); },
  hurt: () => tone(220, 0.14, 'square', 0.08, 120),
  level: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 'triangle', 0.22, null, i * 0.11)),
  quest: () => { tone(660, 0.25, 'sine', 0.2); tone(990, 0.35, 'sine', 0.18, null, 0.12); },
  done: () => [784, 988, 1175].forEach((f, i) => tone(f, 0.5, 'sine', 0.18, null, i * 0.08)),
  coin: () => { tone(1320, 0.08, 'square', 0.05); tone(1760, 0.12, 'square', 0.05, null, 0.06); },
  potion: () => { for (let i = 0; i < 4; i++) tone(300 + i * 80, 0.1, 'sine', 0.15, 500 + i * 80, i * 0.07); },
  flash: () => { noise(0.5, 400, 4000, 0.25); tone(300, 0.5, 'sawtooth', 0.06, 1200); },
  slam: () => { noise(0.6, 300, 60, 0.6, 0, 0.8); tone(70, 0.5, 'sine', 0.5, 30); },
  pick: () => { tone(880, 0.12, 'triangle', 0.18); tone(1320, 0.2, 'triangle', 0.15, null, 0.08); },
  die: () => [440, 349, 262].forEach((f, i) => tone(f, 0.4, 'triangle', 0.18, null, i * 0.18)),
  ui: () => tone(900, 0.04, 'square', 0.04),
  dash: () => noise(0.25, 600, 3000, 0.25),
  jump: () => { noise(0.12, 500, 1400, 0.12); tone(260, 0.12, 'sine', 0.08, 420); },
  land: () => noise(0.1, 700, 200, 0.14),
  mend: () => [523, 784].forEach((f, i) => tone(f, 0.4, 'sine', 0.15, f * 1.5, i * 0.1)),
  bolt: () => { tone(520, 0.18, 'triangle', 0.08, 220); noise(0.14, 1800, 600, 0.08); },
  bow: () => { tone(180, 0.09, 'triangle', 0.18, 90); noise(0.12, 3000, 1200, 0.12); },
  curse: () => { tone(200, 0.4, 'sawtooth', 0.05, 90); tone(310, 0.4, 'sine', 0.08, 140, 0.05); },
  wail: () => { tone(420, 0.7, 'sawtooth', 0.06, 160); tone(640, 0.6, 'sine', 0.08, 240, 0.05); noise(0.6, 600, 200, 0.15); },
  raise: () => { noise(0.4, 200, 900, 0.25, 0, 0.8); tone(110, 0.5, 'triangle', 0.18, 220); },
  vine: () => { noise(0.35, 300, 1200, 0.22); tone(240, 0.3, 'triangle', 0.1, 480); },
};
// Dec 30: the recorded-like sounds of the Unreal version come first; the ones above fill in until they are there
const SOUND_FILE = typeof __SOUND_FILE__ === 'string' ? __SOUND_FILE__ : 'lanternreach-sounds.js';
const TAKES = { swing: ['Swing', 0.8], hit: ['Hit', 0.62], crit: ['Crit', 0.62], hurt: ['Hurt', 0.62], level: ['Level', 0.5], quest: ['Quest', 0.5], done: ['Done', 0.5], coin: ['Coin', 0.35], potion: ['Potion', 0.5], flash: ['Flash', 0.55], slam: ['Slam', 0.8], pick: ['Pick', 0.5], die: ['Die', 0.55], ui: ['Ui', 0.35], dash: ['Dash', 0.55], jump: ['Jump', 0.8], land: ['Land', 0.8], mend: ['Mend', 0.5], bolt: ['Bolt', 0.5], bow: ['Bow', 0.7], curse: ['Curse', 0.5], wail: ['Wail', 0.5], raise: ['Raise', 0.5], vine: ['Vine', 0.5] };
const quiet = () => !AC || !master || (S && S.opt.mute);
// where a sound comes from: how loud (0 to 1) and how far to the left or right of the view
const farVol = (e, reach) => { const d = Math.hypot(e.x - player.x, e.z - player.z); return d >= reach ? 0 : d < 4 ? 1 : (1 - (d - 4) / (reach - 4)) ** 1.5; }, panOf = e => clamp(((e.x - player.x) * Math.cos(camYaw) - (e.z - player.z) * Math.sin(camYaw)) / 14, -0.7, 0.7);
function sfx(n, at, other) {
  try { if (quiet()) return; const T = TAKES[n]; if (n === 'slam' || n === 'level') duckMusic(0.35, n === 'slam' ? 0.9 : 1.6); else if (n === 'crit') duckMusic(0.65, 0.35);
    const v = at ? farVol(at, 40) : 1; if (v <= 0) return; if (T && sample(other || T[0], T[1] * v, 1, at ? panOf(at) : 0)) return; SFX[n] && SFX[n](); } catch (e) { }
}
// a creature calls out
function call(m, what, louder) { try { if (quiet() || paused) return; const v = farVol(m, m.def.boss ? 70 : 35); if (v > 0.01) voice(m, what === 'Die' && m.kind.startsWith('dusk_') ? 'Hurt' : what, now, v, panOf(m), louder); /* the Duskward only give up */ } catch (e) { } }
let voiceT = 0;
function readyVoices(dt) { voiceT -= dt; if (voiceT > 0 || !AC) return; voiceT = 1; const near = []; for (const m of mobs) { if (m.far || m.dead) continue; const d = d2(m, player); if (d < 45) near.push([d, throat(m.kind)]); } near.sort((a, b) => a[0] - b[0]); for (const g of [...new Set(near.map(e => e[1]))].slice(0, 5)) needVoice(g); }
// what is underfoot
function ground(x, z, mine) {
  const c = caveAt(x, z); if (c) return { sand: 'Sand', mud: 'Mud', bog: 'Mud', earth: 'Dirt', bone: 'Dirt', amber: 'Dirt' }[c.pal || 'earth'] || 'Stone';
  if (CITY.y(x, z) !== null || (mine ? SUN.y(x, z) : SUN.y(x, z, {})) !== null) return 'Stone'; if (hAt(x, z) < 0.02) return 'Water';
  const b = biomeAt(x, z); if (b === 'cave') return 'Dirt'; if (b === 'snow') return 'Snow'; if (b === 'desert') return 'Sand'; if (b === 'quarry') return 'Gravel'; if (pathDist(x, z) < 2.2) return 'Dirt'; return b === 'swamp' || b === 'fen' ? 'Mud' : 'Grass';
}
// a step is heard when a foot comes down: a = its animation, kind 0 two or four legs, 1 one that hops, big = its size
function steps(e, a, kind, big, mine) {
  const ph = Math.floor((a.ph || 0) / Math.PI + (kind ? 0 : 0.5)); if (ph === a.stepN) return; a.stepN = ph; if ((a.sm || 0) < 0.9 || a.dead || quiet()) return; const v = mine ? 1 : farVol(e, 17); if (v <= 0) return;
  const h = clamp(big, 0.7, 3); sample('Step' + ground(e.x, e.z, mine), (mine ? 0.48 : 0.36) * v * (0.55 + 0.45 * clamp((a.sm - 0.8) / 5, 0, 1)) * clamp(Math.sqrt(h), 0.8, 1.6), h ** -0.33, mine ? 0 : panOf(e));
}

// a raised skeleton weighs next to nothing: every other step, a faint tick
function boneSteps(e, a) { const ph = Math.floor((a.ph || 0) / 6.283); if (ph === a.stepN) return; a.stepN = ph; if ((a.sm || 0) < 0.9 || a.dead || quiet()) return; const v = farVol(e, 9); if (v > 0) boneTick(0.02 * v, panOf(e)); }

// ---------------- floating text & effects ----------------
const fct = $('fct'), floats = [];
const v3 = new THREE.Vector3();
function floatText(txt, x, y, z, cls) {
  if (floats.length > 40) { const o = floats.shift(); o.el.remove(); }
  const el = document.createElement('div'); el.className = 'ft ' + (cls || ''); el.textContent = txt; fct.appendChild(el);
  floats.push({ el, x: x + rnd(-0.3, 0.3), y, z: z + rnd(-0.3, 0.3), t: 0, life: cls === 'xp' || cls === 'gold' ? 1.4 : 1.0 });
}
// Dec 30: every spark lives in one mesh and is moved by the graphics card; slashes, rings, domes and shots are in effects.js too
const parts = [], fx = []; // nothing is put in these any more
const FXS = makeEffects({ scene, time: treeTime, hAt, TEX }), { dust } = FXS;
// what your own spells draw is also told to the other players, who draw the same (see 'fx' under playing together)
let casting = 0; const drawn = [], short = v => typeof v === 'number' ? Math.round(v * 100) / 100 : v, tell = (k, a) => { if (casting && drawn.length < 60 && mpOn()) drawn.push([k, ...a.map(short)]); };
const spell = fn => { casting++; try { return fn(); } finally { casting--; } }, later = (fn, ms) => setTimeout(() => spell(fn), ms);
const burst = (...a) => { tell('b', a); return FXS.burst(...a); }, arcFx = (...a) => { tell('a', a); return FXS.arcFx(...a); }, sphereFx = (...a) => { tell('o', a); return FXS.sphereFx(...a); }, ringFx = (...a) => { tell('r', a); return FXS.ringFx(...a); };
let shake = 0;

// ---------------- UI helpers ----------------
function toast(html, cls = '', ms = 3200) {
  const box = $('toasts'); while (box.children.length > 3) box.firstChild.remove();
  const el = document.createElement('div'); el.className = 'toast ' + cls; el.innerHTML = html; box.appendChild(el);
  setTimeout(() => { el.style.transition = 'opacity .4s'; el.style.opacity = 0; setTimeout(() => el.remove(), 420); }, ms);
}
let bigT = 0;
function bigText(a, b, ms = 2400) { $('biga').textContent = a; $('bigb').textContent = b || ''; $('big').classList.add('on'); bigT = ms / 1000; }
const iname = it => `${wicon(it)}<span class="c${it.r}">${esc(dname(it))}</span>`;
let panelOpen = null;
function openSheet(id) { closeSheets(); $(id).hidden = false; panelOpen = id; sfx('ui'); }
function closeSheets() { for (const id of ['dlg', 'bag', 'log', 'map', 'menu', 'how', 'tal', 'mp']) $(id).hidden = true; panelOpen = null; shopMode = false; resetArm = false; talResetArm = false; $('bReset').textContent = 'Start over'; }
document.querySelectorAll('.sheet').forEach(sh => {
  sh.addEventListener('pointerdown', e => { if (e.target === sh && sh.id !== 'death') closeSheets(); });
  sh.querySelectorAll('[data-close]').forEach(b => b.onclick = () => closeSheets());
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && panelOpen) { closeSheets(); e.preventDefault(); } });

// ---------------- quests ----------------
const qs = id => S.q[id] && S.q[id].s;
// Dec 30: an errand a story has taken over is not offered any more; it still counts as done where it is asked for, and so does the story's quest. The story waits until such an errand, once begun, is handed in
const qDone = id => qs(id) === 2 || !!(QBY[id] && QBY[id].gone && qs(QBY[id].gone) === 2);
const qAvail = q => !S.q[q.id] && !q.gone && !(q.old && q.old.some(i => qs(i) === 1)) && q.req.every(qDone);
const qCount = () => QUESTS.filter(q => !q.gone || S.q[q.id]).length;
const qComplete = q => qs(q.id) === 1 && q.obj.every((o, i) => S.q[q.id].c[i] >= o.n);
// A kill or loot objective whose creatures live away from the quest's own area gets its own map circle, pointing at where they spawn.
for (const q of QUESTS) for (const o of q.obj) {
  if ((o.t !== 'kill' && o.t !== 'loot') || o.area) continue;
  const sp = SPAWNS.filter(s => s.m === o.m); if (!sp.length) continue;
  if (sp.some(s => Math.hypot(s.x - q.area.x, s.z - q.area.z) + s.r <= q.area.r + 4)) continue;
  const n = sp.sort((a, b) => Math.hypot(a.x - q.area.x, a.z - q.area.z) - Math.hypot(b.x - q.area.x, b.z - q.area.z))[0];
  o.area = { x: n.x, z: n.z, r: Math.max(8, n.r) };
}
// Dec 30: "speak with someone on the way". They will talk once what comes before it in the list is done (talks among themselves in any order)
for (const q of QUESTS) for (const o of q.obj) if (o.t === 'talk') { const n = npcs.find(n => n.id === o.who); o.area = { get x() { return n.x; }, get z() { return n.z; }, r: 8 }; }
const talkOpen = (q, i) => { const e = S.q[q.id]; return qs(q.id) === 1 && q.obj[i].t === 'talk' && !e.c[i] && q.obj.every((o, j) => j >= i || o.t === 'talk' || e.c[j] >= o.n); };
const tellsOf = id => { const out = []; for (const q of QUESTS) if (qs(q.id) === 1) q.obj.forEach((o, i) => { if (o.who === id && talkOpen(q, i)) out.push([q, i]); }); return out; };
// the map circles still to visit for an active quest: one per unfinished objective
function objAreas(q) { const st = S.q[q.id], out = []; q.obj.forEach((o, i) => { if (st && (st.c[i] >= o.n || (o.t === 'talk' && !talkOpen(q, i)))) return; const a = o.area || q.area; if (!out.includes(a)) out.push(a); }); return out.length ? out : [q.area]; }
const nearArea = q => objAreas(q).reduce((b, a) => Math.hypot(a.x - player.x, a.z - player.z) < Math.hypot(b.x - player.x, b.z - player.z) ? a : b);
const turnIn = q => q.to || q.giver;
function refreshMarkers() {
  for (const n of npcs) {
    const ready = QUESTS.some(q => turnIn(q) === n.id && qComplete(q)) || tellsOf(n.id).length > 0, offer = QUESTS.some(q => q.giver === n.id && qAvail(q));
    n.mk.visible = ready || offer; n.mk.material.map = ready ? TEX.ready : TEX.offer; n.mk.material.needsUpdate = true; n.state = ready ? 'ready' : offer ? 'offer' : '';
  }
  const lq = qs('lanterns') === 1;
  for (const l of W.lanterns) l.g.visible = lq && !S.lant.includes(l.i);
  W.beaconFire.visible = !!S.beacon;
  refreshNodes();
  renderTracker();
}
function progress(type, key, amt = 1) {
  let changed = false;
  for (const q of QUESTS) {
    if (qs(q.id) !== 1) continue;
    q.obj.forEach((o, i) => {
      const hit = (type === 'kill' && o.t === 'kill' && o.m === key) || (type === 'collect' && o.t === 'collect' && o.what === key) || (type === 'use' && o.t === 'use' && o.what === key) || (type === 'loot' && o.t === 'loot' && o.item === key) || (type === 'talk' && o.t === 'talk' && key === q.id + ':' + i);
      if (!hit || S.q[q.id].c[i] >= o.n) return;
      const was = qComplete(q);
      S.q[q.id].c[i] = Math.min(o.n, S.q[q.id].c[i] + amt); changed = true;
      toast(`${esc(o.label)}: ${S.q[q.id].c[i]}/${o.n}`, 'q', 2200);
      if (!was && qComplete(q)) { sfx('quest'); toast(`<b>${esc(q.name)}</b> is complete. Return to ${esc(NBY[turnIn(q)].name)}.`, 'g', 4200); }
    });
  }
  if (changed) { refreshMarkers(); saveSoon(); }
}
function lootChances(m) {
  for (const q of QUESTS) {
    if (qs(q.id) !== 1) continue;
    q.obj.forEach((o, i) => { if (o.t === 'loot' && o.m === m.kind && S.q[q.id].c[i] < o.n && Math.random() < o.ch) progress('loot', o.item); });
  }
}

// ---------------- quest spots: herbs to pick, posts to light, crates to search ----------------
// Each spot is placed once, the same way every time, and only shows while its quest needs it.
const qnodes = [];
{
  const hash = str => { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
  const taken = NPCS.filter(n => !n.late).map(n => ({ x: n.x, z: n.z }));
  for (const q of QUESTS) if (q.nodes) q.nodes.forEach((nd, ni) => {
    const base = q.tale ? qnodes.filter(n => n.q === q).length : 0; // Dec 30: two kinds of things in one quest must not share numbers, or using one hides the other
    const twin = q.old ? qnodes.filter(n => n.nd === nd) : []; if (twin.length) { twin.forEach((t, i) => qnodes.push({ q, nd, i: i + base, x: t.x, z: t.z, g: null, t: 0, on: false, done: false })); return; } // the same spots as the errand it took over
    const r = rng(hash(q.id + ':' + ni)), pts = [];
    const wet = nd.kind === 'flower' && nd.x < -100 * K;
    // Dec 20: three times the spots to pick from in the south
    const cnt = nd.r !== 0 && nd.x < CAVE_X0 && UP(nd.x, nd.z)[1] > Z0 ? nd.n * 3 : nd.n;
    if (nd.city) for (const [a, d] of nd.at) pts.push(spotIn(nd, [a, d])); // a place in Frostwatch or Sunspan
    else if (nd.r === 0) for (let i = 0; i < nd.n; i++) { const a = i / nd.n * 6.283 + 0.35; pts.push([nd.x + Math.cos(a) * 6.6, nd.z + Math.sin(a) * 6.6]); }
    else for (let t = 0; t < 600 * (cnt / nd.n); t++) { if (pts.length >= cnt) break;
      const a = r() * 6.283, rr = Math.sqrt(r()) * nd.r, x = nd.x + Math.cos(a) * rr, z = nd.z + Math.sin(a) * rr, h = hAt(x, z);
      if ((wet ? h < -0.7 : h < 0.12) || CITY.near(x, z, 8) || SUN.near(x, z, 8) || deep(x, z) || !inBounds(x, z, 176)) continue;
      const [cx, cz] = collide(x, z, 1.0); if (Math.hypot(cx - x, cz - z) > 0.01) continue;
      const gap = t < 300 * (cnt / nd.n) ? 4.5 : 2.5;
      if (pts.some(([px, pz]) => Math.hypot(px - x, pz - z) < gap) || taken.some(o => Math.hypot(o.x - x, o.z - z) < 3) || NPCS.some(o => (q.tale || !o.late) && Math.hypot(o.x - x, o.z - z) < 6.6)) continue; // late: somebody who came with a story; the older quests' things stay where they were
      pts.push([x, z]);
    }
    if (q.tale && !nd.city && nd.r && pts.length < nd.n) for (let t = 0; t < 3000 && pts.length < nd.n + 2; t++) { // a crowded place (Pike's camp): stand closer to other quests' things rather than come up short
      const a = r() * 6.283, rr = Math.sqrt(r()) * nd.r, x = nd.x + Math.cos(a) * rr, z = nd.z + Math.sin(a) * rr; if (hAt(x, z) < 0.12 || deep(x, z)) continue; const [cx, cz] = collide(x, z, 0.8); if (Math.hypot(cx - x, cz - z) > 0.01) continue;
      if (pts.some(([px, pz]) => Math.hypot(px - x, pz - z) < 2.5) || taken.some(o => Math.hypot(o.x - x, o.z - z) < 1.2) || NPCS.some(o => Math.hypot(o.x - x, o.z - z) < 3)) continue; pts.push([x, z]); }
    pts.forEach(([x, z], i) => { taken.push({ x, z }); qnodes.push({ q, nd, i: i + base, x, z, g: null, t: 0, on: false, done: false }); });
  });
}
furnishCaves(colliders, [...mobs.map(m => { const h = m.home0 || [m.sx, m.sz]; return { x: h[0], z: h[1], r: m.def.boss ? 4 : 1.6 }; }), ...qnodes.map(n => ({ x: n.x, z: n.z, r: 1.6 })), ...npcs.map(n => ({ x: n.x, z: n.z, r: 2.5 }))]); newGrid(); // what each room of a dungeon is for
const NODE_LOOK = {
  herb: [0x5aa04a, 0xc8fff0], goldherb: [0x8a9a3a, 0xffe07a], flower: [0x4a8a4a, 0xc8a0ff], iceflower: [0x9ad8f0, 0xe0fbff], mushroom: [0xb04a3a, 0xffc0a0],
  wool: [0xf4f0e6, 0xffffff], wood: [0x6a4a2a, 0xffe0a0], crate: [0x8a6a3a, 0xffe7a0], keg: [0x6a4a2a, 0xff9a5a], relic: [0x9a7a3a, 0xfff0a0], lamp: [0x5a5a5a, 0xffd36a],
  ore: [0x6a8a7a, 0x7affc0], mound: [0x6a5034, 0xd8c090], eggsac: [0xe8e4d4, 0xf0ffd0], post: [0x6b4a2b, 0xffd36a], rune: [0x8e8c84, 0x7ae8ff], stones: [0x9a968a, 0xffe9b0],
  trap: [0x6a6a70, 0xd0e0ff], banner: [0x6b4a2b, 0xd03a2a], brazier: [0x4a4a4e, 0xff9a3a], cheese: [0xf2c84b, 0xfff0a0], totem: [0x6a4a2a, 0xffe0a0], paper: [0xefe4c4, 0xfff0c0], tools: [0x8a5a34, 0xffe0a0], chalk: [0xf2efe6, 0xfff6e0], boots: [0x6b4428, 0xffe0a0], feather: [0xf6f4ee, 0xffffff], crumbs: [0xf2c84b, 0xfff0a0], gloves: [0x7a5232, 0xffe0a0], loops: [0xf4fbff, 0xbfe6ff], look: [0xffffff, 0xffe0a0], skin: [0x8a5a34, 0xbfe6ff], snowshoe: [0x8a5a30, 0xffe0a0], coat: [0x5a6a58, 0xffe0a0], bootpost: [0x6b4a2b, 0xffe0a0], can: [0xb8713c, 0xffd080], bluefeather: [0x3f66c8, 0xa8c8ff], bluecloth: [0x6b4a2b, 0x4a8ae8], pane: [0x5a3a22, 0xff5a40], coldlamp: [0x6b4a2b, 0x9fc4e8],
};
const SHOW_DONE = { bootpost: 1, bluecloth: 1, pane: 1, loops: 1, coldlamp: 1, post: 1, rune: 1, stones: 1, trap: 1, brazier: 1 };

function nodeModel(n) {
  const k = n.nd.kind, [c, gc] = NODE_LOOK[k] || [0x888888, 0xffffff], g = new THREE.Group(), m = M(c), add = (geo, mat, x, y, z, sx = 1, sy = sx, sz = sx) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; g.add(o); return o; };
  const lit = new THREE.Group(); lit.visible = false;
  if (k === 'herb' || k === 'goldherb' || k === 'flower' || k === 'iceflower') {
    for (let i = 0; i < 5; i++) { const a = i * 1.257; add(new THREE.ConeGeometry(0.09, 0.6, 5), m, Math.cos(a) * 0.14, 0.3, Math.sin(a) * 0.14).rotation.set(Math.sin(a) * 0.4, 0, Math.cos(a) * 0.4); }
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.4; add(new THREE.SphereGeometry(k === 'iceflower' ? 0.12 : 0.09, 7, 5), MB(gc), Math.cos(a) * 0.16, 0.62 + i * 0.04, Math.sin(a) * 0.16); }
  } else if (k === 'mushroom') { add(new THREE.CylinderGeometry(0.07, 0.1, 0.4, 6), M(0xe8dcc0), 0, 0.2, 0); add(new THREE.SphereGeometry(0.28, 9, 6, 0, 6.283, 0, 1.6), m, 0, 0.38, 0, 1, 0.7, 1); add(new THREE.SphereGeometry(0.05, 5, 4), MB(0xffffff), 0.1, 0.55, 0.08); }
  else if (k === 'wool') { add(new THREE.IcosahedronGeometry(0.4, 0), M(0x3f6a2f), 0, 0.35, 0, 1, 0.8, 1); for (let i = 0; i < 3; i++) add(new THREE.IcosahedronGeometry(0.16, 1), m, Math.cos(i * 2) * 0.3, 0.55, Math.sin(i * 2) * 0.3); }
  else if (k === 'wood') { for (let i = 0; i < 3; i++) add(new THREE.CylinderGeometry(0.1, 0.1, 0.9, 6), m, (i - 1) * 0.22, 0.12 + (i === 1 ? 0.18 : 0), 0).rotation.x = Math.PI / 2; }
  else if (k === 'crate') { add(new THREE.BoxGeometry(0.7, 0.55, 0.55), m, 0, 0.28, 0); add(new THREE.BoxGeometry(0.74, 0.08, 0.59), M(0x5a4224), 0, 0.5, 0); }
  else if (k === 'keg') { add(new THREE.CylinderGeometry(0.28, 0.32, 0.7, 10), m, 0, 0.35, 0); add(new THREE.TorusGeometry(0.31, 0.03, 4, 12), M(0x3a3a3a), 0, 0.2, 0).rotation.x = Math.PI / 2; add(new THREE.TorusGeometry(0.29, 0.03, 4, 12), M(0x3a3a3a), 0, 0.55, 0).rotation.x = Math.PI / 2; }
  else if (k === 'relic') { add(new THREE.BoxGeometry(0.5, 0.32, 0.36), m, 0, 0.12, 0); add(new THREE.SphereGeometry(0.1, 6, 5), MB(gc), 0.12, 0.32, 0); g.rotation.z = 0.25; }
  else if (k === 'lamp') { add(new THREE.CylinderGeometry(0.12, 0.15, 0.32, 8), m, 0, 0.16, 0); add(new THREE.SphereGeometry(0.11, 8, 6), MB(gc), 0, 0.2, 0); }
  else if (k === 'ore') { add(new THREE.DodecahedronGeometry(0.5, 0), M(0x6e6a64), 0, 0.3, 0, 1, 0.7, 1); for (let i = 0; i < 4; i++) add(new THREE.OctahedronGeometry(0.12, 0), MB(gc), Math.cos(i * 1.6) * 0.32, 0.4 + (i % 2) * 0.15, Math.sin(i * 1.6) * 0.32); }
  else if (k === 'mound') { add(new THREE.SphereGeometry(0.75, 10, 6, 0, 6.283, 0, 1.5), m, 0, 0, 0, 1, 0.55, 1); add(new THREE.CircleGeometry(0.28, 10), MB(0x1a120a), 0, 0.42, 0.18).rotation.x = -1.1; }
  else if (k === 'eggsac') { for (let i = 0; i < 3; i++) add(new THREE.SphereGeometry(0.32 - i * 0.05, 9, 7), m, Math.cos(i * 2.1) * 0.25, 0.32 + i * 0.12, Math.sin(i * 2.1) * 0.25, 1, 1.25, 1); add(new THREE.CylinderGeometry(0.01, 0.01, 1.4, 3), MB(0xffffff), 0, 1.1, 0); }
  else if (k === 'post') { add(new THREE.CylinderGeometry(0.08, 0.1, 2.0, 6), m, 0, 1.0, 0); add(new THREE.BoxGeometry(0.34, 0.34, 0.34), M(0x3a3a3a), 0, 2.1, 0); for (const [w, d] of [[0.25, 0.37], [0.37, 0.25]]) { const f = new THREE.Mesh(new THREE.BoxGeometry(w, 0.25, d), MB(gc)); f.position.y = 2.1; lit.add(f); } }
  else if (k === 'paper') { const s = add(new THREE.BoxGeometry(0.34, 0.02, 0.24), m, 0, 0.13, 0); s.rotation.set(0.12, 0.3, 0.08); const s2 = add(new THREE.BoxGeometry(0.34, 0.015, 0.24), M(0xd8c898), 0.05, 0.1, 0.03); s2.rotation.set(0.1, -0.2, 0.05); add(new THREE.DodecahedronGeometry(0.16, 0), M(0x8a867c), 0, 0.03, 0, 1.3, 0.55, 1); add(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 8), M(0xa03028), 0.08, 0.155, 0.04); }
  else if (k === 'loops') { for (const [r, x, z] of [[1.5, 0, 0], [1.1, 0.7, 0.3], [0.7, -0.5, 0.6]]) add(new THREE.TorusGeometry(r, 0.03, 4, 40, 5.4), m, x, 0.07, z).rotation.set(Math.PI / 2, 0, r * 3); }
  else if (k === 'feather' || k === 'bluefeather') { for (const [x, z, r, s] of [[-0.12, 0, 0.4, 1], [0.16, 0.1, 2.3, 0.8], [0.02, -0.18, 4.1, 0.65]]) { const b = new THREE.Group(), v = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 6), m), q = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.62, 5), M(0xd8c8a0)); v.scale.set(0.75, 0.1, 2.5); v.castShadow = true; q.rotation.x = 1.571; q.position.z = -0.08; b.add(v, q); b.position.set(x, 0.09, z); b.rotation.set(-0.22, r, 0.15); b.scale.setScalar(s); g.add(b); } }
  else if (k === 'crumbs') { for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.05 + i * 0.033; add(new THREE.DodecahedronGeometry(0.035 + (i * 7 % 4) * 0.014, 0), i % 3 ? m : M(0xd89a3a), Math.cos(a) * r, 0.04, Math.sin(a) * r).rotation.set(i, i * 2, 0); } add(new THREE.CylinderGeometry(0.16, 0.16, 0.09, 12, 1, false, 0, 0.8), m, -0.05, 0.05, -0.1); }
  else if (k === 'gloves') { for (const [x, r, w] of [[-0.13, 0.35, 1], [0.15, -0.5, -1]]) { const b = new THREE.Group(), p = (geo, mat, px, py, pz, ry = 0) => { const q = new THREE.Mesh(geo, mat); q.position.set(px, py, pz); q.rotation.y = ry; q.castShadow = true; b.add(q); return q; }; p(new THREE.SphereGeometry(0.1, 9, 6), m, 0, 0.05, 0).scale.set(1, 0.42, 1.15); for (let i = 0; i < 4; i++) p(new THREE.CapsuleGeometry(0.022, 0.1, 3, 6), m, (i - 1.5) * 0.046, 0.045, 0.15 - Math.abs(i - 1.4) * 0.015).rotation.x = 1.571; p(new THREE.CapsuleGeometry(0.024, 0.07, 3, 6), m, 0.11 * w, 0.045, 0.03).rotation.set(1.571, 0, -0.7 * w); p(new THREE.CylinderGeometry(0.095, 0.085, 0.13, 10), M(0xd8ccb4), 0, 0.055, -0.14).rotation.x = 1.571; b.position.set(x, 0.02, 0); b.rotation.y = r; g.add(b); } }
  else if (k === 'skin') { add(new THREE.SphereGeometry(0.2, 14, 10), m, 0, 0.17, 0, 1.05, 0.85, 1.4); add(new THREE.CylinderGeometry(0.045, 0.09, 0.16, 9), m, 0, 0.27, 0.27).rotation.x = 1.0; add(new THREE.CylinderGeometry(0.035, 0.04, 0.07, 8), M(0xe6d2a4), 0, 0.33, 0.36).rotation.x = 1.0; add(new THREE.TorusGeometry(0.26, 0.014, 5, 20), M(0x4a2e1a), 0, 0.2, 0).rotation.set(0, 1.571, 0); }
  else if (k === 'snowshoe') { const f = new THREE.Group(), w = M(0xe0c890); const r = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.022, 6, 26), m); r.scale.set(0.85, 1.9, 1); f.add(r); for (let i = -3; i <= 3; i++) { const e = Math.sqrt(1 - (i / 4) ** 2) * 0.33, b = new THREE.Mesh(new THREE.BoxGeometry(e, 0.01, 0.01), w); b.position.y = i * 0.095; f.add(b); } for (const x of [-0.07, 0, 0.07]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.7, 0.01), w); b.position.x = x; f.add(b); } const t = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.014, 0.3, 6), m); t.position.y = -0.5; f.add(t); f.rotation.set(-1.15, 0, 0.3); f.position.y = 0.26; f.traverse(o => { o.castShadow = true; }); g.add(f); }
  else if (k === 'coat') { add(new THREE.SphereGeometry(0.34, 14, 8), m, 0, 0.05, 0, 1.15, 0.3, 0.9); add(new THREE.SphereGeometry(0.24, 12, 7), M(0x4a5848), 0.1, 0.13, 0.05, 1.2, 0.3, 0.8); for (const s of [-1, 1]) { add(new THREE.CapsuleGeometry(0.075, 0.36, 4, 8), m, s * 0.4, 0.08, 0.1).rotation.set(1.571, 0, s * 0.7); add(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 9), M(0xb08a48), s * 0.53, 0.08, 0.26).rotation.set(1.571, 0, s * 0.7); } for (let i = 0; i < 3; i++) add(new THREE.SphereGeometry(0.022, 7, 5), M(0xd8b060), 0.02, 0.2 - i * 0.012, 0.0 + i * 0.1); }
  else if (k === 'bootpost') { add(new THREE.CylinderGeometry(0.05, 0.07, 1.3, 8), m, 0, 0.65, 0); const b = new THREE.Group(), l = M(0x5a3822), p = (geo, mat, y, z) => { const q = new THREE.Mesh(geo, mat); q.position.set(0, y, z); q.castShadow = true; b.add(q); }; p(new THREE.CylinderGeometry(0.1, 0.088, 0.36, 10), l, 0.24, -0.05); p(new THREE.CylinderGeometry(0.112, 0.112, 0.06, 10), M(0x8a5c38), 0.42, -0.05); p(new THREE.BoxGeometry(0.17, 0.12, 0.35), l, 0.08, 0.04); p(new THREE.BoxGeometry(0.18, 0.035, 0.37), M(0x2a1c12), 0.015, 0.04); b.position.y = 1.26; lit.add(b); }
  else if (k === 'can') { add(new THREE.CylinderGeometry(0.17, 0.2, 0.36, 14), m, 0, 0.18, 0); add(new THREE.CylinderGeometry(0.06, 0.17, 0.12, 14), m, 0, 0.42, 0); add(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 9), M(0x4a3020), 0, 0.51, 0); add(new THREE.CylinderGeometry(0.018, 0.035, 0.34, 7), m, 0, 0.37, 0.25).rotation.x = 0.75; add(new THREE.TorusGeometry(0.13, 0.016, 6, 16, 3.3), m, 0, 0.32, -0.17).rotation.set(0, 1.571, 1.4); }
  else if (k === 'bluecloth') { const c = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.95, 6, 5), new THREE.MeshLambertMaterial({ color: 0x3f7ad8, side: THREE.DoubleSide })), q = c.geometry.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, Math.sin(q.getX(i) * 9) * 0.035); c.geometry.computeVertexNormals(); c.position.set(0, 1.5, 0); c.castShadow = true; lit.add(c); }
  else if (k === 'pane') { for (const x of [-0.42, 0.42]) add(new THREE.BoxGeometry(0.08, 1.7, 0.08), m, x, 0.85, 0); for (const y of [0.62, 1.66]) add(new THREE.BoxGeometry(0.92, 0.08, 0.08), m, 0, y, 0); const c = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.96, 0.03), new THREE.MeshBasicMaterial({ color: 0xe83020, transparent: true, opacity: 0.82 })); c.position.set(0, 1.14, 0); lit.add(c); for (const [w, h] of [[0.03, 0.96], [0.76, 0.03]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.045), M(0x2a2a30)); b.position.set(0, 1.14, 0); lit.add(b); } }
  else if (k === 'boots') { for (const [x, z, r, lie] of [[-0.14, 0, 0.2, 0], [0.2, 0.08, -0.5, 1]]) { const b = new THREE.Group(), p = (geo, mat, px, py, pz) => { const q = new THREE.Mesh(geo, mat); q.position.set(px, py, pz); q.castShadow = true; b.add(q); }; p(new THREE.CylinderGeometry(0.085, 0.075, 0.3, 9), m, 0, 0.22, -0.05); p(new THREE.BoxGeometry(0.14, 0.1, 0.3), m, 0, 0.07, 0.03); p(new THREE.BoxGeometry(0.15, 0.03, 0.32), M(0x2a1c12), 0, 0.015, 0.03); p(new THREE.CylinderGeometry(0.095, 0.095, 0.05, 9), M(0x8a5c38), 0, 0.36, -0.05); b.position.set(x, lie ? 0.09 : 0, z); b.rotation.set(0, r, lie ? 1.5 : 0); g.add(b); } }
  else if (k === 'chalk') { add(new THREE.DodecahedronGeometry(0.5, 0), M(0x8a7a6a), 0, 0.26, 0, 1.1, 0.6, 0.9); for (const [x, y, z, s] of [[0.1, 0.45, 0.12, 0.24], [-0.24, 0.36, 0.16, 0.17], [0.34, 0.26, -0.1, 0.18], [-0.05, 0.42, -0.24, 0.15]]) add(new THREE.DodecahedronGeometry(s, 0), m, x, y, z, 1.2, 0.8, 1).rotation.set(x * 5, s * 9, z * 4); }
  else if (k === 'tools') { add(new THREE.BoxGeometry(0.62, 0.05, 0.4), M(0x5a3a26), 0, 0.05, 0); for (let i = 0; i < 3; i++) { const x = -0.18 + i * 0.18, r = -0.12 + i * 0.13; const a = add(new THREE.CylinderGeometry(0.03, 0.035, 0.18, 6), m, x, 0.11, 0.1); a.rotation.set(Math.PI / 2, 0, r); const b = add(new THREE.BoxGeometry(0.045, 0.2, 0.02), M(0xaab0b8), x, 0.11, -0.08); b.rotation.set(Math.PI / 2, 0, r); } }
  else if (k === 'coldlamp') { add(new THREE.CylinderGeometry(0.08, 0.1, 2.0, 6), m, 0, 1.0, 0); add(new THREE.BoxGeometry(0.34, 0.34, 0.34), M(0x3a3a3a), 0, 2.1, 0); add(new THREE.BoxGeometry(0.26, 0.24, 0.35), M(0x8fb0c8), 0, 2.1, 0); }
  else if (k === 'rune') { add(new THREE.BoxGeometry(0.6, 1.4, 0.35), m, 0, 0.7, 0); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.5), MB(gc)); f.position.set(0, 0.85, 0.18); lit.add(f); const f2 = f.clone(); f2.position.z = -0.18; f2.rotation.y = Math.PI; lit.add(f2); }
  else if (k === 'stones') { add(new THREE.DodecahedronGeometry(0.4, 0), m, 0, 0.25, 0); add(new THREE.DodecahedronGeometry(0.3, 0), m, 0.4, 0.15, 0.2); const a = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), m); a.position.y = 0.72; lit.add(a); const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), m); b.position.y = 1.08; lit.add(b); }
  else if (k === 'trap') { add(new THREE.TorusGeometry(0.32, 0.04, 4, 14), m, 0, 0.05, 0).rotation.x = Math.PI / 2; add(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 4), M(0x6b4a2b), 0.35, 0.25, 0); const f = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 5), M(0xb04a3a)); f.position.set(0, 0.1, 0); lit.add(f); }
  else if (k === 'banner') { add(new THREE.CylinderGeometry(0.05, 0.06, 2.6, 6), m, 0, 1.3, 0); add(new THREE.PlaneGeometry(0.9, 1.1), new THREE.MeshLambertMaterial({ color: gc, side: THREE.DoubleSide }), 0.47, 2.0, 0); }
  else if (k === 'cheese') { for (let i = 0; i < 2; i++) add(new THREE.CylinderGeometry(0.42, 0.42, 0.26, 12), m, i * 0.06, 0.13 + i * 0.26, 0); add(new THREE.SphereGeometry(0.05, 5, 4), M(0xc89a2a), 0.25, 0.42, 0.25); add(new THREE.SphereGeometry(0.06, 5, 4), M(0xc89a2a), -0.2, 0.2, 0.33); }
  else if (k === 'totem') { const parts = [[0.5, 0.35, 0x6a4a2a], [0.42, 0.35, 0x8a8a8a], [0.38, 0.3, 0x9a5a3a], [0.3, 0.3, 0x6a6a72], [0.36, 0.28, 0xa08050]]; let y = 0; parts.forEach(([w, h, c], i) => { add(new THREE.BoxGeometry(w, h, w * 0.9), M(c), (i % 2 ? 0.05 : -0.05), y + h / 2, 0).rotation.y = i * 0.7; y += h; }); add(new THREE.SphereGeometry(0.18, 7, 5), M(0xe8e0c8), 0, y + 0.12, 0, 1, 0.8, 1.3); add(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 4), M(0xe8e0c8), 0.3, y - 0.3, 0).rotation.z = 0.6; }
  else if (k === 'brazier') { add(new THREE.CylinderGeometry(0.06, 0.08, 1.1, 6), m, 0, 0.55, 0); add(new THREE.CylinderGeometry(0.4, 0.24, 0.3, 10), m, 0, 1.2, 0); const f = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.6, 7), MB(gc)); f.position.y = 1.6; lit.add(f); }
  g.add(lit); g.userData.lit = lit;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: TEX.spark, color: gc, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 })); sp.scale.setScalar(1.3); sp.position.y = k === 'coldlamp' ? 2.1 : k === 'post' || k === 'banner' ? 1.1 : 0.6; sp.renderOrder = 6; g.add(sp); g.userData.glow = sp;
  g.position.set(n.x, hAt(n.x, n.z) - 0.03, n.z); g.rotation.y = (n.i * 2.4 + n.x) % 6.283; scene.add(g); return g;
}
const objFor = n => n.q.obj.findIndex(o => o.what === n.nd.what);
let liveNodes = [];
function refreshNodes() {
  liveNodes = [];
  for (const n of qnodes) {
    const st = qs(n.q.id), oi = objFor(n), o = n.q.obj[oi], used = n.nd.once && st >= 1 && (st === 2 || (S.q[n.q.id].k || []).includes(n.i));
    const need = st === 1 && oi >= 0 && S.q[n.q.id].c[oi] < o.n;
    n.done = used; n.on = need && !used && n.t <= 0;
    const show = n.on || (used && SHOW_DONE[n.nd.kind]) || (need && !n.nd.once);
    if (show && !n.g) n.g = nodeModel(n);
    if (n.g) { n.g.visible = !!show && (n.on || used); n.g.userData.lit.visible = used; n.g.userData.glow.visible = n.on; }
    if (show) liveNodes.push(n);
  }
}
function updateNodes(dt) {
  for (const n of liveNodes) {
    if (n.t > 0) { n.t -= dt; if (n.t <= 0) { n.t = 0; refreshNodes(); return; } }
    if (n.g && n.on) { const gl = n.g.userData.glow; gl.material.opacity = 0.55 + Math.sin(now * 3 + n.i) * 0.3; }
  }
}
function useNode(n) {
  if (!n.on || player.dead) return;
  const oi = objFor(n), o = n.q.obj[oi], e = S.q[n.q.id]; if (!e || oi < 0) return;
  if (n.nd.once) { e.k = e.k || []; if (!e.k.includes(n.i)) e.k.push(n.i); } else n.t = 35;
  const gc = (NODE_LOOK[n.nd.kind] || [0, 0xffffff])[1];
  sfx(n.nd.kind === 'post' || n.nd.kind === 'brazier' || n.nd.kind === 'banner' || n.nd.kind === 'eggsac' ? 'flash' : 'pick'); burst(n.x, hAt(n.x, n.z) + 0.8, n.z, gc, 16, 1.5, 2, 0.8, 0.3);
  player.anim.cast = 0.5;
  progress(o.t, o.what); refreshNodes(); saveSoon();
}
let layT = 0; // measuring the page is slow: twice a second, and at once when the quest list or the screen changes
function layoutJump() {
  if ((layT -= 0.08) > 0) return; layT = 0.5;
  const j = $('jump'); if (j.offsetParent === null) return;
  const W = innerWidth, H = innerHeight, jw = 118, jh = 50, R = e => $(e).getBoundingClientRect();
  const a4 = R('a4'), a3 = R('a3'), mw = R('mmw'), qt = R('qt'), sr = W - mw.right;
  let x = W - sr - jw, lo = mw.bottom + 10;
  const qe = $('qt'), qb = qt.top + qe.scrollHeight, over = qe.children.length && qt.right > x;
  if (over) lo = Math.max(lo, qb + 10);
  let hi = a4.top - 10 - jh, y, cap = '';
  if (hi >= mw.bottom + 10) { y = Math.min(Math.max(H / 2 - jh / 2, lo), hi); if (over && qb + 8 > y) cap = Math.max(0, y - 8 - qt.top) + 'px'; }
  else { x = a4.left - 8 - jw; y = Math.min(Math.max(H / 2 - jh / 2, mw.bottom + 10), a3.top - 8 - jh); }
  if (qe.style.maxHeight !== cap) { qe.style.maxHeight = cap; qe.style.overflow = cap ? 'hidden' : ''; }
  const r = x + jw, cur = j._lay || [];
  if (Math.abs((cur[0] || 0) - r) > 2 || Math.abs((cur[1] || 0) - y) > 2) { j._lay = [r, y]; document.documentElement.style.setProperty('--jb', y + jh + 'px'); j.style.right = (W - r) + 'px'; j.style.top = y + 'px'; }
  { const mb = $('mountB'), mr = (W - r + jw + 10) + 'px', mt = y + 'px'; if (mb.style.right !== mr) mb.style.right = mr; if (mb.style.top !== mt) mb.style.top = mt; } // the ride button sits just left of Jump
}
function renderTracker() {
  layT = 0;
  const box = $('qt'); box.textContent = '';
  const act = QUESTS.filter(q => qs(q.id) === 1);
  if (!act.length) {
    // suggest a quest that fits your level, from the nearest villager who has one
    let nxt = null, best = 1e9; for (const q of QUESTS) { if (!qAvail(q)) continue; const n = NBY[q.giver]; if (!n) continue; const sc = Math.hypot(n.x - player.x, n.z - player.z) + Math.max(0, (q.lv || 1) - S.lvl - 2) * 400; if (sc < best) { best = sc; nxt = q; } }
    if (nxt) { const d = document.createElement('div'); d.className = 'q'; d.innerHTML = `<b>New quest</b><span>Talk to ${esc(NBY[nxt.giver].name)}</span>`; box.appendChild(d); }
    else if (qs('homecoming') === 2) { const d = document.createElement('div'); d.className = 'q done'; d.innerHTML = `<b>Every road is safe</b><span>All ${qCount()} quests done</span>`; box.appendChild(d); }
    return;
  }
  act.sort((a, b) => (qComplete(b) - qComplete(a)) || (Math.hypot(nearArea(a).x - player.x, nearArea(a).z - player.z) - Math.hypot(nearArea(b).x - player.x, nearArea(b).z - player.z)));
  for (const q of act.slice(0, 3)) {
    const d = document.createElement('div'); d.className = 'q' + (qComplete(q) ? ' done' : '');
    let h = `<b>${esc(q.name)}</b>`;
    if (qComplete(q)) h += `<span class="ok">${q.to ? 'Talk to' : 'Return to'} ${esc(NBY[turnIn(q)].name)}</span>`;
    else q.obj.forEach((o, i) => { const c = S.q[q.id].c[i]; h += `<span class="${c >= o.n ? 'ok' : ''}">${esc(o.label)}: ${c}/${o.n}</span>`; });
    d.innerHTML = h; box.appendChild(d);
  }
}
function rewardChips(q) {
  const r = q.rw; let h = `<div class="rw"><span class="chip">${r.xp} experience</span><span class="chip gold">${r.gold} gold</span>`;
  if (r.item) h += `<span class="chip">${iname(r.item)}: ${esc(itemStat(r.item))}</span>`;
  return h + '</div>';
}
function talk(n) {
  if (player.dead) return;
  const ready = QUESTS.filter(q => turnIn(q) === n.id && qComplete(q));
  const avail = QUESTS.filter(q => q.giver === n.id && qAvail(q));
  const prog = QUESTS.filter(q => q.giver === n.id && qs(q.id) === 1 && !qComplete(q));
  const tells = tellsOf(n.id); if (tells.length === 1 && !ready.length && !avail.length && !prog.length && !n.d.vendor && !HOMES[n.id]) return tellView(n, ...tells[0]);
  if (!tells.length && ready.length === 1 && !avail.length && !n.d.vendor && !HOMES[n.id]) return questView(ready[0], 'done');
  if (!tells.length && avail.length === 1 && !ready.length && !prog.length && !n.d.vendor && !HOMES[n.id]) return questView(avail[0], 'offer');
  shopWho = n.id[0].toUpperCase() + n.id.slice(1); shopId = n.id;
  $('dlgName').textContent = n.d.name; $('dlgWho').textContent = n.d.title;
  let h = `<p>${esc(storyGreet(n, greeting(n)))}</p>`;
  for (const [q, i] of tells) h += `<button class="qopt" data-tell="${q.id}:${i}">Ask about: ${esc(q.name)}<small>You were sent to speak with ${esc(n.d.name)}</small></button>`;
  for (const q of ready) h += `<button class="qopt" data-q="${q.id}" data-m="done">✓ ${esc(q.name)}<small>Ready to hand in</small></button>`;
  for (const q of avail) h += `<button class="qopt" data-q="${q.id}" data-m="offer">${esc(q.name)}<small>New quest</small></button>`;
  for (const q of prog) h += `<button class="qopt" data-q="${q.id}" data-m="prog">${esc(q.name)}<small>In progress</small></button>`;
  h += storyTopics(n);
  if (n.d.vendor) h += `<button class="qopt" data-shop="1">Trade<small>Buy potions and gear, sell your loot</small></button>`;
  if (n.id === 'jory' && !S.mount) { const ok = S.lvl >= MOUNT_LVL; h += `<button class="qopt" data-mount="1"${ok ? '' : ' disabled'}>Take a riding frog<small>${ok ? 'Yours to keep. Twice as fast as running.' : 'Come back at level ' + MOUNT_LVL + '.'}</small></button>`; }
  if (HOMES[n.id]) { const t = HOMES[n.id], mine = S.home === t; h += `<button class="qopt" data-home="${t}"${mine ? ' disabled' : ''}>${mine ? esc(t) + ' is your home' : 'Make ' + esc(t) + ' my home'}<small>${mine ? 'Your Homeward Lantern brings you back here.' : 'Your Homeward Lantern will bring you here instead of ' + esc(S.home) + '.'}</small></button>`; }
  if (CARTERS[n.id]) { const here = CARTERS[n.id]; for (const t of TOWN_ORDER) { if (t === here) continue; const ok = townKnown(t); h += `<button class="qopt" data-cart="${t}"${ok ? '' : ' disabled'}>Ride to ${esc(t)}<small>${ok ? 'Free, and quick.' : 'Reach ' + esc(t) + ' on foot once first.'}</small></button>`; } }
  else if (n.d.ride) { const r = RIDES[n.d.ride], ok = r.open(); h += `<button class="qopt" data-ride="${n.d.ride}"${ok ? '' : ' disabled'}>${esc(r.label)}<small>${ok ? r.note : r.locked}</small></button>`; }
  h += `<div class="btnrow"><button class="btn alt" data-close>Goodbye</button></div>`;
  $('dlgBody').innerHTML = h; bindDlg(); openSheet('dlg');
}
// the sledge and the cart between Hollowmere and Frostwatch
const RIDES = {
  hollow: { label: 'Ride the sledge to Hollowmere', note: 'Free, and quick. Oskar drops you at the cart in Hollowmere.', locked: '', open: () => true, x: WP(-0.6, 44.2)[0], z: WP(-0.6, 44.2)[1], ry: Math.PI, msg: 'The sledge races down out of the snow, and Oskar drops you in Hollowmere.' },
  frost: { label: 'Ride the cart to Frostwatch', note: 'Free, and quick. Jory takes you up to the town square.', locked: 'Walk the road north to Frostwatch once first.', open: () => qs('northletter') === 2 || qs('charmilse') === 2 || S.lvl >= 15, x: CITY.spot(...CITY_AT.ride)[0], z: CITY.spot(...CITY_AT.ride)[1], ry: Math.PI, msg: 'The cart climbs into the snow, and you step down in the square at Frostwatch.' },
};
// Dec 25: the Wain family's carts, sledges, punts and caravans link every main town you have reached
const townKnown = t => S.tw.includes(t) || (t === 'Frostwatch' && RIDES.frost.open());
function carterOf(t) { const id = Object.keys(CARTERS).find(k => CARTERS[k] === t); return npcs.find(n => n.id === id); }
function cartSpot(t) {
  if (t === 'Hollowmere') return [RIDES.hollow.x, RIDES.hollow.z, RIDES.hollow.ry];
  if (t === 'Frostwatch') return [RIDES.frost.x, RIDES.frost.z, RIDES.frost.ry];
  const n = carterOf(t); if (!n) return null;
  for (let i = 0; i < 12; i++) { const a = n.ry + i * 0.52, [x, z] = collide(n.x + Math.sin(a) * 2.6, n.z + Math.cos(a) * 2.6, 0.5); if (!deep(x, z) && Math.hypot(x - n.x, z - n.z) > 1.5) return [x, z, a + Math.PI]; }
  return [n.x + 2, n.z, 0];
}
function cartTo(t) {
  if (!TOWN_ORDER.includes(t) || !townKnown(t) || player.dead || player.cart || player.portal) return;
  if (player.inCombat) { toast('Not while you are fighting.', 'r', 1800); return; }
  const sp = cartSpot(t); if (!sp) return; dismount(''); closeSheets(); startCartRide(t, sp);
}
// Dec 25: the ride itself. A Wain cart pulled by a big frog pulls up beside you, you climb in, it rolls off as the screen fades
// to black, and you fade in at the new town as the cart rolls up and you climb down.
let wagon = null;
function makeWagon() {
  const g = new THREE.Group(), wood = M(0x8a6a42), dark = M(0x6b4a2b), iron = M(0x4a4a4a);
  const bed = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.45, 2.6), wood); bed.position.y = 0.95; g.add(bed);
  for (const z of [-1.28, 1.28]) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.42, 0.1), dark); b.position.set(0, 1.35, z); g.add(b); }
  for (const x of [-0.82, 0.82]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.42, 2.6), dark); b.position.set(x, 1.35, 0); g.add(b); }
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 0.5), dark); seat.position.set(0, 1.5, 0.9); g.add(seat);
  g.userData.wheels = [];
  for (const [x, z] of [[-0.9, 0.85], [0.9, 0.85], [-0.9, -0.85], [0.9, -0.85]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.14, 14), dark); w.rotation.z = Math.PI / 2; const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.18, 8), iron); hub.rotation.z = Math.PI / 2; const wg = new THREE.Group(); wg.add(w, hub); wg.position.set(x, 0.55, z); g.add(wg); g.userData.wheels.push(wg); }
  for (const x of [-0.45, 0.45]) { const sh = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.9), dark); sh.position.set(x, 0.9, 2.2); sh.rotation.x = 0.12; g.add(sh); }
  const frog = oneSkin(creature('ridefrog'), 'ridefrog'); frog.scale.setScalar(1.15); frog.position.set(0, 0, 3.4); g.add(frog); g.userData.frog = frog; g.userData.fa = { speed: 0 };
  castAll(g); g.visible = false; scene.add(g); return g;
}
const CART_BED = 1.2, CART_SIDE = 2.0, CART_IN = 6;
function startCartRide(t, sp) {
  const p = player; if (!wagon) wagon = makeWagon();
  const side = p.ry + Math.PI / 2, wx = p.x + Math.sin(side) * CART_SIDE, wz = p.z + Math.cos(side) * CART_SIDE;
  p.cart = { t: 0, to: t, sp, ph: 'in', from: [p.x, p.z], wx, wz, wry: p.ry, sp0: 0, moved: false };
  p.goal = null; p.auto = false; p.dash = null; setTarget(null); joy.x = joy.y = 0;
  wagon.position.set(wx, hAt(wx, wz), wz); wagon.rotation.y = p.ry; wagon.visible = true; sfx('ui');
}
function updateCartRide(dt) {
  const p = player, c = p.cart; c.t += dt; const W2 = wagon, fwd = [Math.sin(c.wry), Math.cos(c.wry)];
  const placeWagon = () => { W2.position.set(c.wx, hAt(c.wx, c.wz), c.wz); W2.rotation.y = c.wry; for (const w of W2.userData.wheels) w.rotation.x += c.sp0 * dt / 0.55; W2.userData.fa.speed = c.sp0 * 1.4; animCreature(W2.userData.frog, W2.userData.fa, dt); };
  const ease = k => k * k * (3 - 2 * k);
  p.anim.speed = 0;
  if (c.ph === 'in') { // climb up into the cart
    const k = Math.min(1, c.t / 0.9), e = ease(k); p.x = c.from[0] + (c.wx - c.from[0]) * e; p.z = c.from[1] + (c.wz - c.from[1]) * e; p.y = hAt(p.x, p.z);
    p.lift = (W2.position.y + CART_BED - p.y) * e + Math.sin(k * Math.PI) * 0.7; p.anim.air = k < 1 ? 0.6 : 0; p.ry = angLerp(p.ry, c.wry, dt * 8);
    if (k >= 1) { c.ph = 'go'; c.t = 0; } placeWagon();
  } else if (c.ph === 'go') { // roll off as the screen goes dark
    c.sp0 = Math.min(5, c.sp0 + dt * 4); c.wx += fwd[0] * c.sp0 * dt; c.wz += fwd[1] * c.sp0 * dt; placeWagon();
    p.x = c.wx; p.z = c.wz; p.y = hAt(p.x, p.z); p.lift = W2.position.y + CART_BED - p.y; p.ry = c.wry; p.anim.air = 0;
    fadeEl.style.transition = 'none'; fadeEl.style.background = '#000'; fadeEl.style.opacity = String(Math.max(0, Math.min(1, (c.t - 0.5) / 1.0)));
    if (c.t >= 1.6) { // dark: on to the new town, where the cart rolls in from up the road
      const [x, z, ry] = c.sp; p.lift = 0; travel(x, z, ry, c.to, 'The cart rolls into town');
      c.end = [x, z]; c.wry = ry; c.wx = x - Math.sin(ry) * CART_IN; c.wz = z - Math.cos(ry) * CART_IN; c.sp0 = 5; c.ph = 'arrive'; c.t = 0; placeWagon();
      p.x = c.wx; p.z = c.wz; p.y = hAt(p.x, p.z); p.lift = W2.position.y + CART_BED - p.y; camT.set(p.x, p.y + 1.7 + p.lift * 0.8, p.z);
    }
  } else if (c.ph === 'arrive') { // the cart slows to a stop
    const left = Math.hypot(c.end[0] - c.wx, c.end[1] - c.wz); c.sp0 = Math.max(0.6, Math.min(5, left * 1.1)); const st = Math.min(left, c.sp0 * dt);
    c.wx += Math.sin(c.wry) * st; c.wz += Math.cos(c.wry) * st; placeWagon(); p.x = c.wx; p.z = c.wz; p.y = hAt(p.x, p.z); p.lift = W2.position.y + CART_BED - p.y; p.ry = c.wry;
    if (left < 0.05 || c.t > 4) { c.ph = 'out'; c.t = 0; c.sp0 = 0; const side = c.wry + Math.PI / 2; let [ox, oz] = collide(c.wx + Math.sin(side) * CART_SIDE, c.wz + Math.cos(side) * CART_SIDE, 0.45); if (deep(ox, oz)) { [ox, oz] = collide(c.wx - Math.sin(side) * CART_SIDE, c.wz - Math.cos(side) * CART_SIDE, 0.45); } c.out = [ox, oz]; }
  } else if (c.ph === 'out') { // climb down
    const k = Math.min(1, c.t / 0.8), e = ease(k); p.x = c.wx + (c.out[0] - c.wx) * e; p.z = c.wz + (c.out[1] - c.wz) * e; p.y = hAt(p.x, p.z);
    p.lift = (W2.position.y + CART_BED - p.y) * (1 - e) + Math.sin(k * Math.PI) * 0.5; p.anim.air = k < 1 ? 0.6 : 0; placeWagon();
    if (k >= 1) { p.lift = 0; p.anim.air = 0; c.ph = 'away'; c.t = 0; saveSoon(); persist(); }
  }
}
function updateWagonAway(dt) { // after you climb down the cart trundles off and is gone
  const c = player.cart; if (!c || c.ph !== 'away') return false; c.t += dt; c.sp0 = Math.min(4, c.sp0 + dt * 3); c.wx += Math.sin(c.wry) * c.sp0 * dt; c.wz += Math.cos(c.wry) * c.sp0 * dt;
  wagon.position.set(c.wx, hAt(c.wx, c.wz), c.wz); for (const w of wagon.userData.wheels) w.rotation.x += c.sp0 * dt / 0.55; wagon.userData.fa.speed = c.sp0 * 1.4; animCreature(wagon.userData.frog, wagon.userData.fa, dt);
  if (c.t > 2.2) { wagon.visible = false; player.cart = null; } return true;
}
let reachT = 0;
function markTowns(dt) {
  storyTick(dt); // a town counts as reached once you walk up to its driver or its elder
  if ((reachT -= dt) > 0 || !S) return; reachT = 0.5;
  for (const t of TOWN_ORDER) { if (S.tw.includes(t)) continue; const ids = Object.keys(CARTERS).filter(k => CARTERS[k] === t).concat(Object.keys(HOMES).filter(k => HOMES[k] === t)); if (npcs.some(n => ids.includes(n.id) && Math.hypot(n.x - player.x, n.z - player.z) < 40)) { S.tw.push(t); S.t++; saveSoon(); if (started) toast(`You can ride a Wain cart to ${esc(t)} from any main town now.`, 'q', 3500); } }
}
function ride(k) {
  const r = RIDES[k]; if (!r || !r.open() || player.dead) return;
  if (player.inCombat) { toast('Not while you are fighting.', 'r', 1800); return; }
  closeSheets(); setTarget(null); player.goal = null; player.dash = null; player.x = r.x; player.z = r.z; player.ry = r.ry; toast(r.msg, 'q', 3200); saveSoon();
}
function greeting(n) {
  if (n.id === 'maren' && qs('homecoming') === 2) return 'Every lantern from the downs to the ridge is burning, Warden. Sit a while. You have earned it.';
  if (n.id === 'maren' && qs('rootjaw') === 2 && qs('roadsouth') !== 2) return 'Every lantern in the vale is lit, thanks to you. But the roads beyond the vale are not safe yet. Hedda at Wayrest, south of here, needs you.';
  if (n.id === 'pip' && qs('lanterns') === 2) return 'Every lantern on my posts is shining. I polished them twice. Well, three times.';
  if (n.id === 'ysolde' && qs('pearls') === 2 && qs('rootjaw') !== 2) return 'Rootjaw waits in the hollow. Step out of his reach when the ground goes red, and you will be fine. Probably.';
  return n.d.hello;
}
function bindDlg() {
  $('dlgBody').querySelectorAll('[data-q]').forEach(b => b.onclick = () => questView(QBY[b.dataset.q], b.dataset.m));
  $('dlgBody').querySelectorAll('[data-tell]').forEach(b => b.onclick = () => { const [id, i] = b.dataset.tell.split(':'), q = QBY[id]; tellView(npcs.find(n => n.id === q.obj[+i].who), q, +i); });
  $('dlgBody').querySelectorAll('[data-shop]').forEach(b => b.onclick = () => openBag(true));
  $('dlgBody').querySelectorAll('[data-mount]').forEach(b => b.onclick = () => getMount());
  $('dlgBody').querySelectorAll('[data-ride]').forEach(b => b.onclick = () => ride(b.dataset.ride));
  $('dlgBody').querySelectorAll('[data-cart]').forEach(b => b.onclick = () => cartTo(b.dataset.cart));
  $('dlgBody').querySelectorAll('[data-home]').forEach(b => b.onclick = () => { const t = b.dataset.home; if (!HOME_TOWNS.includes(t)) return; S.home = t; S.t++; saveSoon(); closeSheets(); sfx('level'); toast(`${esc(t)} is your home now. Use the Homeward Lantern in your bag to come back here.`, 'g', 4000); });
  $('dlgBody').querySelectorAll('[data-close]').forEach(b => b.onclick = () => closeSheets());
}
function objHtml(q) {
  if (q.to && !q.obj.length) return `<div class="obj">Speak with ${esc(NBY[q.to].name)}, ${esc(NBY[q.to].title)}</div>`;
  return q.obj.map((o, i) => { const c = S.q[q.id] ? S.q[q.id].c[i] : 0; return `<div class="obj">${esc(o.label)}: <b>${c}/${o.n}</b></div>`; }).join('');
}
function tellView(n, q, i) { // what somebody has to say for a quest; hearing it is the deed
  $('dlgName').textContent = q.name; $('dlgWho').textContent = n.d.name + ', ' + n.d.title;
  $('dlgBody').innerHTML = `<p>${esc(q.obj[i].say)}</p><div class="btnrow"><button class="btn" data-close>Thank you</button></div>`; bindDlg();
  if ($('dlg').hidden) openSheet('dlg'); $('dlg').querySelector('.card').scrollTop = 0; if (talkOpen(q, i)) progress('talk', q.id + ':' + i);
}
function questView(q, mode) {
  const n = NBY[mode === 'done' ? turnIn(q) : q.giver];
  $('dlgName').textContent = q.name; $('dlgWho').textContent = n.name + ', ' + n.title;
  let h = '';
  if (mode === 'offer') h = `<p>${esc(q.offer)}</p>${(q.asks || []).map((a, i) => `<button class="qopt ask" data-say="${i}">${esc(a[0])}</button>`).join('')}<h3>Objectives</h3>${q.obj.length ? q.obj.map(o => `<div class="obj">${esc(o.label)}: <b>0/${o.n}</b></div>`).join('') : objHtml(q)}<h3>Rewards</h3>${rewardChips(q)}<div class="btnrow"><button class="btn" id="qAccept">Accept</button><button class="btn alt" data-close>Not now</button></div>`;
  else if (mode === 'prog') h = `<p>${esc(q.prog)}</p><h3>Objectives</h3>${objHtml(q)}<div class="btnrow"><button class="btn alt" data-close>I'm on it</button></div>`;
  else h = `<p>${esc(q.done)}</p><h3>Rewards</h3>${rewardChips(q)}<div class="btnrow"><button class="btn" id="qDone">Complete quest</button></div>`;
  $('dlgBody').innerHTML = h; bindDlg();
  $('dlgBody').querySelectorAll('[data-say]').forEach(b => b.onclick = () => { const [y, a] = q.asks[+b.dataset.say], p = document.createElement('p'); p.innerHTML = `<i>${esc(y)}</i>\n${esc(a)}`; b.replaceWith(p); sfx('ui'); });
  if ($('qAccept')) $('qAccept').onclick = () => { S.q[q.id] = { s: 1, c: q.obj.map(() => 0) }; if (q.nodes) S.q[q.id].k = []; if (q.id === 'lanterns') { S.q[q.id].c[0] = Math.min(5, S.lant.length); } sfx('quest'); toast(`Quest accepted: <b>${esc(q.name)}</b>`, 'q'); closeSheets(); refreshMarkers(); saveSoon(); hintAfterAccept(q); };
  if ($('qDone')) $('qDone').onclick = () => completeQuest(q);
  if ($('dlg').hidden) openSheet('dlg');
}
function hintAfterAccept(q) {
  if (q.id === 'tusks' && S.tut < 3) { S.tut = 3; setTimeout(() => toast('The boars are in the fields just east of the village. Tap one, then press the big sword.', '', 6000), 600); }
}
function completeQuest(q) {
  S.q[q.id].s = 2; sfx('done');
  const r = q.rw; S.gold += r.gold; gainXP(r.xp);
  floatText('+' + r.xp + ' XP', player.x, player.y + 2.4, player.z, 'xp');
  if (r.item) {
    const it = forClass(cleanItem(r.item));
    if (better(it)) { const old = S.eq[it.k]; S.eq[it.k] = it; if (old) S.bag.push(old); rebuildHero(); toast(`Equipped ${iname(it)}`, 'g', 4000); }
    else { S.bag.push(it); toast(`Received ${iname(it)}`, '', 4000); }
  }
  toast(`Quest complete: <b>${esc(q.name)}</b>`, 'g');
  closeSheets(); refreshMarkers(); saveSoon(); updateBagBadge();
  if (q.id === 'rootjaw') setTimeout(() => bigText('Mossbrook Vale is safe', 'Every lantern burns again. The roads beyond the vale are calling.', 5000), 600);
  if (q.big) setTimeout(() => bigText('The whole land is safe', 'You finished every quest. Thank you, Warden.', 6000), 600);
}

// ---------------- bag, shop ----------------
let shopMode = false;
let shopWho = 'Tobbin', shopId = 'tobbin';
const curShop = () => SHOPS[shopId] || SHOP;
const homeLeft = () => Math.max(0, (S.homeAt || 0) + HOME_CD - Date.now());
function homeSpot(t) { const id = Object.keys(HOMES).find(k => HOMES[k] === t), n = npcs.find(x => x.id === id), sh = n ? { x: n.x + Math.sin(n.ry) * 3, z: n.z + Math.cos(n.ry) * 3 } : SHRINE; let a = 0; /* you arrive in front of the town's elder */ for (let i = 0; i < 12; i++) { a = i * 0.52 + 1.6; const [x, z] = collide(sh.x + Math.sin(a) * 3.2, sh.z + Math.cos(a) * 3.2, 0.5); if (!deep(x, z)) return [x, z, a]; } return [sh.x, sh.z, 0]; }
function useHome() {
  const left = homeLeft(); if (left > 0) { const m = Math.ceil(left / 60000); toast(`The Homeward Lantern is still dim. Ready in ${m} minute${m === 1 ? '' : 's'}.`, 'r', 2400); return; }
  if (player.dead || player.portal) return; if (player.inCombat) { toast('Not while you are fighting.', 'r', 1800); return; }
  const [x, z, a] = homeSpot(S.home); S.homeAt = Date.now(); S.t++; dismount(''); closeSheets();
  burst(player.x, player.y + 1, player.z, 0xffd36a, 24, 1.6, 3, 0.9, 0.4);
  travel(x, z, a, S.home, 'The Homeward Lantern carries you home'); persist();
}
function openBag(shop) {
  shopMode = !!shop; renderBag(); openSheet('bag'); shopMode = !!shop; renderBag();
}
// Dec 30: every item has its own picture square in the bag and the shop (menus.js)
const nameOf = it => `<span class="c${it.r}">${esc(dname(it))}</span>`;
function renderBag() {
  $('bagTitle').textContent = shopMode ? shopWho + "'s Wares" : 'Gear & Bag';
  $('bagSub').innerHTML = `<span class="gold">${S.gold} gold</span> · ${S.pot} potion${S.pot === 1 ? '' : 's'} · Health ${maxHp()} · Damage ${Math.round(baseDmg())} · Critical ${crit()}%`;
  let h = '';
  if (shopMode) {
    h += '<h3>For sale</h3><div class="items">';
    curShop().forEach((it0, i) => { const it = forClass(it0), can = S.gold >= it.price; let up = ''; if (it.k !== 'p' && usable(it)) { const diff = itemScore(it) - itemScore(S.eq[it.k]); up = diff > 0 ? ' <span class="up">▲ better</span>' : ''; }
      h += `<div class="it">${itemSquare(it, wicon(it))}<div class="nm2">${it.k === 'p' ? '<span class="c1">Health Potion</span>' : nameOf(it)}${up}<div class="st">${it.k === 'p' ? 'Heals 45% of your health' : RNAME[it.r] + ' · level ' + it.l + ' · ' + esc(itemStat(it))}</div></div><button class="btn small${can ? '' : ' alt'}" data-buy="${i}">${it.price} gold</button></div>`; });
    h += '</div>';
    if (S.bag.some(it => it.k === 'j')) h += `<div class="btnrow"><button class="btn alt" id="sellJunk">Sell all junk (${S.bag.filter(i => i.k === 'j').reduce((a, i) => a + itemValue(i), 0)} gold)</button></div>`;
  } else {
    { const left = homeLeft(), m = Math.ceil(left / 60000); h += `<h3>Homeward Lantern</h3><div class="items"><div class="it">${itemSquare({ k: 'home', r: 3 })}<div class="nm2"><span class="r3">Homeward Lantern</span><div class="st">Takes you home to ${esc(S.home)}. ${left > 0 ? 'Ready again in ' + m + ' minute' + (m === 1 ? '' : 's') + '.' : 'Ready to use.'}</div></div><button class="btn small${left > 0 ? ' alt' : ''}" id="useHome">Use</button></div></div>`; }
    h += '<h3>Equipped</h3><div class="slots">';
    for (const [k, nm] of [['w', 'Weapon'], ['a', 'Armor'], ['c', 'Charm']]) { const it = S.eq[k]; h += `<div class="slot"><div class="k">${nm}</div>${it ? `${itemSquare(it, wicon(it))}<div class="nme r${it.r}">${esc(dname(it))}</div><div class="st">${esc(itemStat(it))}</div>` : emptySquare(k) + '<div class="st">Empty</div>'}</div>`; }
    h += '</div>';
  }
  h += `<h3>Bag (${S.bag.length})</h3><div class="items">`;
  if (!S.bag.length) h += '<div class="st">Empty. Creatures drop coins, gear and junk you can sell.</div>';
  const order = S.bag.map((it, i) => [it, i]).sort((a, b) => (a[0].k === 'j') - (b[0].k === 'j') || b[0].r - a[0].r);
  for (const [it, i] of order) {
    let delta = '';
    if (it.k !== 'j' && usable(it)) { const diff = itemScore(it) - itemScore(S.eq[it.k]); delta = diff > 0 ? ' <span class="up">▲ better</span>' : diff < 0 ? ' <span class="dn">▼</span>' : ''; }
    const btn = shopMode ? `<button class="btn small alt" data-sell="${i}">Sell ${itemValue(it)}g</button>` : it.k !== 'j' ? (usable(it) ? `<button class="btn small${better(it) ? '' : ' alt'}" data-eq="${i}">Equip</button>` : `<span class="st" style="font-size:12px">${classFor(it.t)} only</span>`) : '';
    h += `<div class="it">${itemSquare(it, wicon(it))}<div class="nm2">${nameOf(it)}${delta}<div class="st">${RNAME[it.r]}${it.k !== 'j' ? ' · level ' + it.l : ''} · ${esc(itemStat(it))}</div></div>${btn}</div>`;
  }
  h += '</div>';
  if (!shopMode && S.bag.some(it => it.k === 'j')) h += '<p class="st" style="font-size:12px;color:#bca46a">Sell junk to any town trader.</p>';
  $('bagBody').innerHTML = h;
  $('bagBody').querySelectorAll('[data-eq]').forEach(b => b.onclick = () => { const i = +b.dataset.eq, it = S.bag[i]; if (!it || !usable(it)) return; const old = S.eq[it.k]; S.eq[it.k] = it; S.bag.splice(i, 1); if (old) S.bag.push(old); player.hp = Math.min(player.hp, maxHp()); rebuildHero(); sfx('ui'); saveSoon(); renderBag(); updateBagBadge(); });
  $('bagBody').querySelectorAll('[data-sell]').forEach(b => b.onclick = () => { const i = +b.dataset.sell, it = S.bag[i]; if (!it) return; S.gold += itemValue(it); S.bag.splice(i, 1); sfx('coin'); saveSoon(); renderBag(); updateBagBadge(); });
  $('bagBody').querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { const it = curShop()[+b.dataset.buy]; if (!it) return; if (S.gold < it.price) { toast('Not enough gold.', 'r', 1800); return; } if (it.k !== 'p' && S.bag.length >= 30) { toast('Your bag is full.', 'r'); return; } S.gold -= it.price; if (it.k === 'p') S.pot++; else { const c = forClass(Object.assign({}, it)); delete c.price; S.bag.push(c); } sfx('coin'); saveSoon(); renderBag(); updateBagBadge(); });
  if ($('useHome')) $('useHome').onclick = useHome;
  if ($('sellJunk')) $('sellJunk').onclick = () => { let g = 0; S.bag = S.bag.filter(it => { if (it.k === 'j') { g += itemValue(it); return false; } return true; }); S.gold += g; sfx('coin'); toast(`Sold junk for ${g} gold`, '', 2000); saveSoon(); renderBag(); updateBagBadge(); };
}
function updateBagBadge() { $('bBag').style.boxShadow = S.bag.some(better) ? '0 0 0 3px rgba(95,208,104,.8)' : ''; }

function renderLog() {
  let h = storyLog();
  const act = QUESTS.filter(q => qs(q.id) === 1), done = QUESTS.filter(q => qs(q.id) === 2), next = QUESTS.filter(qAvail);
  if (!act.length) h += '<p>No active quests.' + (next.length ? ` ${esc(NBY[next[0].giver].name)} has work for you.` : '') + '</p>';
  for (const q of act) h += `<h3>${esc(q.name)}</h3><p style="margin:4px 0">${esc(qComplete(q) ? (q.to ? 'Talk to ' : 'Complete. Return to ') + NBY[turnIn(q)].name + '.' : q.prog)}</p>${objHtml(q)}`;
  if (done.length) h += `<h3>Completed (${done.length} of ${qCount()})</h3>` + done.slice(-8).reverse().map(q => `<div class="st" style="margin:3px 0">✓ ${esc(q.name)}</div>`).join('') + (done.length > 8 ? `<div class="st" style="margin:3px 0">and ${done.length - 8} more</div>` : '');
  $('logBody').innerHTML = h;
}

// ---------------- maps ----------------
let MAPR = 184;
// two painted maps: the land round Hollowmere up to the snowy north, and Blackmire beyond the mountains
// three painted maps: the wide south round Hollowmere, the snowy north, and Blackmire beyond the mountains
// the south map covers the stretched vale, the snow map the stretched snow (as wide as the south), Blackmire its own
const MAPS = [[(WP(0, -86)[1] + ZE_S) / 2, Math.max(EXT, (ZE_S - WP(0, -86)[1]) / 2) - 110, 1536], [(WP(0, -176)[1] + WP(0, -86)[1]) / 2, EXT, 1536], [SZ, 184, 1152], [(WP(0, 236)[1] + WP(0, 468)[1]) / 2, 900, 1536]].map(([cz, r, px]) => { const c = document.createElement('canvas'); c.width = c.height = px; c.cz = cz; c.r = r; return c; });
for (const m of MAPS) m.cx = 0;
// a painted chart of each cave
const CMAPS = Object.fromEntries(CAVES.map(c => { const cv = document.createElement('canvas'); cv.width = cv.height = 1024; cv.cx = c.cx; cv.cz = c.cz; cv.r = c.R; return [c.id, cv]; }));
let mapImg = MAPS[0], mapCZ = 0, mapCX = 0;
const pickMap = () => { const c = caveAt(player.x, player.z); if (c) { mapImg = CMAPS[c.id]; mapCX = mapImg.cx; mapCZ = mapImg.cz; MAPR = mapImg.r; askMap(); return; } mapCX = 0; const dz = UP(player.x, player.z)[1], k = dz > 206 ? 3 : dz < -207 ? 2 : dz < Z0 + 6 ? 1 : 0; mapImg = MAPS[k]; mapCZ = mapImg.cz; MAPR = mapImg.r; askMap(); };
// Dec 30: this used to happen while the game was loading. Now a map is a sheet of squares, each painted when it is first looked at (painter.js)
function zoneSheet(mapImg) { const MAPR = mapImg.r, w2m = (x, z, s, cz) => [(x / MAPR + 1) / 2 * s, ((z - cz) / MAPR + 1) / 2 * s], spots = {}; let T = null; // painted zone map: shaded relief, water by depth, roads, every tree, rock, house and landmark
  const CZ = mapImg.cz, MI = mapImg.width, B = Math.round(MI * (mapImg.r > 200 ? 0.34 : 0.42)), base = document.createElement('canvas'); base.width = base.height = B;
  const bg = base.getContext('2d'), im = bg.createImageData(B, B), c = new THREE.Color(), deepW = new THREE.Color(0x1f5a78), shalW = new THREE.Color(0x4fa6b0), shore = new THREE.Color(0x9fd6cf);
  const dot = (i, j) => {
    const x = (i / (B - 1) * 2 - 1) * MAPR, z = CZ + (j / (B - 1) * 2 - 1) * MAPR, h = hAt(x, z);
    let shade;
    if (h < 0.02) {
      const d = 0.02 - h; c.copy(shalW).lerp(deepW, clamp(d / 2.8, 0, 1)); if (d < 0.35) c.lerp(shore, (1 - d / 0.35) * 0.6);
      shade = 1 + 0.05 * Math.sin(x * 1.1 + Math.sin(z * 0.5) * 2) * clamp(d, 0, 1);
    } else {
      groundColor(x, z, c);
      const gx = hAt(x + 0.8, z) - hAt(x - 0.8, z), gz = hAt(x, z + 0.8) - hAt(x, z - 0.8);
      shade = clamp(1 + (gx + gz) * 0.16 - Math.abs(gx - gz) * 0.02, 0.62, 1.32);
      const step = 2.2, a = Math.floor(h / step), nb = Math.floor(hAt(x + 0.55, z) / step) + Math.floor(hAt(x, z + 0.55) / step);
      if (h > 1.8 && nb !== a * 2) shade *= 0.86; // contour lines
    }
    const k = (j * B + i) * 4; c.convertLinearToSRGB(); im.data[k] = clamp(c.r * 255 * shade, 0, 255); im.data[k + 1] = clamp(c.g * 255 * shade, 0, 255); im.data[k + 2] = clamp(c.b * 255 * shade, 0, 255); im.data[k + 3] = 255;
  };
  const g = mapImg.getContext('2d');
  const sc = MI / (MAPR * 2), X = (x, z) => w2m(x, z, MI, CZ);
  // a long list is cut down to the things on or near the square T, their places on the map being worked out once
  const spot = feat => { const l = W.feat[feat], q = spots[feat] = new Float32Array(l.length * 2); l.forEach((t, n) => { const [a, b] = X(t[0], t[1]); q[n * 2] = a; q[n * 2 + 1] = b; }); return q; };
  const F = feat => { const l = W.feat[feat] || []; if (l.length < 200) return l; const q = spots[feat] || spot(feat), m = 16 + 20 * sc; return l.filter((t, n) => q[n * 2] > T.x0 - m && q[n * 2] < T.x1 + m && q[n * 2 + 1] > T.y0 - m && q[n * 2 + 1] < T.y1 + m); };
  // on the big south map things are tiny, so small dots are drawn as squares, which is far quicker
  const cheap = sc < 1.6, circ = (x, y, r, fill) => { g.fillStyle = fill; if (cheap && r < 3) { if (r > 0.35) g.fillRect(x - r, y - r, r * 2, r * 2); return; } g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const over = t => { T = t; g.lineCap = g.lineJoin = 'round';
  // farm fields
  { const [x0, y0] = X(...WP(40, 57.4)), [x1, y1] = X(...WP(52, 64.6)); g.fillStyle = 'rgba(120,86,48,.55)'; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.strokeStyle = 'rgba(122,175,72,.95)'; g.lineWidth = sc * 0.9; for (let z = 57.9; z < 64.4; z += 0.48) { const [, y] = X(...WP(46, z)); g.beginPath(); g.moveTo(x0 + 2, y); g.lineTo(x1 - 2, y); g.stroke(); } }
  // roads: dark edge, sandy fill, lighter wheel line
  const road = (w, col) => { g.strokeStyle = col; g.lineWidth = w; for (const pth of PATHS) { g.beginPath(); pth.forEach(([x, z], i) => { const [a, b] = X(x, z); i ? g.lineTo(a, b) : g.moveTo(a, b); }); g.stroke(); } };
  road(sc * 3.4, 'rgba(70,48,24,.55)'); road(sc * 2.5, '#d2ae74'); road(sc * 0.6, 'rgba(255,240,205,.45)');
  { const [vx, vy] = X(P.village.x, P.village.z); g.fillStyle = 'rgba(70,48,24,.45)'; g.beginPath(); g.arc(vx, vy, 7.4 * 1.75 * sc, 0, 7); g.fill(); g.fillStyle = '#d6b47c'; g.beginPath(); g.arc(vx, vy, 6.6 * 1.75 * sc, 0, 7); g.fill(); g.strokeStyle = 'rgba(140,110,70,.6)'; g.lineWidth = 1; for (let r = 2; r < 6.6; r += 1.6) { g.beginPath(); g.arc(vx, vy, r * 1.75 * sc, 0, 7); g.stroke(); } }
  // fences
  g.strokeStyle = '#6b4a2b'; g.lineWidth = Math.max(1.2, sc * 0.35); g.setLineDash([sc * 2, sc * 0.5]); for (const [a, b, c2, d] of F('fences')) { const [p0, p1] = X(a, b), [p2, p3] = X(c2, d); g.beginPath(); g.moveTo(p0, p1); g.lineTo(p2, p3); g.stroke(); } g.setLineDash([]);
  // reeds and thorns
  g.strokeStyle = 'rgba(110,128,52,.9)'; g.lineWidth = 1; for (const [x, z] of F('reeds')) { const [a, b] = X(x, z); g.beginPath(); g.moveTo(a, b + 1.5); g.lineTo(a - 1, b - 2); g.moveTo(a, b + 1.5); g.lineTo(a + 1.2, b - 1.6); g.stroke(); }
  for (const [x, z, s] of F('thorns')) { const [a, b] = X(x, z); g.strokeStyle = '#3a2430'; g.lineWidth = 1.2; for (let k = 0; k < 4; k++) { const an = k * 1.57 + x; g.beginPath(); g.moveTo(a, b); g.lineTo(a + Math.cos(an) * 2.6 * s, b + Math.sin(an) * 2.6 * s); g.stroke(); } }
  // rocks
  for (const [x, z, s, ry] of F('rocks')) { const [a, b] = X(x, z), r = Math.max(1.4, s * sc * 0.8); g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); for (let k = 0; k < 6; k++) { const an = ry + k * 1.047; g.lineTo(a + 1 + Math.cos(an) * r, b + 1 + Math.sin(an) * r); } g.fill(); g.fillStyle = '#9b978b'; g.beginPath(); for (let k = 0; k < 6; k++) { const an = ry + k * 1.047; g.lineTo(a + Math.cos(an) * r, b + Math.sin(an) * r); } g.fill(); circ(a - r * 0.3, b - r * 0.3, r * 0.4, 'rgba(255,255,255,.25)'); }
  // bushes, dead trees
  for (const [x, z, s] of F('bushes')) { const [a, b] = X(x, z); circ(a + 0.8, b + 0.8, s * sc * 0.75, 'rgba(0,0,0,.22)'); circ(a, b, s * sc * 0.7, '#3f6a2f'); circ(a - 0.6, b - 0.6, s * sc * 0.35, 'rgba(160,210,110,.35)'); }
  g.strokeStyle = '#4a3a2c'; g.lineWidth = 1.3; for (const [x, z, s] of F('deads')) { const [a, b] = X(x, z), r = s * sc * 0.9; g.beginPath(); g.moveTo(a - r, b - r * 0.4); g.lineTo(a + r, b + r * 0.4); g.moveTo(a - r * 0.3, b + r); g.lineTo(a + r * 0.3, b - r); g.stroke(); }
  // trees: soft shadow, canopy, sunlit top
  // Dec 24: the desert's cacti (little green crosses) and palms (green stars)
  for (const [x, z, s] of F('cacti')) { const [a, b] = X(x, z), r = Math.max(1.3, s * sc * 0.5); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(a - r * 0.3 + 0.8, b - r + 0.8, r * 0.6, r * 2); g.fillStyle = '#4a7a3a'; g.fillRect(a - r * 0.3, b - r, r * 0.6, r * 2); g.fillRect(a - r, b - r * 0.25, r * 2, r * 0.5); }
  for (const [x, z, s, ry] of F('palms')) { const [a, b] = X(x, z), r = Math.max(2.4, 2.4 * s * sc * 0.8); circ(a + r * 0.3, b + r * 0.3, r * 0.8, 'rgba(10,25,10,.28)'); g.fillStyle = '#4a8a3a'; g.beginPath(); for (let k = 0; k < 16; k++) { const an = ry + k * 0.3927, rr = k % 2 ? r * 0.3 : r; g.lineTo(a + Math.cos(an) * rr, b + Math.sin(an) * rr); } g.fill(); circ(a, b, r * 0.18, '#6a4a2a'); }
  const trees = F('oaks').map(t => [0, ...t]).concat(F('pines').map(t => [1, ...t])).sort((u, v) => u[2] - v[2]);
  for (const [pine, x, z, s] of trees) {
    const [a, b] = X(x, z), r = (pine ? 1.9 : 2.7) * s * sc * 0.8;
    circ(a + r * 0.35, b + r * 0.35, r, 'rgba(10,25,10,.32)');
    if (pine) { g.fillStyle = '#244d30'; g.beginPath(); for (let k = 0; k < 10; k++) { const an = k * 0.628, rr = k % 2 ? r * 0.62 : r; g.lineTo(a + Math.cos(an) * rr, b + Math.sin(an) * rr); } g.fill(); circ(a - r * 0.2, b - r * 0.2, r * 0.38, 'rgba(120,180,110,.4)'); }
    else { const fo = Math.hypot(x - P.forest.x, z - P.forest.z) < 36 * K; circ(a, b, r, fo ? '#2c5a2e' : '#3e7a34'); circ(a - r * 0.28, b - r * 0.3, r * 0.58, fo ? '#3d7038' : '#5a9a42'); circ(a - r * 0.42, b - r * 0.45, r * 0.25, 'rgba(210,240,150,.35)'); }
  }
  // glowing mushroom caps
  for (const [x, z, s, col] of F('caps')) { const [a, b] = X(x, z), r = Math.max(2, s * sc * 0.9); circ(a, b, r * 1.8, 'rgba(120,240,220,.12)'); circ(a, b, r, '#' + new THREE.Color(col).getHexString()); circ(a - r * 0.3, b - r * 0.3, r * 0.35, 'rgba(255,255,255,.7)'); }
  // houses with roofs
  for (const [x, z, ry, rc, hs = 1] of F('houses')) {
    const [a, b] = X(x, z); g.save(); g.translate(a, b); g.rotate(-ry);
    const w = 5.4 * sc * hs, d = 4.4 * sc * hs; g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-w / 2 + 2, -d / 2 + 2, w, d);
    const rcol = '#' + new THREE.Color(rc).getHexString(); g.fillStyle = rcol; g.fillRect(-w / 2, -d / 2, w, d / 2); g.fillStyle = '#' + new THREE.Color(rc).multiplyScalar(0.7).getHexString(); g.fillRect(-w / 2, 0, w, d / 2);
    g.strokeStyle = 'rgba(255,230,190,.55)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(w / 2, 0); g.stroke(); g.strokeStyle = 'rgba(30,18,10,.8)'; g.strokeRect(-w / 2, -d / 2, w, d);
    g.fillStyle = '#8a8478'; g.fillRect(1.6 * sc - 1.3, -0.6 * sc - 1.3, 2.6, 2.6); g.restore();
  }
  // lamps along the roads
  for (const [x, z] of F('lamps')) { const [a, b] = X(x, z); circ(a, b, 2.6, 'rgba(255,214,110,.35)'); circ(a, b, 1.2, '#ffe08a'); }

  // camps: tents, crates, stakes, standing stones, wayshrines, fires
  for (const [x, z, ry, c] of F('tents')) { const [a, b] = X(x, z), r = 2.1 * sc; g.save(); g.translate(a, b); g.rotate(-ry + Math.PI / 4); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-r + 1.5, -r + 1.5, r * 2, r * 2); g.fillStyle = '#' + new THREE.Color(c).getHexString(); g.fillRect(-r, -r, r * 2, r * 2); g.strokeStyle = 'rgba(30,18,10,.8)'; g.lineWidth = 1; g.strokeRect(-r, -r, r * 2, r * 2); g.beginPath(); g.moveTo(-r, -r); g.lineTo(r, r); g.moveTo(r, -r); g.lineTo(-r, r); g.stroke(); g.restore(); }
  for (const [x, z] of F('crates')) { const [a, b] = X(x, z), r = Math.max(1.4, 0.5 * sc); g.fillStyle = '#9a7a44'; g.fillRect(a - r, b - r, r * 2, r * 2); g.strokeStyle = '#3a2a14'; g.lineWidth = 0.8; g.strokeRect(a - r, b - r, r * 2, r * 2); }
  for (const [x, z] of F('stakes')) { const [a, b] = X(x, z); circ(a, b, Math.max(1.1, 0.25 * sc), '#5a3e22'); }
  for (const [x, z] of F('stones')) for (let k = 0; k < 9; k++) { const an = k * 0.698, [a, b] = X(x + Math.cos(an) * 9 * 1.75, z + Math.sin(an) * 9 * 1.75); circ(a + 0.8, b + 0.8, 2.2, 'rgba(0,0,0,.3)'); circ(a, b, 2.2, '#b8b2a2'); }
  for (const [x, z] of F('shrines').slice(1)) { const [a, b] = X(x, z); circ(a, b, 6, 'rgba(255,211,106,.3)'); g.fillStyle = '#ffd36a'; g.strokeStyle = '#3a2a1a'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(a, b - 4.4); g.lineTo(a + 3, b); g.lineTo(a, b + 4.4); g.lineTo(a - 3, b); g.closePath(); g.fill(); g.stroke(); }
  for (const [x, z] of F('fires')) { const [a, b] = X(x, z); circ(a, b, 3.4, 'rgba(255,150,60,.35)'); circ(a, b, 1.7, '#ffb04a'); }
  // the quarry's spires and the two tunnel mouths
  for (const sp of QY.spires) { const [a, b] = X(sp.x, sp.z), r = Math.max(3, sp.r * sc * 1.15); g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); for (let k = 0; k < 9; k++) { const an = k * 0.698 + sp.x, rr = r * (0.85 + ((k * 7) % 3) * 0.1); g.lineTo(a + r * 0.5 + Math.cos(an) * rr, b + r * 0.5 + Math.sin(an) * rr); } g.fill(); g.fillStyle = '#a8724c'; g.beginPath(); for (let k = 0; k < 9; k++) { const an = k * 0.698 + sp.x, rr = r * (0.85 + ((k * 7) % 3) * 0.1); g.lineTo(a + Math.cos(an) * rr, b + Math.sin(an) * rr); } g.fill(); circ(a - r * 0.25, b - r * 0.25, r * 0.45, '#c8946a'); circ(a - r * 0.3, b - r * 0.3, r * 0.18, 'rgba(255,240,210,.5)'); }
  for (const m of QY.mouths) { const [a, b] = X(m.x, m.z), r = Math.max(3, 4 * sc); circ(a - m.dx * r * 0.6, b - m.dz * r * 0.6, r * 1.5, '#7e5a42'); circ(a, b, r * 0.8, '#120c08'); g.strokeStyle = '#5a3e24'; g.lineWidth = Math.max(1.2, sc * 0.5); g.beginPath(); g.arc(a, b, r * 0.9, 0, 7); g.stroke(); }
  // landmarks
  const icon = (x, z, f) => { const [a, b] = X(x, z); g.save(); g.translate(a, b); f(); g.restore(); };
  icon(...WP(3, 55), () => { circ(0, 0, 4.2, '#8a877c'); circ(0, 0, 2.6, '#2e5a78'); g.strokeStyle = '#3a2a1a'; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, 4.2, 0, 7); g.stroke(); });
  icon(SHRINE.x, SHRINE.z - 2, () => { circ(0, 0, 7, 'rgba(255,211,106,.3)'); g.fillStyle = '#ffd36a'; g.strokeStyle = '#3a2a1a'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, -5); g.lineTo(3.4, 0); g.lineTo(0, 5); g.lineTo(-3.4, 0); g.closePath(); g.fill(); g.stroke(); });
  icon(...WP(15.5, 58.5), () => { g.fillStyle = '#3a3a3e'; g.strokeStyle = '#ffe9b0'; g.lineWidth = 1; g.beginPath(); g.moveTo(-5, -2); g.lineTo(5, -2); g.lineTo(3, 1); g.lineTo(1.5, 1); g.lineTo(2.5, 4); g.lineTo(-2.5, 4); g.lineTo(-1.5, 1); g.lineTo(-4, 1); g.closePath(); g.fill(); g.stroke(); circ(3.8, -3.6, 1.6, '#ff8a3a'); });
  icon(P.tower.x, P.tower.z, () => { circ(1.5, 1.5, 4.8 * sc, 'rgba(0,0,0,.35)'); circ(0, 0, 4.8 * sc, '#8d897d'); circ(0, 0, 3.4 * sc, '#6f6b60'); g.fillStyle = '#a8a497'; for (let k = 0; k < 10; k++) { const an = k * 0.628; g.fillRect(Math.cos(an) * 4.2 * sc - 1.6, Math.sin(an) * 4.2 * sc - 1.6, 3.2, 3.2); } });
  icon(BEACON.x, BEACON.z, () => { circ(0, 0, 4.5, '#4a4038'); circ(0, 0, 2.8, '#ff9a3a'); circ(0, -0.5, 1.4, '#fff0a0'); });
  icon(...WP(-17, 26), () => { g.fillStyle = '#8a7a52'; g.strokeStyle = '#3a2e20'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, -6); g.lineTo(6, 5); g.lineTo(-6, 5); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#3a2e20'; g.fillRect(-1.2, 1, 2.4, 4); });
  icon(...WP(-12, 27.5), () => { circ(0, 0, 3.6, 'rgba(255,150,60,.35)'); circ(0, 0, 1.8, '#ffb04a'); });
  icon(...WP(3.5, 3), () => { g.fillStyle = '#b58a55'; g.strokeStyle = '#3a2a1a'; g.lineWidth = 1; g.fillRect(-1, -5, 2, 9); g.fillRect(-1, -5, 6, 2.2); g.strokeRect(-1, -5, 6, 2.2); });
  icon(...WP(48, 61), () => { g.strokeStyle = '#5a3a22'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-3.5, -1); g.lineTo(3.5, -1); g.moveTo(0, -3.5); g.lineTo(0, 4); g.stroke(); circ(0, -3.8, 1.5, '#d9b56a'); });
  icon(P.hollow.x, P.hollow.z, () => { g.strokeStyle = 'rgba(40,20,30,.7)'; g.lineWidth = 1.4; g.setLineDash([3, 3]); g.beginPath(); g.arc(0, 0, 18 * 2 * sc, 0, 7); g.stroke(); g.setLineDash([]); });
  { const [a, b] = X(CITY.x, CITY.z), q = 90 * sc; if (a > T.x0 - q && b > T.y0 - q && a < T.x1 + q && b < T.y1 + q) CITY.map(g, X, sc); } // Frostwatch as seen from above
  { const [a, b] = X(FARM.x, FARM.z), q = 80 * sc; if (a > T.x0 - q && b > T.y0 - q && a < T.x1 + q && b < T.y1 + q) FARM.map(g, X, sc); } // Haybarrow Farm
  { const [a, b] = X(SUN.x, SUN.z), q = 120 * sc; if (a > T.x0 - q && b > T.y0 - q && a < T.x1 + q && b < T.y1 + q) SUN.map(g, X, sc); } // and Sunspan
  };
  return { B, S: MI, im, base, bg, g, dot, over, warm: function* () { for (const f in W.feat) if (!spots[f] && W.feat[f].length >= 200) { spot(f); yield; } } };
}
// cave charts: the open tunnels on dark rock, columns, torches, the way out, and the names of the chambers
function caveSheet(c) {
  const cv = CMAPS[c.id], g = cv.getContext('2d'), S0 = cv.width, B = 360, base = document.createElement('canvas'); base.width = base.height = B;
  const bg = base.getContext('2d'), im = bg.createImageData(B, B), cA = new THREE.Color(0x7a6650), cB = new THREE.Color(0x5e4e3e), rock = new THREE.Color(0x241b15), col = new THREE.Color();
  const dot = (i, j) => {
    const x = c.cx + (i / (B - 1) * 2 - 1) * c.R, z = c.cz + (j / (B - 1) * 2 - 1) * c.R, m = caveMargin(x, z);
    if (m >= 0) { col.copy(cB).lerp(cA, Math.min(1, m / 6)); } else col.copy(rock).lerp(cB, Math.max(0, 1 + m / 2.5) * 0.6);
    const k = (j * B + i) * 4; col.convertLinearToSRGB(); im.data[k] = col.r * 255; im.data[k + 1] = col.g * 255; im.data[k + 2] = col.b * 255; im.data[k + 3] = 255;
  };
  const X = (x, z) => [((x - c.cx) / c.R + 1) / 2 * S0, ((z - c.cz) / c.R + 1) / 2 * S0], sc = S0 / (c.R * 2);
  const circ = (x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const over = () => {
  for (const q of c.cols) { const [a, b] = X(q.x, q.z); circ(a + 2, b + 2, q.r * sc * 1.3, 'rgba(0,0,0,.4)'); circ(a, b, q.r * sc * 1.3, '#a08a70'); circ(a - 1, b - 1, q.r * sc * 0.6, '#c2ab8c'); }
  for (const t of c.torches) { const [a, b] = X(t.x, t.z); circ(a, b, 7, 'rgba(255,170,70,.3)'); circ(a, b, 2.6, '#ffc060'); }
  { const [a, b] = X(c.exit.x, c.exit.z); circ(a, b, 16, 'rgba(255,245,210,.35)'); circ(a, b, 7, '#fff2c8'); }
  if (c.throne) { const [a, b] = X(c.throne.x, c.throne.z + 3.5); g.fillStyle = '#ffd24a'; g.strokeStyle = '#3a2a10'; g.lineWidth = 2; g.beginPath(); g.moveTo(a - 14, b + 6); g.lineTo(a - 14, b - 6); g.lineTo(a - 7, b); g.lineTo(a, b - 10); g.lineTo(a + 7, b); g.lineTo(a + 14, b - 6); g.lineTo(a + 14, b + 6); g.closePath(); g.fill(); g.stroke(); }
  g.textAlign = 'center'; g.font = 'italic 600 26px Georgia, serif'; g.lineWidth = 6; g.strokeStyle = 'rgba(20,12,4,.8)'; g.fillStyle = '#f3e2bd';
  for (const o of c.rooms) if (o.name) { const [a, b] = X(o.x, o.z); g.strokeText(o.name, a, b - o.r * sc * 0.15); g.fillText(o.name, a, b - o.r * sc * 0.15); }
  { const [a, b] = X(c.exit.x, c.exit.z); g.font = '700 22px Cinzel, serif'; g.strokeText('Way out', a, b - 22); g.fillText('Way out', a, b - 22); }
  };
  return { B, S: S0, im, base, bg, g, dot, over };
}
const mapPart = (m, x, z, r) => { const k = m.width / (m.r * 2); return { cv: m, x0: (x - r - m.cx + m.r) * k, y0: (z - r - m.cz + m.r) * k, x1: (x + r - m.cx + m.r) * k, y1: (z + r - m.cz + m.r) * k }; };
const askMap = mapPainter({ sheet: cv => MAPS.includes(cv) ? zoneSheet(cv) : caveSheet(CAVES.find(c => CMAPS[c.id] === cv)), shown: () => { if (!$('map').hidden && BM) drawBigMap(); },
  now: () => { const k = mapImg.width / (MAPR * 2), mode = !$('title').hidden ? 'title' : !$('map').hidden && BM ? 'map' : 'play';
    return { cv: mapImg, x: (player.x - mapCX + MAPR) * k, y: (player.z - mapCZ + MAPR) * k, r: 92 * k, mode, all: mode === 'title' ? [mapImg, ...MAPS].map(m => ({ cv: m, x0: 0, y0: 0, x1: m.width, y1: m.width }))
      : mode === 'map' ? (BM.cave ? [mapImg] : [mapImg, ...MAPS.filter(m => m !== mapImg)]).map(m => mapPart(m, BM.cx, BM.cz, BM.R)).filter(q => q.x1 > 0 && q.y1 > 0 && q.x0 < q.cv.width && q.y0 < q.cv.width) : [] }; } });
pickMap(); // the title page paints ahead, beginning round the hero
dressMenus();
function w2m(x, z, s, cz = mapCZ, cx = mapCX) { return [((x - cx) / MAPR + 1) / 2 * s, ((z - cz) / MAPR + 1) / 2 * s]; }
const mm = $('mm'), mmg = mm.getContext('2d'); mmg.imageSmoothingQuality = 'high';
// a quest place in a cave you are not in is shown at the tunnel mouth (or, from inside a cave, at its way out)
const GUIDE = {};
function guide(a) { const ac = caveAt(a.x, a.z), pc = caveAt(player.x, player.z); if (ac === pc) return a; if (pc) return GUIDE['x' + pc.id] || (GUIDE['x' + pc.id] = { x: pc.exit.x, z: pc.exit.z, r: 5 }); const m = MOUTH(ac.id); return GUIDE['m' + ac.id] || (GUIDE['m' + ac.id] = { x: m.x, z: m.z, r: 8 }); }
function questAreas() { const out = []; for (const q of QUESTS) if (qs(q.id) === 1 && !qComplete(q)) for (const a0 of objAreas(q)) { const a = guide(a0); if (!out.includes(a)) out.push(a); } return out; }
let nearM = [], nearMT = -1; // the creatures the small map can show, looked up four times a second
function drawMarkers(g, toXY, scale, big) {
  if (!big && (now - nearMT > 0.25 || now < nearMT)) { nearMT = now; nearM = mobs.filter(m => d2(m, player) < 90); }
  for (const a of questAreas()) { const [x, y] = toXY(a.x, a.z); g.strokeStyle = 'rgba(255,214,110,.95)'; g.fillStyle = 'rgba(255,214,110,.18)'; g.lineWidth = big ? 3 : 2; g.beginPath(); g.arc(x, y, a.r * scale, 0, 7); g.fill(); g.stroke(); }
  for (const m of big ? mobs : nearM) { if (m.dead || (!big && d2(m, player) > 70)) continue; const [x, y] = toXY(m.x, m.z); g.fillStyle = m.def.boss ? '#ff3a2a' : '#ff6b5a'; g.beginPath(); g.arc(x, y, m.def.boss ? (big ? 7 : 5) : (big ? 3 : 2.5), 0, 7); g.fill(); }
  for (const n of npcs) { if (!big && d2(n, player) > 70) continue; const [x, y] = toXY(n.x, n.z); g.fillStyle = n.state === 'ready' ? '#58d36a' : n.state === 'offer' ? '#ffd36a' : '#e8f0ff'; g.strokeStyle = '#1a1208'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, n.state ? (big ? 7 : 5) : (big ? 4 : 3), 0, 7); g.fill(); g.stroke(); }
  if (qs('lanterns') === 1) for (const l of W.lanterns) { if (!l.g.visible) continue; const [x, y] = toXY(l.x, l.z); g.fillStyle = '#fff3b0'; g.beginPath(); g.arc(x, y, big ? 3.5 : 2.5, 0, 7); g.fill(); }
  for (const n of liveNodes) { if (!n.on || (!big && d2(n, player) > 70)) continue; const [x, y] = toXY(n.x, n.z); g.fillStyle = '#fff3b0'; g.strokeStyle = '#3a2a10'; g.lineWidth = 1; g.beginPath(); g.arc(x, y, big ? 3.5 : 2.6, 0, 7); g.fill(); g.stroke(); }
}
function drawMinimap() {
  const s = mm.width, c = s / 2, R = 60, k = c / R; mmg.save(); mmg.clearRect(0, 0, s, s); mmg.beginPath(); mmg.arc(c, c, c - 1, 0, 7); mmg.clip();
  mmg.fillStyle = '#26361f'; mmg.fillRect(0, 0, s, s);
  // Dec 23: the mini map always keeps north at the top; only the hero arrow turns
  const toXY = (x, z) => [c + (x - player.x) * k, c + (z - player.z) * k];
  pickMap();
  { const sr = R * 1.45, x0 = Math.max(mapCX - MAPR, player.x - sr), x1 = Math.min(mapCX + MAPR, player.x + sr), z0 = Math.max(mapCZ - MAPR, player.z - sr), z1 = Math.min(mapCZ + MAPR, player.z + sr);
    if (x1 > x0 && z1 > z0) { const u = mapImg.width / (MAPR * 2), [dx, dy] = toXY(x0, z0); mmg.drawImage(mapImg, (x0 - mapCX + MAPR) * u, (z0 - mapCZ + MAPR) * u, (x1 - x0) * u, (z1 - z0) * u, dx, dy, (x1 - x0) * k, (z1 - z0) * k); } }
  drawMarkers(mmg, toXY, k, false);
  // Dec 23: friends: a blue arrow showing which way they face when they're on the map, and a blue arrow on the rim
  // pointing toward them, with their name and distance, when they're beyond the edge
  { const here = caveAt(player.x, player.z);
    for (const o of others.values()) {
      if (!o.have || caveAt(o.x, o.z) !== here) continue;
      const [x, y] = toXY(o.x, o.z), dc = Math.hypot(x - c, y - c);
      mmg.save(); mmg.fillStyle = o.dead ? '#9aa4ad' : '#3fb8ff'; mmg.strokeStyle = '#ffffff'; mmg.lineWidth = 2.5; mmg.lineJoin = 'round';
      if (dc <= c - 14) { mmg.translate(x, y); mmg.rotate(Math.PI - o.ry); mmg.beginPath(); mmg.moveTo(0, -11); mmg.lineTo(8, 9); mmg.lineTo(0, 4); mmg.lineTo(-8, 9); mmg.closePath(); mmg.fill(); mmg.stroke(); mmg.restore(); continue; }
      const ang = Math.atan2(y - c, x - c), rr = c - 16, ax = c + Math.cos(ang) * rr, ay = c + Math.sin(ang) * rr;
      mmg.translate(ax, ay); mmg.rotate(ang); mmg.beginPath(); mmg.moveTo(13, 0); mmg.lineTo(-7, -10); mmg.lineTo(-2, 0); mmg.lineTo(-7, 10); mmg.closePath(); mmg.fill(); mmg.stroke(); mmg.restore();
      const t = o.info.name.slice(0, 8) + ' ' + Math.round(d2(o, player)), lx = c + Math.cos(ang) * (rr - 26), ly = c + Math.sin(ang) * (rr - 26) + 5;
      mmg.font = '700 15px Outfit, sans-serif'; mmg.textAlign = 'center'; mmg.lineWidth = 4; mmg.strokeStyle = 'rgba(6,20,34,.9)'; mmg.strokeText(t, lx, ly); mmg.fillStyle = '#bfe6ff'; mmg.fillText(t, lx, ly);
    } }
  // quest circles beyond the mini map's edge: a gold arrow on the rim points the way
  for (const a of questAreas().map(a => [a, Math.hypot(a.x - player.x, a.z - player.z)]).filter(([a, d]) => d - a.r > R * 0.92).sort((p, q) => p[1] - q[1]).slice(0, 3).map(p => p[0])) {
    const ang = Math.atan2(a.z - player.z, a.x - player.x), rr = c - 9, x = c + Math.cos(ang) * rr, y = c + Math.sin(ang) * rr;
    mmg.save(); mmg.translate(x, y); mmg.rotate(ang); mmg.fillStyle = '#ffd66e'; mmg.strokeStyle = '#3a2a10'; mmg.lineWidth = 1.5;
    mmg.beginPath(); mmg.moveTo(7, 0); mmg.lineTo(-5, -6); mmg.lineTo(-2, 0); mmg.lineTo(-5, 6); mmg.closePath(); mmg.fill(); mmg.stroke(); mmg.restore();
  }
  mmg.restore();
  mmg.save(); mmg.translate(c, c); mmg.rotate(Math.PI - player.ry); mmg.fillStyle = '#fff'; mmg.strokeStyle = '#1a1208'; mmg.lineWidth = 2; mmg.beginPath(); mmg.moveTo(0, -10); mmg.lineTo(7, 8); mmg.lineTo(0, 4); mmg.lineTo(-7, 8); mmg.closePath(); mmg.fill(); mmg.stroke(); mmg.restore();
  mmg.fillStyle = '#ffe9b0'; mmg.font = '700 18px Cinzel, serif'; mmg.textAlign = 'center'; mmg.fillText('N', c, 20);
}
// Dec 24: the big map can be zoomed (pinch, mouse wheel or the buttons) and dragged about without moving your hero;
// zoomed out it shows the whole world, every zone's map laid side by side
let BM = null;
const bmLimits = () => { if (BM.cave) return { r0: BM.cave.R * 0.25, r1: BM.cave.R * 1.25, x0: BM.cave.box.x0, x1: BM.cave.box.x1, z0: BM.cave.box.z0, z1: BM.cave.box.z1 };
  const [z0, z1] = WORLD;
  return { r0: 70, r1: Math.max(EXT, (z1 - z0) / 2) * 1.04, x0: -EXT, x1: EXT, z0, z1 }; };
function bmReset() { pickMap(); BM = { cx: mapCX, cz: mapCZ, R: MAPR, cave: caveAt(player.x, player.z) }; }
function bmClamp() { const L = bmLimits(); BM.R = clamp(BM.R, L.r0, L.r1); BM.cx = clamp(BM.cx, L.x0, L.x1); BM.cz = clamp(BM.cz, L.z0, L.z1); }
function bmZoom(f, fx = 0.5, fy = 0.5) { if (!BM) bmReset(); const wx = BM.cx + (fx * 2 - 1) * BM.R, wz = BM.cz + (fy * 2 - 1) * BM.R; BM.R *= f; bmClamp(); BM.cx = wx - (fx * 2 - 1) * BM.R; BM.cz = wz - (fy * 2 - 1) * BM.R; bmClamp(); drawBigMap(); }
function bmCenter() { if (!BM) bmReset(); BM.cx = player.x; BM.cz = player.z; bmClamp(); drawBigMap(); }
function openBigMap() { bmReset(); openSheet('map'); drawBigMap(); } // shown first, so the map knows how wide it is
function drawBigMap() {
  pickMap(); if (!BM || BM.cave !== caveAt(player.x, player.z)) bmReset();
  const cv = $('bigmap'), u = sharpMap(cv), g = cv.getContext('2d'), s = 600, R = BM.R, k = s / (R * 2); g.setTransform(cv.width / 600, 0, 0, cv.width / 600, 0, 0);
  const toXY = (x, z) => [((x - BM.cx) / R + 1) / 2 * s, ((z - BM.cz) / R + 1) / 2 * s];
  g.fillStyle = '#1d2a19'; g.fillRect(0, 0, s, s); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  const put = (img, cx, cz, r) => { const [a, b] = toXY(cx - r, cz - r), [c2, d] = toXY(cx + r, cz + r); if (c2 < 0 || d < 0 || a > s || b > s) return; g.drawImage(img, a, b, c2 - a, d - b); };
  if (BM.cave) put(mapImg, mapImg.cx, mapImg.cz, mapImg.r); else for (const m of MAPS.filter(m => m !== mapImg).concat([mapImg])) put(m, 0, m.cz, m.r);
  // Dec 30: names, marks, friends and the hero are drawn in menus.js, each where there is room for it
  const here = BM.cave, all = [...others.values()].filter(o => o.have), at = o => caveAt(o.x, o.z);
  drawChart(g, { cave: !!here, s, toXY, k, u, rings: questAreas(), mobs, npcs, lights: [...(qs('lanterns') === 1 ? W.lanterns.filter(l => l.g.visible) : []), ...liveNodes.filter(n => n.on)], lvl: S.lvl, hero: player,
    places: [...SHRINES.slice(1).map(p => ({ name: p.name, x: p.x, z: p.z - 2, r: 20, shrine: true })), { name: 'Beacon', x: BEACON.x, z: BEACON.z, r: 5, shrine: true }, ...AREAS.filter(a => (here || a.x <= CAVE_X0) && !SHRINES.slice(1).some(p => p.name === a.name))],
    friends: all.filter(o => at(o) === here).map(o => ({ x: o.x, z: o.z, dead: o.dead, name: o.info.name })), away: all.filter(o => at(o) !== here).map(o => o.info.name + ': ' + (at(o) ? at(o).name : 'above ground')) });
}

// ---------------- combat ----------------
const MELEE = 2.3;
const hostileAlive = m => m && !m.friendly && !m.dead;
function setTarget(t) { player.tgt = t; updateTargetFrame(true); }
function nearestHostile(maxD = 22, preferFront = true) {
  let best = null, bs = 1e9;
  for (const m of mobs) { if (m.dead || m.st === 'return') continue; const d = d2(m, player); if (d > maxD) continue; const ang = Math.atan2(m.x - player.x, m.z - player.z), fr = Math.abs(((ang - camFwdYaw() + Math.PI * 3) % (Math.PI * 2)) - Math.PI); const sc = d + (preferFront ? fr * 4 : 0); if (sc < bs) { bs = sc; best = m; } }
  return best;
}
function camFwdYaw() { return camYaw + Math.PI; }
function rollDmg(mult) { let d = baseDmg() * mult * rnd(0.85, 1.15); const c = Math.random() * 100 < crit(); if (c) d *= 2 + FX().critd; return [Math.max(1, Math.round(d)), c]; }
// Dec 24: skeletons used to soak up nearly every hit, so a Gravecaller barely got hurt even by three creatures at once.
// They are frailer now, and a creature already fighting you only turns on a skeleton some of the time.
const MINK = { hp: 0.4, pull: 0.3 };
function hitMob(...a) { const c = casting; casting = 0; try { return strike(...a); } finally { casting = c; } } // hits and kills are told on their own
function strike(m, mult, noAggro, foe) {
  if (m.dead) return;
  if (foe && (m.foe === foe || m.st !== 'chase' || (m.foe && m.foe.minion) || Math.random() < MINK.pull * 0.25)) m.foe = foe;
  if (m.hp < m.max / 3) mult *= 1 + FX().exec;
  if (m.weakT > 0) mult *= 1 + m.weakK;
  if (foe && foe.minion) mult *= 1 + FX().min + (evo('raise') ? 0.5 : 0);
  const [d, c] = rollDmg(mult); m.hp -= d; m.anim.hit = 0.18; if (!m.temp) mpHit(m, d);
  if (!foe && FX().leech && !player.dead) player.hp = Math.min(maxHp(), player.hp + d * FX().leech * (1 + FX().heal));
  floatText(c ? d + '!' : String(d), m.x, m.y + m.top * 0.8, m.z, c ? 'crit' : '');
  burst(m.x, m.y + m.top * 0.5, m.z, c ? 0xffd75e : 0xfff0c0, c ? 12 : 6, 3, 1.5, 0.35, 0.3); sfx(c ? 'crit' : 'hit', m, c ? '' : !foe && C().shot === 'arrow' && hitOn(m.kind) === 'Hit' ? 'ArrowHit' : hitOn(m.kind)); if (m.hp > 0 && (c || Math.random() < 0.45)) call(m, 'Hurt');
  if (c) shake = Math.max(shake, 0.12);
  player.combatT = 0;
  if (m.hp <= 0) killMob(m); else if (!noAggro && m.st !== 'chase') aggro(m, foe);
}
function aggro(m, foe) {
  if (m.dead || m.st === 'return' || player.dead) return;
  if (m.net && now - m.net.t < 1.2) { if (!foe && !hostileAlive(player.tgt)) { setTarget(m); player.auto = true; } return; } // another player is fighting it
  if (m.st !== 'chase') { m.st = 'chase'; m.atkT = Math.min(m.atkT, 0.9); call(m, 'Notice'); }
  if (m.def.pack && !m.temp && onMe < NOTICE_CAP) { let best = null, bd = 7.5; for (const o of mobs) if (o !== m && !o.dead && o.kind === m.kind && o.st !== 'chase' && o.st !== 'return') { const d = d2(o, m); if (d < bd) { bd = d; best = o; } } if (best) { best.st = 'chase'; best.atkT = 1.2; onMe++; } }
  if (!foe && !hostileAlive(player.tgt)) { setTarget(m); player.auto = true; }
}
function killMob(m, fromNet) {
  if (!fromNet && !m.temp) mpKill(m); m.net = null; call(m, 'Die');
  m.dead = true; m.hp = 0; m.anim.dead = true; m.anim.dt = 0; m.respawn = m.def.respawn || (m.temp ? 9999 : 24); m.st = 'dead';
  if (m.slamT > 0) { m.slamT = 0; m.anim.slam = 0; } clearTele();
  S.kills++;
  const kh = (has('hunger') ? 0.08 : 0) + FX().kill;
  if (kh && !player.dead && d2(m, player) < 28) { const h = Math.round(maxHp() * kh * (1 + FX().heal)); player.hp = Math.min(maxHp(), player.hp + h); floatText('+' + h, player.x, player.y + 2.2, player.z, 'heal'); burst(player.x, player.y + 1, player.z, 0x7dff9a, 8, 1, 2, 0.6, 0.3); }
  const f = clamp(1 + 0.15 * (m.lvl - S.lvl), 0.15, 1.5) * pkXp(m.pk || 1), xp = Math.round((14 + 9 * m.lvl) * f * (m.def.elite ? 5 : 1) * (S.lvl >= 15 ? 1.5 : 1));
  if (S.lvl < MAX_LVL) floatText('+' + xp + ' XP', m.x, m.y + m.top + 0.6, m.z, 'xp');
  gainXP(xp);
  const gold = Math.max(1, Math.round((1 + m.lvl * 1.4) * rnd(0.6, 1.4) * (m.def.boss ? 15 : 1) * (1 + FX().gold)));
  S.gold += gold; floatText('+' + gold + ' gold', m.x, m.y + m.top + 0.1, m.z, 'gold'); sfx('coin');
  progress('kill', m.kind); lootChances(m);
  if (m.def.junk.length && Math.random() < 0.42) { const [n, v] = m.def.junk[ri(0, m.def.junk.length - 1)]; addItem({ n, k: 'j', r: 0, l: m.lvl, v: Math.max(1, Math.round(v * (1 + m.lvl * 0.25))) }); }
  if (m.def.dboss) { addItem(genItem(m.lvl, 4)); addItem(genItem(m.lvl, 3)); S.gold += m.lvl * 25; S.pot += 2; toast(`${m.def.name} dropped <span class="c4">Heirloom</span> treasure!`, 'g', 3000); } else if (m.def.boss) addItem(genItem(m.lvl, 3)); else if (Math.random() < 0.13) addItem(genItem(m.lvl));
  if (Math.random() < (m.def.boss ? 1 : 0.06)) { S.pot++; toast('Looted a <span class="c1">Health Potion</span>', '', 2200); }
  burst(m.x, m.y + 1, m.z, 0xffe08a, 14, 2, 2.5, 0.8, 0.28);
  if (player.tgt === m) { setTimeout(() => { if (player.tgt === m) { const n = nearestHostile(10, false); if (n && n.st === 'chase') setTarget(n); else { setTarget(null); player.auto = false; } } }, 700); }
  saveSoon();
}
function addItem(it) {
  it = forClass(it);
  if (S.bag.length >= 30) { if (it.k === 'j') { S.gold += itemValue(it); toast(`Bag full: sold ${iname(it)} for ${itemValue(it)} gold`, '', 2400); return; } toast(`Bag full: left ${iname(it)} behind`, 'r', 2600); return; }
  S.bag.push(it); toast(`Looted ${iname(it)}${better(it) ? ' <span class="c2">(better than yours)</span>' : ''}`, '', 2600); updateBagBadge();
}
function gainXP(n) {
  if (S.lvl >= MAX_LVL) return; S.xp += n; S.t += n;
  while (S.lvl < MAX_LVL && S.xp >= xpNeed(S.lvl)) {
    S.xp -= xpNeed(S.lvl); S.lvl++; player.hp = maxHp(); sfx('level');
    const ev = S.lvl % EVO_EVERY === 0;
    bigText('Level ' + S.lvl, ev ? 'New talent point and a skill evolution' : 'New talent point'); toast(ev ? 'You can <b>evolve</b> one of your basic skills. Tap the <b>star</b> button, then Evolve.' : 'You have a new talent point. Tap the <b>star</b> button at the top to spend it.', 'q', 5000); updateTalBadge();
    burst(player.x, player.y + 1, player.z, 0xffd36a, 30, 1.5, 5, 1.2, 0.4); ringFx(player.x, player.y, player.z, 4, 0xffd36a, 0.9);
    if (S.lvl === MOUNT_LVL && !S.mount) setTimeout(() => toast('You can ride now. Jory the carter in Hollowmere has a riding frog for you.', 'q', 7000), 5600);
  }
  if (S.lvl >= MAX_LVL) S.xp = 0;
  saveSoon();
}
// Dec 24: measured in a solo arena (sim/arena.mjs) with every class: how hard creatures hit at each level, so that one creature
// costs about a sixth of your health, two about half, and three take nearly all of it, in every zone
const LVK = [[1, 2], [5, 1.7], [8, 0.8], [12, 0.42], [15, 0.4], [18, 0.52], [22, 0.53], [25, 0.68], [28, 0.75], [32, 1.05], [35, 1.35], [40, 1.3]];
const lvK = L => { for (let i = 1; i < LVK.length; i++) if (L <= LVK[i][0]) { const [a, ka] = LVK[i - 1], [b, kb] = LVK[i]; return ka + (kb - ka) * (L - a) / (b - a); } return LVK[LVK.length - 1][1]; };
function mobDmg(m, k = 1) { return Math.max(1, Math.round((4 + 2.4 * (m.lvl - 1)) * m.def.dmg * (m.def.boss ? 1 : lvK(m.lvl)) * MOB_DMG * dmgK(m.lvl, m.def.boss || m.temp) * pkDmg(m.pk || 1) * k * rnd(0.85, 1.15))); }
const RAISE = 0.29; // how long before a foe's blow lands its arm goes up
function raiseArm(m, k = 1) { m.anim.atk = m.anim.atkDur * k; m.anim.la = 0; m.aSeq = (m.aSeq || 0) + 1; call(m, 'Strike'); }
function mobAttack(m, f, k = 1) {
  if (!m.wind) raiseArm(m, 0.6); m.wind = false; // a charge ends with the blow already coming down
  const d = mobDmg(m, k * (m.def.frenzy && m.hp < m.max * 0.35 ? 1.3 : 1));
  if (f && f.minion) { hurtMinion(f, d); return; }
  const h0 = player.hp; hurtPlayer(d, m); if (player.dead || player.hp >= h0) return;
  if (m.def.bleed && Math.random() < 0.25 && !player.bleed) { player.bleed = { n: 4, tick: 1, d: Math.max(1, Math.round(d * 0.1)) }; floatText('Bleeding', player.x, player.y + 2.6, player.z, 'hurt'); }
  if (m.def.snare && Math.random() < 0.3) { player.slowT = 2.5; floatText('Tangled', player.x, player.y + 2.6, player.z, 'hurt'); burst(player.x, player.y + 0.3, player.z, 0x6adf5a, 8, 1, 1, 0.6, 0.25); }
}
function hurtPlayer(d, src) {
  if (player.dead) return; if (player.mounted && src) dismount('hit');
  if (src && Math.random() < Math.min(0.5, (has('evade') ? 0.12 : 0) + FX().dodge + BF('dodge'))) { player.combatT = 0; floatText('Dodge', player.x, player.y + 2.1, player.z, 'xp'); sfx('jump'); return; }
  let keep = (has('bulwark') ? 0.85 : 1) * (1 - Math.min(0.6, FX().dr)) * (1 - BF('dr')) * (lowHp() ? 1 - FX().lowdr : 1);
  if (player.armorT > 0) { keep *= 1 - (player.armorK || 0.5); burst(player.x, player.y + 1.1, player.z, 0xe6dfc8, 4, 1, 1, 0.4, 0.25); }
  d = d * Math.max(0.25, keep);
  if (src && src.def && FX().thorns && !src.dead && d2(src, player) - src.r < MELEE + 1.5) { const th = Math.max(1, Math.round(d * FX().thorns)); src.hp -= th; floatText(String(th), src.x, src.y + src.top * 0.8, src.z, ''); if (src.hp <= 0) killMob(src); }
  d = Math.max(1, Math.round(d));
  player.hp -= d; player.combatT = 0; sfx('hurt');
  floatText('-' + d, player.x, player.y + 2.1, player.z, 'hurt');
  if (src && !hostileAlive(player.tgt)) { setTarget(src); player.auto = true; }
  const cf = Math.max(has('undying') ? 0.3 : 0, FX().cheat);
  if (player.hp <= 0 && cf && !(player.undyT > 0)) { player.undyT = has('undying') ? 120 : 180; player.hp = Math.round(maxHp() * cf); floatText(has('undying') ? 'Undying' : 'Saved', player.x, player.y + 2.5, player.z, 'heal'); sphereFx(player.x, player.y + 1, player.z, 3, 0x7dff9a, 0.5); sfx('raise'); toast(has('undying') ? 'Undying saved you. It works again in 2 minutes.' : 'You were saved from a killing blow. It works again in 3 minutes.', '', 2600); return; }
  if (player.hp <= 0) die();
  else if (src && !src.dead && src.def && d2(src, player) - src.r < MELEE + 1 && Math.random() < (has('riposte') ? 0.25 : 0) + FX().riposte) { swing(4); hitMob(src, 0.8); floatText('Riposte', src.x, src.y + src.top + 0.4, src.z, 'xp'); }
}
function die() {
  dismount(''); player.dead = true; player.hp = 0; player.auto = false; player.goal = null; player.bleed = null; player.slowT = 0; S.deaths++; sfx('die'); dismissMinions();
  // Dec 23: playing together, a creature that was fighting you goes for the closest other player and keeps its wounds
  for (const m of mobs) { if (m.st === 'chase' && !(m.net && now - m.net.t < 1.2) && !mpHandOff(m)) m.st = 'return'; if (m.slamT > 0) { m.slamT = 0; m.anim.slam = 0; } }
  tele.visible = false; $('tele').classList.remove('on');
  setTimeout(() => { if (!player.dead) return; $('deathTxt').textContent = S.deaths === 1 ? 'The wilds aren\'t kind to the careless. Pull fewer creatures at once, and use ' + (has('mend') ? 'Mend and ' : has('salve') ? 'Herbal Salve and ' : has('drain') ? 'Soul Drain and ' : '') + 'potions when your health gets low.' : 'Your lantern still burns. Warm up at the nearest shrine, and try again.'; $('bRevive').textContent = 'Return to ' + (nearShrine().name || 'Hollowmere'); closeSheets(); $('death').hidden = false; }, 900);
}
const nearShrine = () => { const c = caveAt(player.x, player.z), from = c ? MOUTH(c.id) : player; return SHRINES.reduce((b, s) => d2(s, from) < d2(b, from) ? s : b, SHRINE); };
$('bRevive').onclick = () => { const sh = nearShrine(); $('death').hidden = true; player.dead = false; player.x = sh.x; player.z = sh.z; player.hp = Math.round(maxHp() * 0.6); setTarget(null); tele.visible = false; $('tele').classList.remove('on'); saveSoon(); };

// Dec 30: a blow is felt when the arms bring it down. how: 0 raised and struck, 1 an ability (raised quicker), 2 across, 3 right round, 4 already coming down (the end of a dash, a riposte)
const BLOW_MS = [205, 125, 125, 125, 40];
function swing(how = 0) {
  const a = player.anim; if (how === 0 && a.big && a.atk > 0.1) return; a.big = how > 0; a.side = how === 2 ? 1 : how === 3 ? 2 : 0; a.atk = a.atkDur * (how === 0 ? 1 : how === 4 ? 0.62 : how === 3 ? 0.9 : 0.8); a.la = 0; if (how === 4) sfx('swing'); else setTimeout(() => sfx('swing'), BLOW_MS[how] - 95);
}
const land = (how, fn) => later(() => { if (!player.dead) fn(); }, BLOW_MS[how]);
function needTarget(ab, maxD) {
  const tt = hostileAlive(player.tgt) ? player.tgt : nearestHostile(maxD);
  if (!tt) { toast(ab.name + ' needs a target.', '', 1500); return null; }
  if (d2(tt, player) - tt.r > maxD) { toast('Too far away. Walk closer.', '', 1500); return null; }
  setTarget(tt); player.ry = Math.atan2(tt.x - player.x, tt.z - player.z); return tt;
}
function healPlayer(frac, color) {
  const h = Math.round(maxHp() * frac * (1 + FX().heal)); player.hp = Math.min(maxHp(), player.hp + h); floatText('+' + h, player.x, player.y + 2.2, player.z, 'heal'); sfx('mend');
  burst(player.x, player.y + 0.5, player.z, color || 0x7dff86, 18, 1.2, 3, 1, 0.35); player.anim.cast = 0.6;
}
const useLog = [];
function useAbility(i) { return spell(() => cast(i)); }
function cast(i) {
  useLog.push(i); if (useLog.length > 20) useLog.shift();
  if (player.dead || paused) return; if (player.mounted) dismount('fight');
  const ab = AB()[i]; if (!ab) { if (i >= 4) { toast(`Nothing on ${slotName(i)} yet. Open talents (the star) to put an ability there.`, '', 2600); return; } toast(ptsFree() ? 'Empty button. Tap the star to learn a talent.' : 'Empty button. Learn an ability talent to fill it.', '', 2200); return; }
  if ((player.cdm[ab.id] || 0) > 0) return;
  const t = player.tgt, R = 15 + (has('longdraw') ? 3 : 0) + FX().range, K = abk(ab.id), hitA = (m, k, ...r) => hitMob(m, k * K, ...r);
  if (ab.id === 'cleave') {
    swing(2); arcFx(player.x, player.y, player.z, player.ry); land(2, () => { let n = 0;
    for (const m of mobs) { if (m.dead || m.st === 'return') continue; const d = d2(m, player) - m.r, cr = evo('cleave') ? 4.4 : 3.4; if (d > cr) continue; const a = Math.atan2(m.x - player.x, m.z - player.z), da = Math.abs(((a - player.ry + Math.PI * 3) % (Math.PI * 2)) - Math.PI); if (da < (evo('cleave') ? 1.5 : 1.15) || d < 0.6) { hitA(m, 1.4); n++; if (evo('cleave') >= 2 && !m.dead) m.stun = Math.max(m.stun, stunT(m, 1)); } }
    if (evo('cleave') >= 2 && n) healPlayer(0.04 * n); });
    player.auto = true; if (!hostileAlive(player.tgt)) { const nn = nearestHostile(4, false); if (nn) setTarget(nn); }
  } else if (ab.id === 'dash') {
    const tt = hostileAlive(t) ? t : nearestHostile(18);
    if (!tt) { toast('Dash needs a target.', '', 1500); return; }
    const d = d2(tt, player); if (d > 19) { toast('Too far to dash.', '', 1500); return; }
    setTarget(tt); const a = Math.atan2(player.x - tt.x, player.z - tt.z), stop = tt.r + 1.2;
    player.dash = { fx: player.x, fz: player.z, tx: tt.x + Math.sin(a) * stop, tz: tt.z + Math.cos(a) * stop, t: 0, dur: Math.max(0.12, d / 40), tgt: tt, k: K }; sfx('dash'); player.auto = true;
  } else if (ab.id === 'mend' || ab.id === 'salve') {
    healPlayer(0.34 * K, ab.id === 'salve' ? 0x9fe36a : 0x7dff86);
  } else if (ab.id === 'flash') {
    sfx('flash'); sphereFx(player.x, player.y + 1, player.z, 7, 0xffe08a, 0.45); player.anim.cast = 0.6; shake = 0.2;
    for (const m of mobs) { if (m.dead || m.st === 'return') continue; if (d2(m, player) - m.r < 7) { hitA(m, 1.8); m.stun = stunT(m, 3); } }
  } else if (ab.id === 'raise') {
    raiseMinion(); if (evo('raise') >= 2) raiseMinion(); player.anim.cast = 0.7; player.anim.cast2 = 1;
  } else if (ab.id === 'curse') {
    const tt = needTarget(ab, R); if (!tt) return;
    player.anim.cast = 0.5; player.anim.cast2 = 1; sfx('curse');
    shoot(tt, 'curse', () => { tt.dot = { n: 8 + FX().dotn, tick: 1, mul: K * (evo('curse') ? 1.6 : 1) };
      if (evo('curse') >= 2) { let n = 0; for (const o of mobs) { if (n >= 2 || o === tt || o.dead || o.st === 'return' || Math.hypot(o.x - tt.x, o.z - tt.z) > 6) continue; o.dot = { n: 8 + FX().dotn, tick: 1, mul: K * 1.6 }; burst(o.x, o.y + o.top * 0.6, o.z, 0xb070ff, 10, 1.5, 1.5, 0.8, 0.35); if (o.st !== 'chase') aggro(o); n++; } } burst(tt.x, tt.y + tt.top * 0.6, tt.z, 0xb070ff, 14, 1.5, 1.5, 0.8, 0.35); hitA(tt, 0.3); });
    player.auto = true;
  } else if (ab.id === 'drain') {
    const tt = needTarget(ab, R); if (!tt) return;
    player.anim.cast = 0.6; player.anim.cast2 = 1; sfx('curse');
    shoot(tt, 'drain', () => { hitA(tt, 1.6); shoot(player, 'soul', () => healPlayer(0.25, 0x7dff9a), tt); });
    player.auto = true;
  } else if (ab.id === 'wail') {
    sfx('wail'); sphereFx(player.x, player.y + 1, player.z, 7, 0x9a5aff, 0.5); player.anim.cast = 0.7; player.anim.cast2 = 1; shake = 0.2;
    for (const m of mobs) { if (m.dead || m.st === 'return') continue; if (d2(m, player) - m.r < 7) { hitA(m, 1.4); m.stun = stunT(m, 3); } }
    for (const mn of minions) if (!mn.dead) { mn.hp = mn.max; burst(mn.x, mn.y + 1, mn.z, 0x7dff9a, 8, 1, 2, 0.6, 0.3); }
  } else if (ab.id === 'pierce') {
    const tt = needTarget(ab, R); if (!tt) return;
    player.anim.cast = 0.5; sfx('bow'); shoot(tt, 'big', () => { hitA(tt, 2.2); if (evo('pierce') >= 2) { let n = 0; for (const o of mobs) { if (n >= 2 || o === tt || o.dead || o.st === 'return' || Math.hypot(o.x - tt.x, o.z - tt.z) > 5) continue; hitA(o, 1.76); n++; } } }); player.auto = true;
  } else if (ab.id === 'volley') {
    const tt = needTarget(ab, R); if (!tt) return;
    player.anim.cast = 0.5; sfx('bow'); const cx = tt.x, cz = tt.z;
    for (let k = 0; k < 9; k++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 3.6; fallArrow(cx + Math.cos(a) * r, cz + Math.sin(a) * r, 0.25 + k * 0.05); }
    later(() => { if (player.dead) return; ringFx(cx, hAt(cx, cz), cz, 4, 0xfff0c0, 0.4); for (const m of mobs) { if (m.dead || m.st === 'return') continue; if (Math.hypot(m.x - cx, m.z - cz) - m.r < 4) hitA(m, 1.3); } }, 520);
    player.auto = true;
  } else if (ab.id === 'tangle') {
    sfx('vine'); ringFx(player.x, player.y, player.z, 7, 0x6adf5a, 0.7); let ax = 0, az = 0, n = 0;
    for (const m of mobs) { if (m.dead || m.st === 'return') continue; if (d2(m, player) - m.r < 7) { hitA(m, 0.6); m.stun = stunT(m, 3); burst(m.x, m.y + 0.3, m.z, 0x6adf5a, 10, 1, 1.5, 0.9, 0.3); ax += m.x - player.x; az += m.z - player.z; n++; } }
    // spring back, away from the enemies or the camera's forward direction
    let dx = -ax, dz = -az; if (!n || Math.hypot(dx, dz) < 0.1) { dx = Math.sin(camYaw); dz = Math.cos(camYaw); }
    const l = Math.hypot(dx, dz); dx /= l; dz /= l; let dist = 6;
    while (dist > 1 && deep(player.x + dx * dist, player.z + dz * dist)) dist -= 1;
    player.dash = { fx: player.x, fz: player.z, tx: player.x + dx * dist, tz: player.z + dz * dist, t: 0, dur: 0.32, tgt: null, back: true }; player.air = true; player.vy = 6.2;
  } else if (ab.id === 'bash') {
    const tt = needTarget(ab, 3.6); if (!tt) return;
    swing(1); player.auto = true; land(1, () => { if (tt.dead) return; burst(tt.x, tt.y + tt.top * 0.5, tt.z, 0xfff3a0, 10, 2, 1.5, 0.4, 0.3); shake = Math.max(shake, 0.1);
    hitA(tt, 1.1); if (!tt.dead) tt.stun = Math.max(tt.stun, tt.def.boss ? 0.8 : stunT(tt, evo('bash') ? 3 : 2));
    if (evo('bash') >= 2) { ringFx(tt.x, hAt(tt.x, tt.z), tt.z, 4, 0xfff3a0, 0.5); for (const o of mobs) { if (o === tt || o.dead || o.st === 'return' || Math.hypot(o.x - tt.x, o.z - tt.z) - o.r > 4) continue; hitA(o, 0.8); if (!o.dead) o.stun = Math.max(o.stun, stunT(o, 2)); } } });
  } else if (ab.id === 'whirl') {
    player.auto = true;
    const hitAll = () => { if (player.dead) return; for (const m of mobs) { if (m.dead || m.st === 'return') continue; if (d2(m, player) - m.r < 4) hitA(m, 1); } };
    const round = () => { if (player.dead) return; swing(3); land(3, () => { ringFx(player.x, player.y + 0.6, player.z, 4, 0xfff0c0, 0.4); hitAll(); }); };
    round(); later(round, 350); if (has('steelstorm')) later(round, 700);
    if (!hostileAlive(player.tgt)) { const nn = nearestHostile(4, false); if (nn) setTarget(nn); }
  } else if (ab.id === 'bonearmor') {
    player.armorT = 6 + FX().armort; player.armorK = 0.5; sfx('raise'); player.anim.cast = 0.6; player.anim.cast2 = 1;
    sphereFx(player.x, player.y + 1, player.z, 1.6, 0xe6dfc8, 0.6); burst(player.x, player.y + 1, player.z, 0xe6dfc8, 16, 1.2, 2, 0.8, 0.3);
  } else if (ab.id === 'boneburst') {
    sfx('wail'); player.anim.cast = 0.7; player.anim.cast2 = 1; shake = 0.15;
    const srcs = [player, ...minions.filter(mn => !mn.dead)], hit = new Set();
    for (const s of srcs) { sphereFx(s.x, (s.y || player.y) + 0.8, s.z, 4, 0x7dff9a, 0.45); for (const m of mobs) { if (m.dead || m.st === 'return' || hit.has(m)) continue; if (Math.hypot(m.x - s.x, m.z - s.z) - m.r < 4) { hit.add(m); hitA(m, 1.6); } } }
  } else if (ab.id === 'snare') {
    const tt = needTarget(ab, R); if (!tt) return;
    player.anim.cast = 0.5; sfx('bow'); player.auto = true;
    shoot(tt, 'arrow', () => { hitA(tt, 0.7); if (evo('snare') >= 2) for (const o of mobs) { if (o === tt || o.dead || o.st === 'return' || Math.hypot(o.x - tt.x, o.z - tt.z) - o.r > 5) continue; hitA(o, 0.5); if (!o.dead) { o.stun = Math.max(o.stun, stunT(o, 3)); ringFx(o.x, hAt(o.x, o.z), o.z, 1.2, 0x6adf5a, 0.6); } }
      if (!tt.dead && evo('snare')) tt.dot = { n: 6 + FX().dotn, tick: 1, k: 'bleed', mul: K };
      if (!tt.dead) { tt.stun = Math.max(tt.stun, stunT(tt, evo('snare') ? 5 : 3)); ringFx(tt.x, hAt(tt.x, tt.z), tt.z, 1.2, 0x6adf5a, 0.8); sfx('vine'); } });
  } else if (ab.id === 'wildfire') {
    const tt = needTarget(ab, R); if (!tt) return;
    player.anim.cast = 0.5; sfx('bow'); player.auto = true;
    shoot(tt, 'fire', () => { hitA(tt, 1.6); if (!tt.dead) tt.dot = { n: 6 + FX().dotn, tick: 1, k: 'fire', mul: K }; burst(tt.x, tt.y + tt.top * 0.6, tt.z, 0xff8a3a, 16, 2, 2, 0.7, 0.35); });
  } else if (ab.act) { if (doAct(ab, ab.act, K, hitA, R) === false) return; }
  player.cdm[ab.id] = Math.max(1, (ab.cd - (FX().cdab[ab.id] || 0)) * (1 - FX().cdr)); player.combatT = Math.min(player.combatT, 1);
}
// abilities from the deeper rows: each kind does one thing, with its own numbers
function doAct(ab, a, K, hitA, R) {
  const col = a.col || 0xffe08a, around = (cx, cz, r, fn) => { for (const m of mobs) { if (m.dead || m.st === 'return') continue; if (Math.hypot(m.x - cx, m.z - cz) - m.r < r) fn(m); } };
  const stunIt = (m, s) => { if (s && !m.dead) m.stun = Math.max(m.stun, stunT(m, s)); };
  const burn = m => { if (a.dot && !m.dead) m.dot = { n: a.dot + FX().dotn, tick: 1, mul: K, k: a.fire ? 'fire' : undefined }; };
  if (a.type === 'strike') {
    const tt = needTarget(ab, C().shot ? R : 3.8); if (!tt) return false;
    swing(1); player.auto = true; land(1, () => { if (tt.dead) return; burst(tt.x, tt.y + tt.top * 0.5, tt.z, col, 14, 2, 1.8, 0.5, 0.3); shake = Math.max(shake, 0.12);
    hitA(tt, a.k); stunIt(tt, a.stun); burn(tt); if (a.heal) healPlayer(a.heal, col);
    if (ab.id === 'emberstrike' && evo('emberstrike') >= 2) { let n = 0; around(tt.x, tt.z, 5, m => { if (m === tt || n >= 3) return; n++; burn(m); burst(m.x, m.y + m.top * 0.6, m.z, col, 8, 1, 1.5, 0.6, 0.3); }); } });
  } else if (a.type === 'ward') {
    player.armorT = a.t + FX().armort; player.armorK = a.k; sfx('raise'); player.anim.cast = 0.6;
    sphereFx(player.x, player.y + 1, player.z, 1.7, col, 0.6); burst(player.x, player.y + 1, player.z, col, 16, 1.2, 2, 0.8, 0.3);
  } else if (a.type === 'heal') {
    healPlayer(a.f * K, col); if (a.ward) { player.armorT = a.ward + FX().armort; player.armorK = a.k; sphereFx(player.x, player.y + 1, player.z, 1.7, col, 0.5); }
  } else if (a.type === 'buff') {
    player.buf = { dmg: a.dmg || 0, crit: a.crit || 0, haste: a.haste || 0, dr: a.dr || 0, dodge: a.dodge || 0, speed: a.speed || 0, col }; player.bufT = a.t;
    sfx('flash'); sphereFx(player.x, player.y + 1, player.z, 3, col, 0.5); ringFx(player.x, player.y, player.z, 4, col, 0.8); player.anim.cast = 0.7;
    if (a.heal) healPlayer(a.heal, col);
    if (a.summon) for (let k = 0; k < a.summon; k++) raiseMinion();
    toast(ab.name + ' for ' + a.t + ' seconds.', '', 1800);
  } else if (a.type === 'bolt') {
    const tt = needTarget(ab, R); if (!tt) return false;
    player.anim.cast = 0.5; player.anim.cast2 = 1; sfx(a.shot === 'arrow' || a.shot === 'big' ? 'bow' : 'curse'); player.auto = true;
    shoot(tt, a.shot, () => {
      hitA(tt, a.k); stunIt(tt, a.stun);
      if (a.weak && !tt.dead) { tt.weakT = a.wt; tt.weakK = a.weak; burst(tt.x, tt.y + tt.top * 0.6, tt.z, 0xb070ff, 14, 1.5, 1.5, 0.8, 0.35); }
      if (a.heal) shoot(player, 'soul', () => healPlayer(a.heal, 0x7dff9a), tt);
      if (a.chain) { let n = 0; const max = a.chain + FX().chain; for (const o of mobs) { if (n >= max || o === tt || o.dead || o.st === 'return' || Math.hypot(o.x - tt.x, o.z - tt.z) > 7) continue; n++; shoot(o, a.shot, () => hitA(o, a.k * 0.8), tt); } }
    });
  } else if (a.type === 'rain') {
    const tt = needTarget(ab, R); if (!tt) return false;
    player.anim.cast = 0.5; player.anim.cast2 = 1; player.auto = true; const cx = tt.x, cz = tt.z;
    if (a.arrows) { sfx('bow'); for (let k = 0; k < 12; k++) { const an = Math.random() * 6.28, r = Math.sqrt(Math.random()) * a.r; fallArrow(cx + Math.cos(an) * r, cz + Math.sin(an) * r, 0.2 + k * 0.04); } }
    else { sfx(a.stun ? 'vine' : 'wail'); }
    later(() => { if (player.dead) return; const y = hAt(cx, cz); ringFx(cx, y, cz, a.r, col, 0.6); if (!a.arrows) sphereFx(cx, y + 0.6, cz, a.r * 0.8, col, 0.4); burst(cx, y + 0.5, cz, col, 20, 2.5, 3, 0.8, 0.35); around(cx, cz, a.r, m => { hitA(m, a.k); stunIt(m, a.stun); burn(m); }); }, a.arrows ? 520 : 300);
  } else if (a.type === 'nova') {
    const r = a.r + (ab.id === 'kindle' && evo('kindle') ? 2 : 0); let n = 0;
    sfx(a.stun || a.fire ? 'flash' : 'wail'); sphereFx(player.x, player.y + 1, player.z, r, col, 0.45); ringFx(player.x, player.y, player.z, r, col, 0.6); player.anim.cast = 0.7; player.anim.cast2 = 1; shake = Math.max(shake, 0.2);
    if (a.fire) for (let k = 0; k < 3; k++) burst(player.x, player.y + 0.4, player.z, k ? 0xffd36a : col, 14, r * 0.6, 3, 0.8, 0.35);
    around(player.x, player.z, r, m => { n++; hitA(m, a.k); stunIt(m, a.stun); burn(m); });
    const per = (a.healper || 0) + (ab.id === 'kindle' && evo('kindle') >= 2 ? 0.04 : 0);
    if (a.heal || (per && n)) healPlayer((a.heal || 0) + per * n, col);
  } else if (a.type === 'cone') {
    swing(2); arcFx(player.x, player.y, player.z, player.ry); land(2, () => { ringFx(player.x, player.y + 0.4, player.z, a.r * 0.6, col, 0.35); shake = Math.max(shake, 0.12);
    for (const m of mobs) { if (m.dead || m.st === 'return') continue; const d = d2(m, player) - m.r; if (d > a.r) continue; const an = Math.atan2(m.x - player.x, m.z - player.z), da = Math.abs(((an - player.ry + Math.PI * 3) % (Math.PI * 2)) - Math.PI); if (da < 0.9 || d < 0.8) { hitA(m, a.k); burn(m); stunIt(m, a.stun); } } });
    player.auto = true; if (!hostileAlive(player.tgt)) { const nn = nearestHostile(a.r, false); if (nn) setTarget(nn); }
  } else if (a.type === 'leap') {
    const tt = hostileAlive(player.tgt) ? player.tgt : nearestHostile(18);
    if (!tt) { toast(ab.name + ' needs a target.', '', 1500); return false; }
    const d = d2(tt, player); if (d > 19) { toast('Too far away. Walk closer.', '', 1500); return false; }
    setTarget(tt); const an = Math.atan2(player.x - tt.x, player.z - tt.z), stop = tt.r + 1.2;
    player.dash = { fx: player.x, fz: player.z, tx: tt.x + Math.sin(an) * stop, tz: tt.z + Math.cos(an) * stop, t: 0, dur: Math.max(0.14, d / 36), tgt: null, aoe: () => { swing(4); ringFx(player.x, player.y, player.z, a.r, col, 0.6); burst(player.x, player.y + 0.6, player.z, col, 20, 2.5, 3, 0.7, 0.35); shake = Math.max(shake, 0.2); around(player.x, player.z, a.r + 1, m => { hitA(m, a.k); stunIt(m, a.stun); }); } };
    sfx('dash'); player.auto = true;
  } else if (a.type === 'summon') {
    for (let k = 0; k < a.n; k++) raiseMinion(); player.anim.cast = 0.7; player.anim.cast2 = 1;
  } else if (a.type === 'vault') {
    sfx('vine'); ringFx(player.x, player.y, player.z, a.r, 0x6adf5a, 0.7); let ax = 0, az = 0, n = 0;
    around(player.x, player.z, a.r, m => { hitA(m, a.k); stunIt(m, a.stun); ax += m.x - player.x; az += m.z - player.z; n++; });
    let dx = -ax, dz = -az; if (!n || Math.hypot(dx, dz) < 0.1) { dx = Math.sin(camYaw); dz = Math.cos(camYaw); }
    const l = Math.hypot(dx, dz); dx /= l; dz /= l; let dist = 7;
    while (dist > 1 && deep(player.x + dx * dist, player.z + dz * dist)) dist -= 1;
    player.dash = { fx: player.x, fz: player.z, tx: player.x + dx * dist, tz: player.z + dz * dist, t: 0, dur: 0.34, tgt: null, back: true }; player.air = true; player.vy = 6.2;
  }
}
// ---------------- projectiles ----------------
const shots = [];
const SHOT = {
  bolt: { c: 0xa86aff, c2: 0x7dff9a, s: 0.45, v: 22 }, curse: { c: 0xb070ff, c2: 0x5a2a8a, s: 0.55, v: 20 }, drain: { c: 0x7dff9a, c2: 0x2a8a4a, s: 0.55, v: 24 },
  soul: { c: 0x9dffb0, c2: 0x7dff9a, s: 0.4, v: 16 }, fire: { c: 0xff8a3a, c2: 0xffd75e, s: 0.55, v: 30 }, acid: { c: 0x9adf3a, c2: 0x4a7a1a, s: 0.5, v: 15 }, arrow: { arrow: 1, v: 34 }, big: { arrow: 1.5, v: 30 },
};
const arrowMesh = k => FXS.arrow(k);
function shoot(tgt, kind, onHit, from) {
  const def = SHOT[kind], f = from || player, a = (from ? 0 : player.ry);
  const x = f.x + (from ? 0 : Math.sin(a) * 0.5 + Math.cos(a) * -0.3), z = f.z + (from ? 0 : Math.cos(a) * 0.5 - Math.sin(a) * -0.3), y = (f.y || hAt(f.x, f.z)) + (from ? (f.top || 1.5) * 0.6 : (player.jy || 0) + 1.35);
  let o;
  if (def.arrow) o = arrowMesh(def.arrow);
  else o = FXS.orb(def);
  if (casting) { const who = e => e === player ? 'me' : e.id !== undefined ? e.id : [short(e.x), short(e.y || 0), short(e.z)]; tell('s', [who(tgt), kind, from ? who(from) : 'me']); }
  o.position.set(x, y, z); shots.push({ o, def, tgt, onHit, t: 0, mine: casting > 0 });
}
function fallArrow(x, z, delay) {
  tell('f', [x, z, delay]); const o = arrowMesh(1.1); const y = hAt(x, z); o.position.set(x + 2, y + 12, z); o.visible = false; o.lookAt(x, y, z);
  shots.push({ o, def: { arrow: 1, v: 30 }, tgt: { x, z, y, top: 0, fixed: true }, t: -delay });
}
function updateShots(dt) {
  for (let i = shots.length - 1; i >= 0; i--) {
    const sh = shots[i], o = sh.o; sh.t += dt; if (sh.t < 0) continue; o.visible = true;
    const t = sh.tgt, ty = t.fixed ? t.y : (t === player ? player.y + player.jy + 1.2 : t.y + (t.top || 1.5) * 0.6);
    const gone = !t.fixed && t !== player && t.dead;
    const dx = t.x - o.position.x, dy = ty - o.position.y, dz = t.z - o.position.z, d = Math.hypot(dx, dy, dz), step = sh.def.v * dt;
    if (gone || sh.t > 3) { scene.remove(o); shots.splice(i, 1); continue; }
    if (d <= step + (t.fixed ? 0.05 : (t.r || 0.4) * 0.6)) {
      scene.remove(o); shots.splice(i, 1);
      if (sh.def.arrow && t.fixed) burst(t.x, t.y + 0.1, t.z, 0xcbbf9a, 3, 0.6, 1, 0.3, 0.2);
      else if (!sh.def.arrow) burst(o.position.x, o.position.y, o.position.z, sh.def.c, 8, 1.6, 1, 0.4, 0.3);
      if (sh.onHit && !player.dead) sh.mine ? spell(sh.onHit) : sh.onHit();
      continue;
    }
    o.position.x += dx / d * step; o.position.y += dy / d * step; o.position.z += dz / d * step;
    if (sh.def.arrow) o.lookAt(t.x, ty, t.z);
    else if (Math.random() < dt * 30) burst(o.position.x, o.position.y, o.position.z, sh.def.c2, 1, 0.3, 0.2, 0.35, sh.def.s * 0.6);
  }
}
// ---------------- the Gravecaller's skeletons ----------------
const minions = [];
function raiseMinion() {
  if (minions.filter(m => !m.dead).length >= (has('legion') ? 3 : 2) + FX().mincap) { const old = minions.find(m => !m.dead); if (old) crumble(old); }
  const a = player.ry + [-0.9, 0.9, Math.PI][minions.filter(m => !m.dead).length % 3]; let x = player.x + Math.sin(a) * 1.8, z = player.z + Math.cos(a) * 1.8;
  [x, z] = collide(x, z, 0.4); if (deep(x, z)) { x = player.x; z = player.z; }
  const g = castAll(bonewalker()); scene.add(g); const sh = shadow(0.45); scene.add(sh);
  const mn = { minion: true, name: 'Bonewalker', x, z, y: hAt(x, z), ry: player.ry, r: 0.4, top: 1.8, max: Math.round(maxHp() * MINK.hp * (has('sturdy') ? 2 : 1) * (1 + FX().minhp + (evo('raise') ? 0.5 : 0))), g, sh, atkT: 0.8, rise: 0, dead: false, anim: { speed: 0, atk: 0, atkDur: 0.42, cast: 0 } };
  mn.hp = mn.max; minions.push(mn);
  burst(x, mn.y + 0.2, z, 0x7dff9a, 20, 1.2, 2.5, 0.9, 0.35); ringFx(x, mn.y, z, 1.6, 0x7dff9a, 0.6); sfx('raise');
}
function crumble(mn) {
  if (mn.dead) return; mn.dead = true; burst(mn.x, mn.y + 0.8, mn.z, 0xe6dfc8, 14, 2, 2, 0.7, 0.28);
  scene.remove(mn.g); scene.remove(mn.sh);
  for (const m of mobs) if (m.foe === mn) m.foe = null;
}
function dismissMinions() { for (const mn of minions) crumble(mn); minions.length = 0; }
function hurtMinion(mn, d) {
  if (mn.dead) return; mn.hp -= d; floatText('-' + d, mn.x, mn.y + 2, mn.z, 'hurt');
  if (mn.hp <= 0) crumble(mn);
}
function minionTarget(mn) {
  const t = player.tgt; if (hostileAlive(t) && d2(t, player) < 26) return t;
  let best = null, bd = 13;
  for (const m of mobs) { if (m.dead || m.st !== 'chase') continue; const d = d2(m, player); if (d < bd) { bd = d; best = m; } }
  return best;
}
function updateMinions(dt) {
  for (let i = minions.length - 1; i >= 0; i--) {
    const mn = minions[i]; if (mn.dead) { minions.splice(i, 1); continue; }
    mn.anim.atk = Math.max(0, mn.anim.atk - dt); mn.atkT -= dt; mn.rise = Math.min(1, mn.rise + dt * 1.4);
    if (d2(mn, player) > 30) { mn.x = player.x - Math.sin(player.ry) * 1.5; mn.z = player.z - Math.cos(player.ry) * 1.5; }
    let speed = 0; const t = mn.rise < 1 ? null : minionTarget(mn);
    if (t) {
      const d = d2(t, mn), reach = 1.3 + t.r;
      if (d > reach) { speed = 6.4; moveEnt(mn, (t.x - mn.x) / d * speed * dt, (t.z - mn.z) / d * speed * dt, mn.r, true); }
      mn.ry = angLerp(mn.ry, Math.atan2(t.x - mn.x, t.z - mn.z), dt * 10);
      if (d <= reach + 0.2 && mn.atkT <= 0) { mn.atkT = 1.4; mn.anim.atk = mn.anim.atkDur; setTimeout(() => { if (!mn.dead && !t.dead && d2(t, mn) <= reach + 0.8) hitMob(t, has('legion') ? 0.6 : 0.45, false, mn); }, BLOW_MS[0]); }
    } else if (mn.rise >= 1) {
      // follow just behind the Gravecaller
      const k = minions.indexOf(mn) % 3, a = player.ry + Math.PI + [-0.7, 0.7, 0][k], rr = k === 2 ? 3 : 2.2;
      const gx = player.x + Math.sin(a) * rr, gz = player.z + Math.cos(a) * rr, d = Math.hypot(gx - mn.x, gz - mn.z);
      if (d > 0.6) { speed = Math.min(7.2, d * 3); moveEnt(mn, (gx - mn.x) / d * speed * dt, (gz - mn.z) / d * speed * dt, mn.r, true); mn.ry = angLerp(mn.ry, Math.atan2(gx - mn.x, gz - mn.z), dt * 8); }
      else mn.ry = angLerp(mn.ry, player.ry, dt * 3);
    }
    mn.anim.speed = speed;
  }
}
function drinkPotion() {
  if (player.dead || player.potCd > 0) return;
  if (S.pot <= 0) { toast('No potions left. Any town trader sells them.', '', 2200); return; }
  if (player.hp >= maxHp()) { toast('You are already at full health.', '', 1500); return; }
  S.pot--; const h = Math.round(maxHp() * (has('tonic') ? 0.9 : 0.45) * (1 + FX().pot) * (1 + FX().heal)); player.hp = Math.min(maxHp(), player.hp + h); player.potCd = 20; sfx('potion');
  floatText('+' + h, player.x, player.y + 2.2, player.z, 'heal'); burst(player.x, player.y + 1, player.z, 0xff7a8a, 12, 1, 2, 0.8, 0.3); saveSoon();
}
let farMsgT = -9;
function attackButton() {
  if (player.dead) return; if (player.mounted) dismount('fight');
  let t = player.tgt;
  if (t && t.friendly) { goTalk(t); return; }
  if (!hostileAlive(t)) { t = nearestHostile(24); if (!t) { toast('Nothing to fight nearby.', '', 1500); return; } setTarget(t); }
  player.auto = true; player.goal = null;
  if (d2(t, player) - t.r > reach() && now - farMsgT > 2) { farMsgT = now; toast('Too far away. Walk closer to attack.', '', 1500); }
}
function goTalk(n) {
  setTarget(n);
  if (d2(n, player) < 3.6) { talk(n); return; }
  player.goal = { e: n, r: 2.6, then: () => talk(n) }; player.auto = false;
}

// ---------------- interactions ----------------
let interact = null;
function findInteract() {
  if (player.dead) return null;
  for (const n of npcs) if (d2(n, player) < 3.6) return { label: 'Talk', fn: () => talk(n) };
  for (const n of liveNodes) if (n.on && Math.abs(n.x - player.x) < 3 && Math.abs(n.z - player.z) < 3 && d2(n, player) < 2.8) return { label: n.nd.act, fn: () => useNode(n) };
  if (qs('lanterns') === 1) for (const l of W.lanterns) if (l.g.visible && d2(l, player) < 2.8) return { label: 'Pick up', fn: () => pickLantern(l) };
  if (qs('beacon') === 1 && !S.beacon && d2(BEACON, player) < 4.2) return { label: 'Light beacon', fn: lightBeacon };
  return null;
}
function pickLantern(l) { if (S.lant.includes(l.i)) return; S.lant.push(l.i); l.g.visible = false; sfx('pick'); burst(l.x, hAt(l.x, l.z) + 0.6, l.z, 0xffd36a, 16, 1.5, 2, 0.8, 0.3); progress('collect', 'lantern'); refreshMarkers(); saveSoon(); }
function lightBeacon() { S.beacon = 1; W.beaconFire.visible = true; sfx('flash'); bigText('The beacon burns', 'Its light reaches every corner of the vale'); burst(BEACON.x, hAt(BEACON.x, BEACON.z) + 2.5, BEACON.z, 0xffa23a, 40, 3, 6, 1.4, 0.5); progress('use', 'beacon'); saveSoon(); }

// ---------------- input ----------------
let camYaw = 0, camPitch = 0.42, camDist = 10.5, camT = new THREE.Vector3();
const joy = { id: null, ox: 0, oy: 0, x: 0, y: 0 };
const looks = new Map();
let pinch0 = 0, pinchD = 0, lastLook = 0;
const keys = new Set();
const joyEl = $('joy'), joyKnob = joyEl.firstElementChild;
canvas.addEventListener('pointerdown', e => {
  e.preventDefault(); audioInit();
  if (paused || panelOpen) return;
  const touch = e.pointerType !== 'mouse';
  if (touch && e.clientX < innerWidth * 0.42 && joy.id === null && e.clientY > innerHeight * 0.25) {
    joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.x = joy.y = 0;
    joyEl.style.left = e.clientX + 'px'; joyEl.style.top = e.clientY + 'px'; joyEl.classList.add('on'); joyKnob.style.transform = '';
    $('joyhint').hidden = true;
  } else {
    looks.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), moved: 0 });
    if (looks.size === 2) { const [a, b] = [...looks.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); pinchD = camDist; }
  }
  try { canvas.setPointerCapture(e.pointerId); } catch (er) { }
}, { passive: false });
canvas.addEventListener('pointermove', e => {
  if (e.pointerId === joy.id) {
    let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy; const L = Math.hypot(dx, dy), max = 52;
    if (L > max) { joy.ox += dx * (1 - max / L) * 0.5; joy.oy += dy * (1 - max / L) * 0.5; dx = e.clientX - joy.ox; dy = e.clientY - joy.oy; const L2 = Math.hypot(dx, dy); if (L2 > max) { dx *= max / L2; dy *= max / L2; } joyEl.style.left = joy.ox + 'px'; joyEl.style.top = joy.oy + 'px'; }
    joy.x = dx / max; joy.y = dy / max; joyKnob.style.transform = `translate(${dx}px,${dy}px)`;
    return;
  }
  const l = looks.get(e.pointerId); if (!l) return;
  const dx = e.clientX - l.x, dy = e.clientY - l.y; l.x = e.clientX; l.y = e.clientY; l.moved += Math.abs(dx) + Math.abs(dy);
  if (looks.size >= 2) { const [a, b] = [...looks.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0 > 0) camDist = clamp(pinchD * pinch0 / d, 4.5, 18); return; }
  if (e.pointerType === 'mouse' && !(e.buttons & 1) && !(e.buttons & 2)) return;
  camYaw -= dx * 0.0065; camPitch = clamp(camPitch + dy * 0.0045, 0.08, 1.25); lastLook = performance.now();
});
function endPointer(e) {
  if (e.pointerId === joy.id) { joy.id = null; joy.x = joy.y = 0; joyEl.classList.remove('on'); return; }
  const l = looks.get(e.pointerId); if (!l) return; looks.delete(e.pointerId);
  if (e.type === 'pointerup' && l.moved < 14 && performance.now() - l.t < 400 && looks.size === 0) pick(e.clientX, e.clientY);
  if (looks.size < 2) pinch0 = 0;
}
canvas.addEventListener('pointerup', endPointer); canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', e => { e.preventDefault(); camDist = clamp(camDist * (1 + Math.sign(e.deltaY) * 0.1), 4.5, 18); }, { passive: false });
canvas.addEventListener('contextmenu', e => e.preventDefault());
function pick(cx, cy) {
  let best = null, bd = 1e9;
  const cands = [...npcs, ...mobs.filter(m => !m.dead)];
  for (const e of cands) {
    const dd = d2(e, player); if (dd > 60) continue;
    v3.set(e.x, e.y + (e.top || 1.5) * 0.55, e.z).project(camera); if (v3.z > 1) continue;
    const sx = (v3.x + 1) / 2 * innerWidth, sy = (1 - v3.y) / 2 * innerHeight;
    const rad = clamp(900 / Math.max(dd, 1) * (e.r || 0.5), 28, 120), d = Math.hypot(sx - cx, sy - cy);
    if (d < rad && d < bd) { bd = d; best = e; }
  }
  if (!best) return;
  sfx('ui');
  if (best.friendly) { goTalk(best); return; }
  setTarget(best);
}
addEventListener('keydown', e => {
  if (panelOpen || e.metaKey || e.ctrlKey) return;
  const k = e.key.toLowerCase(); keys.add(k); audioInit();
  if (k === 'tab') { e.preventDefault(); const n = nearestHostile(30); if (n) setTarget(n); }
  else if (k === ' ') { e.preventDefault(); if (!e.repeat) jump(); }
  else if (k === 'r' || k === 'enter') { e.preventDefault(); attackButton(); }
  else if ('1234'.includes(k) && k.length === 1) useAbility(+k - 1);
  else if (k === 'q') drinkPotion();
  else if (k === 'e' || k === 'f') { if (interact) interact.fn(); }
  else if (k === 'm') openBigMap();
  else if (k === 'b' || k === 'i') openBag(false);
  else if (k === 'l') { renderLog(); openSheet('log'); }
});
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
addEventListener('blur', () => { keys.clear(); joy.id = null; joy.x = joy.y = 0; joyEl.classList.remove('on'); looks.clear(); });

function hold(el, fn) { el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); audioInit(); el.classList.add('press'); fn(); }); const up = () => el.classList.remove('press'); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', up); el.addEventListener('click', e => { if (e.detail === 0) fn(); }); }
hold($('a0'), attackButton);
// ability buttons: quick tap casts the button's spell; hold (or drag) then swipe casts one of 4 more
const FLICK_HOLD = 220, FLICK_TAP = 300, FLICK_DIST = 24, FLICK_R = 66;
const flickEl = document.createElement('div'); flickEl.id = 'flick'; flickEl.hidden = true;
flickEl.innerHTML = '<div class="fcap"></div><i class="fc"></i>' + [0, 1, 2, 3].map(d => `<b class="fp" data-d="${d}"><span class="fi"></span><em></em><small>${DIRA[d]}</small></b>`).join('');
document.body.appendChild(flickEl);
let fl = null;
const flickDir = (dx, dy) => Math.hypot(dx, dy) < FLICK_DIST ? -1 : Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0);
function flickCd(A) { flickEl.querySelectorAll('.fp').forEach((p, d) => { const ab = A[slotOf(fl.b, d)], cd = ab ? player.cdm[ab.id] || 0 : 0; p.style.setProperty('--cd', ab ? cd / ab.cd : 0); const tx = cd > 0 ? String(Math.ceil(cd)) : ''; const em = p.querySelector('em'); if (em.textContent !== tx) em.textContent = tx; }); }
function flickShow() {
  const A = AB(), ab = fl.dir >= 0 ? A[slotOf(fl.b, fl.dir)] : null;
  flickEl.querySelectorAll('.fp').forEach((p, d) => p.classList.toggle('hot', d === fl.dir));
  flickEl.querySelector('.fcap').innerHTML = fl.dir < 0 ? 'Swipe to cast · let go here to cancel' : `${DIRA[fl.dir]} ${ab ? esc(ab.name) : 'Empty'}`;
}
function flickOpen() {
  if (!fl || fl.open) return; fl.open = true;
  const A = AB(), r = fl.el.getBoundingClientRect(), W = innerWidth, Hh = innerHeight, m = FLICK_R + 32;
  const cx = clamp(r.left + r.width / 2, m, W - m), cy = clamp(r.top + r.height / 2, m + 22, Hh - m);
  flickEl.style.left = cx + 'px'; flickEl.style.top = cy + 'px';
  flickEl.querySelectorAll('.fp').forEach((p, d) => { const ab = A[slotOf(fl.b, d)]; p.querySelector('.fi').innerHTML = ab ? tIcon(ab.id) : ICON.empty; p.classList.toggle('empty', !ab); });
  flickCd(A); flickShow(); flickEl.hidden = false; fl.el.classList.add('flk'); document.body.classList.add('flon');
}
function flickEnd(go, ts, ux, uy) {
  const f = fl; if (!f) return; if (ux != null) f.dir = flickDir(ux - f.x0, uy - f.y0); fl = null; clearTimeout(f.tm); f.el.classList.remove('press', 'flk'); flickEl.hidden = true; document.body.classList.remove('flon');
  if (!go) return;
  // a quick tap is judged by when the finger went down and up, so a slow frame can't turn it into a hold
  if (f.dir >= 0) useAbility(slotOf(f.b, f.dir)); else if (!f.open || (ts != null && ts - f.t0 < FLICK_TAP)) useAbility(f.b);
}
[1, 2, 3, 4].forEach(i => {
  const el = $('a' + i), b = i - 1;
  el.insertAdjacentHTML('beforeend', [0, 1, 2, 3].map(d => `<span class="fk k${d}"></span>`).join(''));
  el.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation(); audioInit(); if (fl) return;
    el.classList.add('press'); try { el.setPointerCapture(e.pointerId); } catch (_) {}
    fl = { b, el, pid: e.pointerId, x0: e.clientX, y0: e.clientY, t0: e.timeStamp, open: false, dir: -1 };
    fl.tm = setTimeout(() => { if (fl && fl.b === b) flickOpen(); }, FLICK_HOLD);
  });
  el.addEventListener('pointermove', e => {
    if (!fl || fl.pid !== e.pointerId) return;
    const d = flickDir(e.clientX - fl.x0, e.clientY - fl.y0); if (d === fl.dir) return;
    fl.dir = d; if (d >= 0 && !fl.open) flickOpen(); if (fl.open) { flickShow(); if (d >= 0) sfx('ui'); }
  });
  el.addEventListener('pointerup', e => { if (fl && fl.pid === e.pointerId) flickEnd(true, e.timeStamp, e.clientX, e.clientY); });
  el.addEventListener('pointercancel', e => { if (fl && fl.pid === e.pointerId) flickEnd(false); });
  el.addEventListener('lostpointercapture', e => { if (fl && fl.pid === e.pointerId) setTimeout(() => { if (fl && fl.pid === e.pointerId) flickEnd(false); }, 0); });
  el.addEventListener('click', e => { if (e.detail === 0) useAbility(b); });
});
hold($('pot'), drinkPotion);
hold($('jump'), jump);
$('mountB').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (player.mounted) { player.autoRe = false; dismount(''); } else mountUp(); });
hold($('act'), () => interact && interact.fn());
// Dec 25: desktop mode (PC layout, mouse and keyboard) lives in desktop.js; these are the game functions it uses
initDesktop({
  canvas,
  look(dx, dy) { camYaw -= dx * 0.0065; camPitch = clamp(camPitch + dy * 0.0045, 0.08, 1.25); lastLook = performance.now(); },
  busy: () => !!(paused || panelOpen), panel: () => panelOpen,
  slots: () => AB(), icon: id => tIcon(id), emptyIcon: () => ICON.empty, cooldown: id => player.cdm[id] || 0,
  cast: i => useAbility(i), attack: attackButton, potion: drinkPotion,
  toggleMount: () => { if (player.mounted) { player.autoRe = false; dismount(''); } else mountUp(); },
  rightClick(x, y) { pick(x, y); const t = player.tgt; if (t && !t.friendly && !t.dead) attackButton(); }, /* a quick right click attacks a creature, or talks to a villager */
  openTalents: openTal, openHelp: () => openSheet('how'), openMenu: () => $('bMenu').click(), close: closeSheets,
  toast, audio: audioInit,
});
$('bBag').onclick = () => openBag(false);
$('bLog').onclick = () => { renderLog(); openSheet('log'); };
$('bMenu').onclick = () => { $('menuSub').textContent = `Level ${S.lvl} · ${S.gold} gold · ${QUESTS.filter(q => qs(q.id) === 2).length} of ${qCount()} quests done`; openSheet('menu'); };
mm.addEventListener('click', openBigMap);
$('bMap').onclick = openBigMap;
{ // Dec 24: drag to move the big map, pinch or scroll to zoom
  const cv = $('bigmap'), pts = new Map(); let last = null;
  const frac = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  const spread = () => { const [a, b] = [...pts.values()]; return [Math.hypot(a.x - b.x, a.y - b.y), (a.x + b.x) / 2, (a.y + b.y) / 2]; };
  cv.addEventListener('pointerdown', e => { if (!BM) return; cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); last = pts.size === 2 ? spread() : null; e.preventDefault(); });
  cv.addEventListener('pointermove', e => { const p0 = pts.get(e.pointerId); if (!p0 || !BM) return; e.preventDefault();
    if (pts.size === 1) { const w = cv.getBoundingClientRect().width, dx = e.clientX - p0.x, dy = e.clientY - p0.y; BM.cx -= dx / w * BM.R * 2; BM.cz -= dy / w * BM.R * 2; p0.x = e.clientX; p0.y = e.clientY; bmClamp(); drawBigMap(); return; }
    p0.x = e.clientX; p0.y = e.clientY; if (pts.size !== 2) return; const n2 = spread(); if (last && n2[0] > 8) { const r = cv.getBoundingClientRect(); bmZoom(last[0] / n2[0], (n2[1] - r.left) / r.width, (n2[2] - r.top) / r.height); } last = n2; });
  const up = e => { pts.delete(e.pointerId); last = pts.size === 2 ? spread() : null; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { if (!BM) return; e.preventDefault(); const [fx, fy] = frac(e); bmZoom(Math.exp(e.deltaY * 0.0015), fx, fy); }, { passive: false });
  cv.addEventListener('dblclick', e => { const [fx, fy] = frac(e); bmZoom(0.5, fx, fy); });
  $('bmOut').onclick = () => bmZoom(1.6); $('bmIn').onclick = () => bmZoom(1 / 1.6); $('bmMe').onclick = bmCenter;
  $('bmAll').onclick = () => { if (!BM) bmReset(); BM.R = 1e9; bmClamp(); const L = bmLimits(); BM.cx = (L.x0 + L.x1) / 2; BM.cz = (L.z0 + L.z1) / 2; drawBigMap(); };
}
$('bHow').onclick = () => openSheet('how'); $('bHow2').onclick = () => openSheet('how');
const soundLabel = () => { $('bSound').textContent = 'Sound: ' + (S.opt.mute ? 'off' : 'on'); };
$('bSound').onclick = () => { S.opt.mute = S.opt.mute ? 0 : 1; if (master) master.gain.value = S.opt.mute ? 0 : 0.5; setMuted(S.opt.mute); soundLabel(); saveSoon(); };
const GFX = ['auto', 'sharp', 'fast'];
const gfxLabel = () => { $('bQual').textContent = 'Graphics: ' + GFX[S.opt.gfx]; };
$('bQual').onclick = () => { S.opt.gfx = (S.opt.gfx + 1) % 3; pr = S.opt.gfx === 2 ? 1 : topPr(); renderer.setPixelRatio(pr); resize(); applyGfx(); gfxLabel(); saveSoon(); };
// Dec 29: the game runs at the speed of the screen it is on (60, 90, 120...). pace.js finds that speed and gives up looks only where that buys frames
let farW = 1, grassW = 1; // how far the land and the grass should reach
let paceG = null, fpsG = null, warmG = null, beatN = 0, shK = 2, miniT = 0, paceT = 0;
function applyGfx() { const fast = S.opt.gfx === 2; shadowsOn = null; setShadows(!fast); W.grass.visible = !fast; motes.visible = !fast; clouds.visible = true; if (S.opt.gfx) { farW = fast ? 1 : PC ? 1.7 : 1.35; grassW = fast ? 1 : PC ? 1.9 : 1.4; shK = fast ? 2 : PC ? 3 : 2.5; reachShadows(shK); } if (paceG) paceG.auto(S.opt.gfx === 0); }
$('bStuck').onclick = () => { if (player.inCombat) { toast('Not while you are fighting.', 'r', 1800); return; } const sh = nearShrine(); player.x = sh.x; player.z = sh.z; closeSheets(); saveSoon(); };
const goBack = () => { persist(); if (EMBED) { try { window.parent.postMessage({ type: 'lr-back' }, location.origin === 'null' ? '*' : location.origin); } catch (e) { } } else location.href = './'; };
$('bBack').onclick = () => { closeSheets(); goBack(); };
let resetArm = false;
$('bReset').onclick = () => {
  if (!resetArm) { resetArm = true; $('bReset').textContent = 'Tap again to erase this hero'; return; }
  const keep = { opt: S.opt, alts: S.alts, tut: S.tut, reset: S.reset, t: S.t + 1, app: S.app };
  S = Object.assign(fresh(S.hero), keep); applyState(); closeSheets(); persist(); toast(H().name + ' starts over in Hollowmere, with every quest fresh.', 'q');
};

// ---------------- state apply ----------------
function applyState() { { let x = S.x, z = S.z; for (let i = 0; i < 4; i++) [x, z] = collide(x, z, 0.45); const d = Math.hypot(x - S.x, z - S.z); if (d > 0.05 && d < 6) { S.x = x; S.z = z; } } // a hero saved inside something that was built there later wakes beside it
  player.x = S.x; player.z = S.z; player.ry = S.ry; player.hp = S.hp > 0 ? Math.min(S.hp, maxHp()) : maxHp(); player.dead = false; player.tgt = null; player.auto = false; player.goal = null; player.cdm = {};
  for (const m of mobs) if (m.st === 'chase') { m.st = 'idle'; m.x = m.sx; m.z = m.sz; m.hp = m.max; }
  dismissMinions(); for (const sh of shots) scene.remove(sh.o); shots.length = 0; for (const m of mobs) { m.foe = null; m.dot = null; }
  rebuildHero(); setClassButtons(); refreshMarkers(); updateBagBadge(); soundLabel(); gfxLabel();
  pr = S.opt.gfx === 2 ? 1 : topPr(); renderer.setPixelRatio(pr); resize(); applyGfx();
  camYaw = player.ry + Math.PI;
  $('pname').textContent = S.app ? S.app.nm : playerName || H().name; updateTalBadge();
}

// ---------------- heroes: buttons, switching, the select screen ----------------
const SV = b => `<svg viewBox="0 0 32 32">${b}</svg>`;
const ICON = {
  staff: SV('<path d="M5 29L21 13" stroke="#8a6a46" stroke-width="3.2" stroke-linecap="round"/><circle cx="24" cy="9" r="6.2" fill="#e6dfc8" stroke="#8a8270" stroke-width="1"/><circle cx="21.8" cy="8.6" r="1.6" fill="#2fd06a"/><circle cx="26.2" cy="8.6" r="1.6" fill="#2fd06a"/><path d="M22 12.6h4" stroke="#6a6250" stroke-width="1.2"/><circle cx="24" cy="2.6" r="1.6" fill="#7dff9a"/>'),
  bow: SV('<path d="M10 3c11 4 11 22 0 26" fill="none" stroke="#c48a4a" stroke-width="3" stroke-linecap="round"/><path d="M10 3v26" stroke="#eae2c8" stroke-width="1"/><path d="M5 16h21" stroke="#dfe7ee" stroke-width="2"/><path d="M29 16l-5-3.2v6.4z" fill="#dfe7ee"/><path d="M6 16l-3-3M6 16l-3 3" stroke="#e05a4a" stroke-width="2" stroke-linecap="round"/>'),
  raise: SV('<path d="M3 28h26" stroke="#6a8a5a" stroke-width="2.5" stroke-linecap="round"/><path d="M16 4c-6 0-9 4-9 8.5 0 3 2 4.5 3.2 5.3V23h11.6v-5.2c1.2-.8 3.2-2.3 3.2-5.3C25 8 22 4 16 4z" fill="#e6dfc8"/><circle cx="12.4" cy="12.6" r="2.4" fill="#2fd06a"/><circle cx="19.6" cy="12.6" r="2.4" fill="#2fd06a"/><path d="M13 23v-3M16 23v-3M19 23v-3" stroke="#6a6250" stroke-width="1.3"/>'),
  curse: SV('<path d="M16 3c4 7 9.5 11 9.5 17a9.5 9.5 0 0 1-19 0C6.5 14 12 10 16 3z" fill="#8a4ad8"/><path d="M12 20c0-3.2 3.2-4.4 5.2-3.2s2 4.4-.2 5.2" fill="none" stroke="#efdcff" stroke-width="2" stroke-linecap="round"/>'),
  drain: SV('<circle cx="8" cy="16" r="5.5" fill="#7d4ab8"/><path d="M14 14c4-6 10-6 14-1" fill="none" stroke="#7dff9a" stroke-width="2.6" stroke-linecap="round"/><path d="M28.6 12.2l-.6 5.6-4.6-3.2z" fill="#7dff9a"/><path d="M28 19c-3 5-9 6-13 3" fill="none" stroke="#c8a0ff" stroke-width="2" stroke-linecap="round"/><path d="M14.6 23.8l.2-4.8 4 2.8z" fill="#c8a0ff"/>'),
  wail: SV('<path d="M16 8c-4.5 0-7 3-7 6.5 0 2.4 1.5 3.6 2.4 4.2V22h9.2v-3.3c.9-.6 2.4-1.8 2.4-4.2C23 11 20.5 8 16 8z" fill="#e6dfc8"/><circle cx="13.3" cy="14.6" r="1.8" fill="#9a5aff"/><circle cx="18.7" cy="14.6" r="1.8" fill="#9a5aff"/><ellipse cx="16" cy="19.6" rx="1.4" ry="1.8" fill="#3a2a4a"/><path d="M5 9a13 13 0 0 0 0 14M27 9a13 13 0 0 1 0 14M2 6a17 17 0 0 0 0 20M30 6a17 17 0 0 1 0 20" fill="none" stroke="#b07aff" stroke-width="1.8" stroke-linecap="round"/>'),
  pierce: SV('<path d="M3 16h22" stroke="#e8d2a8" stroke-width="3" stroke-linecap="round"/><path d="M30 16l-7-4.6v9.2z" fill="#dfe7ee"/><path d="M5 16l-3-4M5 16l-3 4" stroke="#e05a4a" stroke-width="2.4" stroke-linecap="round"/><path d="M8 9h9M10 23h9" stroke="#9fdcff" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>'),
  volley: SV('<g stroke="#e8d2a8" stroke-width="2" stroke-linecap="round"><path d="M8 3v17M16 2v20M24 3v17"/></g><g fill="#dfe7ee"><path d="M8 25l-2.6-5h5.2zM16 27l-2.6-5h5.2zM24 25l-2.6-5h5.2z"/></g><path d="M4 29h24" stroke="#9fdcff" stroke-width="2" stroke-linecap="round" opacity=".7"/>'),
  salve: SV('<path d="M7 25C5 13 14 5 27 5c0 13-8 22-20 20z" fill="#6acf4a"/><path d="M7 25L21 11" stroke="#2f7a2a" stroke-width="1.6"/><path d="M16 14v8M12 18h8" stroke="#f0ffe8" stroke-width="2.6" stroke-linecap="round"/>'),
  tangle: SV('<g fill="none" stroke="#6adf5a" stroke-width="2.6" stroke-linecap="round"><path d="M4 28c3-8 9-8 7-14s6-8 6-11"/><path d="M28 28c-3-8-9-7-8-13s-5-8-4-12"/><path d="M9 21c4 1 6-2 10 0s5 2 7 0"/></g><circle cx="17" cy="3.5" r="2" fill="#a8ff8a"/><circle cx="16" cy="3" r="1.6" fill="#a8ff8a"/>'),
};
for (const [id, k] of [['a0', 'sword'], ['a1', 'cleave'], ['a2', 'dash'], ['a3', 'mend'], ['a4', 'flash']]) ICON[k] = $(id).querySelector('svg').outerHTML;
Object.assign(ICON, {
  bash: SV('<path d="M16 3l11 4v8c0 7-5 11.5-11 14C10 26.5 5 22 5 15V7z" fill="#7a8aa0" stroke="#dfe7ee" stroke-width="1.6"/><path d="M16 8v15M10 14h12" stroke="#ffd27a" stroke-width="2.2" stroke-linecap="round"/><path d="M28 4l3-2M29 9h3M27 1l1-1" stroke="#fff3a0" stroke-width="1.6" stroke-linecap="round"/>'),
  resolve: SV('<path d="M7 27V12l9-8 9 8v15z" fill="#8a8f9a" stroke="#dfe7ee" stroke-width="1.4"/><path d="M16 12v10M11 17h10" stroke="#7dff86" stroke-width="2.8" stroke-linecap="round"/>'),
  riposte: SV('<path d="M5 27L23 9" stroke="#dfe7ee" stroke-width="3" stroke-linecap="round"/><path d="M27 27L9 9" stroke="#c8ccd2" stroke-width="3" stroke-linecap="round"/><path d="M20 6l6 0 0 6M12 6H6v6" fill="none" stroke="#ffd27a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
  focus: SV('<circle cx="16" cy="16" r="11" fill="none" stroke="#ffd27a" stroke-width="2"/><circle cx="16" cy="16" r="6" fill="none" stroke="#ffd27a" stroke-width="2"/><circle cx="16" cy="16" r="2.2" fill="#e0504a"/><path d="M16 1v6M16 25v6M1 16h6M25 16h6" stroke="#fff3a0" stroke-width="1.8" stroke-linecap="round"/>'),
  whirl: SV('<path d="M16 16m-11 0a11 11 0 1 0 22 0" fill="none" stroke="#fff0c0" stroke-width="2" stroke-dasharray="3 3"/><path d="M16 16L28 7" stroke="#dfe7ee" stroke-width="3" stroke-linecap="round"/><path d="M16 16L4 25" stroke="#dfe7ee" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="16" r="2.6" fill="#c48a4a"/>'),
  tonic: SV('<path d="M12 4h8v4l4 6v12a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3V14l4-6z" fill="#e0504a" stroke="#ffd0c8" stroke-width="1.4"/><path d="M8 17h16" stroke="#ffd0c8" stroke-width="1.2"/><path d="M16 19v7M12.5 22.5h7" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M27 4v6M24 7h6" stroke="#7dff86" stroke-width="2" stroke-linecap="round"/>'),
  shadow: SV('<path d="M4 28L18 14" stroke="#8a6a46" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="10" r="7" fill="#5a2a8a"/><circle cx="22" cy="10" r="3.4" fill="#b070ff"/><path d="M27 4l3-2M29 12h3" stroke="#c8a0ff" stroke-width="1.8" stroke-linecap="round"/>'),
  rot: SV('<path d="M16 4c4 7 9.5 11 9.5 17a9.5 9.5 0 0 1-19 0C6.5 15 12 11 16 4z" fill="#4a7a2a"/><circle cx="13" cy="20" r="2.2" fill="#b070ff"/><circle cx="19" cy="23" r="1.6" fill="#b070ff"/><circle cx="18" cy="16" r="1.3" fill="#b070ff"/>'),
  bonearmor: SV('<path d="M16 3c-6 2-10 2-12 2v9c0 8 6 13 12 15 6-2 12-7 12-15V5c-2 0-6 0-12-2z" fill="#e6dfc8" stroke="#8a8270" stroke-width="1.4"/><path d="M10 12h12M10 17h12M11 22h10" stroke="#8a8270" stroke-width="1.8" stroke-linecap="round"/>'),
  sturdy: SV('<path d="M7 10a3 3 0 1 1 4-3l10 10a3 3 0 1 1 3 4 3 3 0 1 1-4 3L10 14a3 3 0 1 1-3-4z" fill="#e6dfc8" stroke="#8a8270" stroke-width="1.2"/><path d="M23 3v7M19.5 6.5h7" stroke="#7dff86" stroke-width="2.2" stroke-linecap="round"/>'),
  boneburst: SV('<circle cx="16" cy="16" r="5" fill="#7dff9a"/><g stroke="#e6dfc8" stroke-width="2.6" stroke-linecap="round"><path d="M16 2v6M16 24v6M2 16h6M24 16h6M6 6l4 4M22 22l4 4M26 6l-4 4M10 22l-4 4"/></g>'),
  undying: SV('<path d="M16 4c-6 0-9 4-9 8.5 0 3 2 4.5 3.2 5.3V23h11.6v-5.2c1.2-.8 3.2-2.3 3.2-5.3C25 8 22 4 16 4z" fill="#e6dfc8"/><circle cx="12.4" cy="12.6" r="2.4" fill="#2a2a3a"/><circle cx="19.6" cy="12.6" r="2.4" fill="#2a2a3a"/><path d="M5 28c3-3 6 0 11-3s8 0 11 3" fill="none" stroke="#7dff9a" stroke-width="2.4" stroke-linecap="round"/>'),
  snare: SV('<path d="M3 13h18" stroke="#e8d2a8" stroke-width="2.6" stroke-linecap="round"/><path d="M26 13l-6-4v8z" fill="#dfe7ee"/><g fill="none" stroke="#6adf5a" stroke-width="2.2" stroke-linecap="round"><path d="M6 29c2-5 6-6 6-10"/><path d="M26 29c-2-5-6-6-6-10"/><path d="M10 24c4 2 8 2 12 0"/></g>'),
  longdraw: SV('<path d="M7 3c12 4 12 22 0 26" fill="none" stroke="#c48a4a" stroke-width="3" stroke-linecap="round"/><path d="M7 3L2 16l5 13" fill="none" stroke="#eae2c8" stroke-width="1"/><path d="M14 16h15" stroke="#9fdcff" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 2.4"/><path d="M31 16l-4-3v6z" fill="#9fdcff"/>'),
  quick: SV('<path d="M4 9h16M7 16h20M4 23h16" stroke="#9fdcff" stroke-width="2.2" stroke-linecap="round"/><path d="M22 6l7 3-7 3zM28 13l3 3-3 3zM22 20l7 3-7 3z" fill="#dfe7ee"/>'),
  evade: SV('<path d="M12 6a3 3 0 1 1 0 .1M10 11l-3 8 4 1 1 8M10 13l6 3 4-3M8 19l-4 5" fill="none" stroke="#e8d2a8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 22h12M20 26h8" stroke="#9fdcff" stroke-width="2" stroke-linecap="round" opacity=".8"/>'),
  wildfire: SV('<path d="M3 23L19 9" stroke="#e8d2a8" stroke-width="2.6" stroke-linecap="round"/><path d="M24 4c2 4 6 5 6 10a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 4 1-2 1-4 1-7z" fill="#ff8a3a"/><path d="M24 12c1 1.5 2.5 2 2.5 4a2.5 2.5 0 0 1-5 0c0-1.2 1-2 2.5-4z" fill="#ffd75e"/>'),
  trailwise: SV('<path d="M3 28c6-3 8-10 13-12s10 1 13-4" fill="none" stroke="#c4a46a" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 3"/><path d="M9 8C7 4 11 2 13 5c1-4 6-3 5 1 3 0 3 4 0 5H9C6 11 6 8 9 8z" fill="#6acf4a"/><path d="M24 20v7M20.5 23.5h7" stroke="#7dff86" stroke-width="2.2" stroke-linecap="round"/>'),
  stout: SV('<path d="M16 29S3 20.5 3 11.5a7 7 0 0 1 13-3.6 7 7 0 0 1 13 3.6C29 20.5 16 29 16 29z" fill="#e0504a" stroke="#ffd27a" stroke-width="1.6"/><path d="M10 12.5a4 4 0 0 1 4-3.5" stroke="#ffc0b0" stroke-width="2" stroke-linecap="round" fill="none"/>'),
  bulwark: SV('<path d="M16 2l12 4v9c0 8-6 13-12 15C10 28 4 23 4 15V6z" fill="#3e6b8a" stroke="#ffd27a" stroke-width="1.8"/><path d="M16 7v19M9 14h14" stroke="#cfe3f2" stroke-width="2.4" stroke-linecap="round"/>'),
  legion: SV('<g fill="#e6dfc8"><path d="M9 5c-3.2 0-5 2.2-5 4.6 0 1.6 1 2.4 1.7 2.8V15h6.6v-2.6c.7-.4 1.7-1.2 1.7-2.8C14 7.2 12.2 5 9 5z"/><path d="M23 5c-3.2 0-5 2.2-5 4.6 0 1.6 1 2.4 1.7 2.8V15h6.6v-2.6c.7-.4 1.7-1.2 1.7-2.8C28 7.2 26.2 5 23 5z"/><path d="M16 14c-3.6 0-5.6 2.4-5.6 5.2 0 1.8 1.1 2.7 1.9 3.1V26h7.4v-3.7c.8-.4 1.9-1.3 1.9-3.1 0-2.8-2-5.2-5.6-5.2z"/></g><g fill="#2fd06a"><circle cx="7.2" cy="9.6" r="1.2"/><circle cx="10.8" cy="9.6" r="1.2"/><circle cx="21.2" cy="9.6" r="1.2"/><circle cx="24.8" cy="9.6" r="1.2"/><circle cx="13.8" cy="19.4" r="1.5"/><circle cx="18.2" cy="19.4" r="1.5"/></g>'),
  hunger: SV('<path d="M16 3c-6 0-9.5 4.2-9.5 9 0 3.2 2 4.8 3.4 5.6V23h12.2v-5.4c1.4-.8 3.4-2.4 3.4-5.6 0-4.8-3.5-9-9.5-9z" fill="#c8d8c0"/><circle cx="12.4" cy="12.4" r="2.4" fill="#1a2a1a"/><circle cx="19.6" cy="12.4" r="2.4" fill="#1a2a1a"/><path d="M16 31s-5-3.2-5-6.4a2.6 2.6 0 0 1 5-1 2.6 2.6 0 0 1 5 1C21 27.8 16 31 16 31z" fill="#58d36a"/>'),
  keen: SV('<path d="M2 16s5.5-9 14-9 14 9 14 9-5.5 9-14 9S2 16 2 16z" fill="#efe0b5" stroke="#8a6a2c" stroke-width="1.4"/><circle cx="16" cy="16" r="5.4" fill="#4a8a3a"/><circle cx="16" cy="16" r="2.4" fill="#10180c"/><circle cx="14.4" cy="14.4" r="1" fill="#fff"/>'),
  fleet: SV('<path d="M9 7h7l1 11 9 4v4H7z" fill="#a87a4a" stroke="#f2d79b" stroke-width="1.2" stroke-linejoin="round"/><path d="M16 9c4-5 10-6 14-4-3 1-6 3-8 6M16 13c4-3 9-3 12-1-3 .4-6 1.6-8 3.4" fill="#e8f4ff" stroke="#9fdcff" stroke-width="1"/><path d="M1 21h5M2 25h4" stroke="#9fdcff" stroke-width="2" stroke-linecap="round"/>'),
  lantern: SV('<path d="M16 2v3" stroke="#c9a45e" stroke-width="2" stroke-linecap="round"/><path d="M11 6h10l-1 3H12z" fill="#4a3a2a"/><path d="M11 9h10v14a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3z" fill="#ffb04a" stroke="#c9a45e" stroke-width="1.6"/><path d="M16 12c2 3 3 5 3 7a3 3 0 0 1-6 0c0-2 1-4 3-7z" fill="#fff0a0"/><path d="M10 26h12" stroke="#4a3a2a" stroke-width="2.4" stroke-linecap="round"/><g stroke="#ff9a3a" stroke-width="1.6" stroke-linecap="round"><path d="M5 12l2 1M4 18h2.5M27 12l-2 1M28 18h-2.5"/></g>'),
  emberblade: SV('<path d="M6 26L22 10" stroke="#f0d8b0" stroke-width="3.4" stroke-linecap="round"/><path d="M4 22l6 6M3 29l3-3" stroke="#c9a45e" stroke-width="2.4" stroke-linecap="round"/><path d="M24 2c2 4 6 5 6 10a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 4 1-2 1-4 1-7z" fill="#ff8a3a"/><path d="M24 9c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1.5 1-2.5 3-5z" fill="#fff0a0"/>'),
  sunfall: SV('<circle cx="16" cy="9" r="6" fill="#ffb04a"/><circle cx="16" cy="9" r="3" fill="#fff0a0"/><g stroke="#ff7a2a" stroke-width="2.4" stroke-linecap="round"><path d="M8 18l-2 6M16 18v8M24 18l2 6"/></g><path d="M4 29h24" stroke="#ff9a3a" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 2"/>'),
  empty: SV('<circle cx="16" cy="16" r="11" fill="none" stroke="#bca46a" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M16 11v10M11 16h10" stroke="#bca46a" stroke-width="2" stroke-linecap="round"/>'),
  star: SV('<path d="M16 2.5l4 8.6 9.3 1.1-6.9 6.4 1.9 9.2L16 23.2l-8.3 4.6 1.9-9.2-6.9-6.4 9.3-1.1z" fill="#f2c35b" stroke="#fff0c0" stroke-width="1.2" stroke-linejoin="round"/>'),
});
const MAINICON = { valor: 'sword', grave: 'staff', thorn: 'bow', ember: 'sword' };
let shownSig = '';
function setClassButtons() {
  const mt = mainTree(), sig = mt + '|' + S.bar.join(',') + '|' + JSON.stringify(S.evo); if (shownSig === sig) return; shownSig = sig;
  const sw = (el, html) => { const o = el.querySelector('svg'); if (o) o.outerHTML = html; else el.insertAdjacentHTML('afterbegin', html); };
  sw($('a0'), ICON[MAINICON[mt]]); $('a0').setAttribute('aria-label', mt === 'valor' || mt === 'ember' ? 'Attack' : mt === 'thorn' ? 'Shoot' : 'Cast a shadow bolt');
  const A = AB(); A.slice(0, 4).forEach((ab, i) => { const el = $('a' + (i + 1)); sw(el, ab ? tIcon(ab.id) : ICON.empty); el.setAttribute('aria-label', (ab ? ab.name : 'Empty ability button') + DIRS.map((dn, d) => { const f = A[slotOf(i, d)]; return f ? `, swipe ${dn} for ${f.name}` : ''; }).join('')); el.querySelectorAll('.fk').forEach((k, d) => k.classList.toggle('on', !!A[slotOf(i, d)])); });
}
function updateTalBadge() { const f = ptsFree() + evoFree(); $('talN').textContent = f ? String(f) : ''; $('talN').hidden = !f; $('bTal').classList.toggle('glow', f > 0); }

// ---------------- talents ----------------
let talTree = 'valor', talSel = null, talResetArm = false;
function openTal() { talTree = evoFree() && !ptsFree() ? 'evo' : S.tal.length ? mainTree() : H().lean; talSel = null; openSheet('tal'); renderTal(); }
function afterTalents(before) {
  S.t++; saveSoon(); updateTalBadge(); setClassButtons();
  const mt = mainTree(); if (mt !== heroTree) { rebuildHero(); if (before) toast(`${H().name} now fights with ${TREES[mt].weapon.toLowerCase()}.`, 'q', 3000); }
  player.hp = Math.min(player.hp, maxHp());
}
function learn(id) {
  if (!canLearn(id)) return false;
  S.tal.push(id); sfx('level');
  const T = TALENTS[id];
  if (!T.passive && !S.bar.includes(id)) { const e = S.bar.indexOf(null); if (e >= 0) { S.bar[e] = id; if (e >= 4) toast(desk.pc ? `${esc(T.name)} is on key ${keyLabel(e)}.` : `${esc(T.name)} is on button ${((e - 4) >> 2) + 1}: hold it and swipe ${DIRS[(e - 4) & 3]}.`, 'q', 4500); } }
  afterTalents(true); return true;
}
function setBar(i, id) {
  if (!has(id) || TALENTS[id].passive || !(i >= 0 && i < NSLOT)) return false;
  const j = S.bar.indexOf(id), old = S.bar[i]; S.bar[i] = id; if (j >= 0 && j !== i) S.bar[j] = old;
  S.t++; saveSoon(); setClassButtons(); return true;
}
function resetTalents() {
  S.tal = []; S.evo = {}; S.bar = Array(NSLOT).fill(null); player.cdm = {}; dismissMinions(); afterTalents(false);
}
function evolveSkill(id) {
  if (!canEvolve(id)) return false;
  S.evo[id] = evo(id) + 1; sfx('level'); burst(player.x, player.y + 1, player.z, 0xffd36a, 24, 1.5, 4, 1, 0.4); ringFx(player.x, player.y, player.z, 3.5, 0xffd36a, 0.8);
  toast(`${EVOLVE[id].name || TALENTS[id].name} evolved into <b>${EVOLVE[id].st[evo(id) - 1].name}</b>.`, 'q', 3500);
  afterTalents(false); return true;
}
function renderEvo() {
  const free = evoFree(), got = Math.floor(S.lvl / EVO_EVERY), next = (got + 1) * EVO_EVERY;
  let h = `<p class="tdesc">Every ${EVO_EVERY} levels you can evolve one basic skill into a stronger form. Each one can evolve twice. ${free ? `<b class="c2">${free} evolution${free > 1 ? 's' : ''} ready.</b>` : next <= MAX_LVL ? `Your next one comes at level ${next}.` : 'You have every evolution.'}</p>`;
  for (const id of EVO_IDS) {
    const E = EVOLVE[id], st = evo(id), known = id === 'attack' || has(id), nm = E.name || TALENTS[id].name, can = canEvolve(id);
    const trees = id === 'attack' ? 'Any tree' : TREES[TALENTS[id].tree].name;
    const state = !known ? `Learn ${nm} first (${trees})` : st >= 2 ? 'Fully evolved' : can ? 'Tap to evolve' : st ? 'Evolved once' : 'Not evolved yet';
    h += `<button class="tnode evo${st ? ' got' : can ? ' can' : ''}${!known ? ' no' : ''}${talSel === 'evo:' + id ? ' sel' : ''}" data-ev="${id}"><i>${id === 'attack' ? ICON[MAINICON[mainTree()]] : tIcon(id)}</i><span><b>${esc(st ? E.st[st - 1].name : nm)}</b><small>${state}</small></span><em>${[0, 1].map(k => `<u class="${k < st ? 'on' : ''}"></u>`).join('')}</em></button>`;
    if (talSel === 'evo:' + id) {
      h += `<div class="tinfo"><b>${esc(nm)}</b> <small>${trees}</small>` + E.st.map((x, k) => `<p>${k < st ? '✓' : k === st ? '›' : '·'} <b>${esc(x.name)}</b>: ${esc(x.desc)}</p>`).join('');
      if (can) h += `<button class="btn" id="evoGo">Evolve into ${esc(E.st[st].name)}</button>`;
      else if (!known) h += `<div class="thint">Learn ${esc(nm)} in the ${trees} tree to evolve it.</div>`;
      else if (st < 2) h += `<div class="thint">${next <= MAX_LVL ? `You get your next evolution at level ${next}.` : 'All your evolutions are spent. Reset talents to pick again.'}</div>`;
      h += '</div>';
    }
  }
  return h;
}
function renderTal() {
  const c = treePts(), free = ptsFree(), ef = evoFree(), evoTab = talTree === 'evo', T = TREES[evoTab ? mainTree() : talTree], mt = TREES[mainTree()];
  $('talSub').innerHTML = (free ? `<b class="c2">${free} talent point${free > 1 ? 's' : ''} to spend.</b> ` : 'All your points are spent. ') + (S.lvl < MAX_LVL ? 'You get a new one every level.' : '') + `<br>${esc(H().name)} fights with ${esc(mt.weapon.toLowerCase())}: the tree with the most points sets the weapon.`;
  $('talTabs').innerHTML = TREE_IDS.map(t => `<button class="ttab${t === talTree ? ' on' : ''}" data-t="${t}" style="--tc:${TREES[t].color}" aria-pressed="${t === talTree}"><b>${TREES[t].name}</b><small>${c[t]} pt${c[t] === 1 ? '' : 's'}</small></button>`).join('')
    + `<button class="ttab${evoTab ? ' on' : ''}${ef ? ' glow' : ''}" data-t="evo" style="--tc:#ffb85a" aria-pressed="${evoTab}"><b>Evolve</b><small>${ef ? ef + ' ready' : Object.keys(S.evo).length ? 'Evolved' : 'Level 10'}</small></button>`;
  let info = '';
  if (talSel && !evoTab) {
    const t = TALENTS[talSel], got = has(talSel), need = TIER_NEED[t.tier] - c[t.tree];
    info = `<div class="tinfo"><b>${esc(t.name)}</b> <small>${t.passive ? 'Passive: always on' : 'Ability: ' + t.cd + ' second cooldown'}</small><p>${esc(t.desc)}</p>`;
    if (got) info += `<div class="thint">${t.passive ? 'Learned.' : S.bar.includes(talSel) ? `On ${slotName(S.bar.indexOf(talSel))}. Tap another spot below to move it there.` : 'Learned. Tap a spot below to put it there.'}</div>`;
    else if (canLearn(talSel)) info += `<button class="btn" id="talLearn">Learn ${esc(t.name)} (1 point)</button>`;
    else if (need > 0) info += `<div class="thint">Put ${need} more point${need > 1 ? 's' : ''} into ${TREES[t.tree].name} to open row ${t.tier}.</div>`;
    else info += `<div class="thint">You need a talent point. You get one every level.</div>`;
    info += '</div>';
  }
  let h = '';
  if (evoTab) h = renderEvo();
  else {
    h = `<p class="tdesc">${esc(T.desc)} ${TAL_ROWS} rows: each row opens once you have enough points in ${T.name}.</p>`;
    let shownLocked = 0;
    for (let tier = 1; tier <= TAL_ROWS; tier++) {
      const ids = Object.keys(TALENTS).filter(id => TALENTS[id].tree === talTree && TALENTS[id].tier === tier), locked = c[talTree] < TIER_NEED[tier];
      if (locked) shownLocked++;
      const folded = locked && shownLocked > 3 && !ids.some(id => has(id) || id === talSel);
      h += `<div class="ttier${locked ? ' lock' : ''}">Row ${tier}${TIER_NEED[tier] ? ` · needs ${TIER_NEED[tier]} points in ${T.name}` : ''}${ids.some(has) ? ' · ✓' : ''}</div>`;
      if (folded) { h += `<div class="tfold">${ids.map(id => esc(TALENTS[id].name)).join(' · ')}</div>`; continue; }
      h += '<div class="trow">';
      for (const id of ids) {
        const t = TALENTS[id], got = has(id), can = canLearn(id);
        const st = got ? (t.passive ? 'Learned' : S.bar.includes(id) ? (S.bar.indexOf(id) < 4 ? 'On button ' + (S.bar.indexOf(id) + 1) : 'Button ' + (((S.bar.indexOf(id) - 4) >> 2) + 1) + ' ' + DIRA[(S.bar.indexOf(id) - 4) & 3]) : 'Learned') : locked ? 'Locked' : can ? 'Tap to learn' : t.passive ? 'Passive' : 'Ability';
        h += `<button class="tnode${got ? ' got' : can ? ' can' : ''}${locked && !got ? ' no' : ''}${talSel === id ? ' sel' : ''}" data-id="${id}"><i>${tIcon(id)}</i><span><b>${esc(t.name)}</b><small>${st}</small></span></button>`;
      }
      h += '</div>';
      if (talSel && ids.includes(talSel)) h += info;
    }
  }
  $('talBody').innerHTML = h;
  const pk = talSel && TALENTS[talSel] && has(talSel) && !TALENTS[talSel].passive, AREA = ['2/2', '3/3', '4/2', '3/1'];
  const cell = (i, area, lab) => { const id = S.bar[i]; return `<button class="tslot${i < 4 ? ' tap' : ''}${pk ? ' pick' : ''}${id && id === talSel ? ' sel' : ''}${id ? '' : ' none'}" style="grid-area:${area}" data-s="${i}" aria-label="${slotName(i)}: ${id ? esc(abName(id)) : 'empty'}"><i>${id ? tIcon(id) : ICON.empty}</i><small>${lab}</small></button>`; };
  $('talBar').innerHTML = [0, 1, 2, 3].map(b => `<div class="tgrp"><b>Button ${b + 1}</b>${cell(b, '3/2', 'Tap')}${[0, 1, 2, 3].map(d => cell(slotOf(b, d), AREA[d], DIRA[d])).join('')}</div>`).join('');
  $('talInfo').innerHTML = talSel ? '' : `<div class="thint">${evoTab ? 'Tap a skill to see how it evolves.' : 'Tap a talent to see what it does.'}</div>`;
  $('talReset').hidden = !S.tal.length; $('talReset').textContent = talResetArm ? 'Tap again to take back every point' : 'Reset talents (free)';
  $('talTabs').querySelectorAll('[data-t]').forEach(b => b.onclick = () => { talTree = b.dataset.t; talSel = null; sfx('ui'); renderTal(); const bd = $('talBody'); if (bd.scrollIntoView) $('talTabs').scrollIntoView({ block: 'nearest' }); });
  $('talBody').querySelectorAll('[data-id]').forEach(b => b.onclick = () => { talSel = talSel === b.dataset.id ? null : b.dataset.id; sfx('ui'); renderTal(); const ti = $('talBody').querySelector('.tinfo'); if (ti && ti.scrollIntoView) ti.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
  $('talBody').querySelectorAll('[data-ev]').forEach(b => b.onclick = () => { const k = 'evo:' + b.dataset.ev; talSel = talSel === k ? null : k; sfx('ui'); renderTal(); const ti = $('talBody').querySelector('.tinfo'); if (ti && ti.scrollIntoView) ti.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
  $('talBar').querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
    const i = +b.dataset.s;
    if (talSel && TALENTS[talSel] && has(talSel) && !TALENTS[talSel].passive) { setBar(i, talSel); sfx('ui'); }
    else if (S.bar[i]) { talSel = S.bar[i]; talTree = TALENTS[talSel].tree; sfx('ui'); }
    renderTal();
  });
  const L = $('talLearn'); if (L) L.onclick = () => {
    const id = talSel; if (!learn(id)) return;
    if (!TALENTS[id].passive && !S.bar.includes(id)) toast('All 20 spots are full. Tap a spot below to swap ' + TALENTS[id].name + ' in.', '', 3500);
    renderTal();
  };
  const G = $('evoGo'); if (G) G.onclick = () => { if (evolveSkill(talSel.slice(4))) renderTal(); };
}
$('bTal').onclick = () => openTal();
$('talReset').onclick = () => {
  if (player.inCombat) { toast('Not while you are fighting.', 'r', 1800); return; }
  if (!talResetArm) { talResetArm = true; renderTal(); return; }
  talResetArm = false; resetTalents(); talSel = null; renderTal(); toast(`All ${S.lvl} point${S.lvl > 1 ? 's are' : ' is'} back. Pick again.`, 'q', 3000);
};

// ---------------- heroes: switching, the hero list and the hero creator ----------------
// Dec 23: like a classic online RPG, you keep a list of your heroes and make new ones: pick a name and a look.
// There is no class to pick, since every hero can learn talents from all four trees.
const played = h => h === S.hero ? (S.lvl > 1 || S.xp > 0 || S.tal.length || Object.keys(S.q).length || S.kills ? 1 : 0) : (S.alts[h] ? 1 : 0);
function switchHero(h, app) {
  if (h === S.hero) return;
  if (!S.alts[h] && !HEROES[h] && !app) return;
  S.x = +player.x.toFixed(2); S.z = +player.z.toFixed(2); S.ry = +player.ry.toFixed(2); S.hp = Math.round(player.hp);
  S.hat = Date.now(); if (played(S.hero) || S.app) S.alts[S.hero] = charOf(S);
  const next = S.alts[h] ? S.alts[h] : Object.assign(charOf(fresh(h)), { app: app || null });
  delete S.alts[h];
  Object.assign(S, JSON.parse(JSON.stringify(next))); S.hero = h; S.t++;
  applyState(); persist();
}
const heroLvl = h => h === S.hero ? (played(h) ? S.lvl : 0) : S.alts[h] ? S.alts[h].lvl : 0;
const appOf = h => h === S.hero ? S.app : S.alts[h] ? S.alts[h].app : null;
const defOf = h => heroDef(h, appOf(h));
const roster = () => { const r = []; if (played(S.hero) || S.app) r.push(S.hero); for (const k of Object.keys(S.alts)) if (!r.includes(k)) r.push(k); return r; };
// a first look for the creator from one of the four first heroes, so changing their look starts from what they wear now
const PRESET_APP = { bram: { lk: 0, b: 2, sk: 1, hs: 0, hc: 1, bd: 0, ey: 0, hd: 2, cc: 0 }, morrow: { lk: 1, b: 0, sk: 7, hs: 0, hc: 6, bd: 0, ey: 3, hd: 1, cc: 0 }, wren: { lk: 2, b: 1, sk: 2, hs: 2, hc: 3, bd: 0, ey: 2, hd: 1, cc: 0 }, corin: { lk: 3, b: 1, sk: 2, hs: 1, hc: 4, bd: 2, ey: 1, hd: 2, cc: 0 } };
const NAMES = ['Aldric', 'Brenna', 'Caelan', 'Dagny', 'Elowen', 'Fennick', 'Garrow', 'Hesper', 'Ilse', 'Jory', 'Kestrel', 'Lorcan', 'Mirelle', 'Niall', 'Orla', 'Perrin', 'Quillon', 'Rowan', 'Sable', 'Tamsin', 'Ulric', 'Vesna', 'Wynne', 'Yorick', 'Zora', 'Ashby', 'Corwen', 'Delphine', 'Emrys', 'Hollis'];
const rint = n => Math.floor(Math.random() * n);
function randomApp(nm) { const a = { nm: nm || '' }; for (const [k, n] of Object.entries(APP_N)) a[k] = rint(n); if (a.sk >= 7 && Math.random() < 0.7) a.sk = rint(7); if (a.bd && Math.random() < 0.4) a.bd = 0; a.cc = Math.random() < 0.4 ? 0 : a.cc; return a; }
let selOpen = false, selCls = 'bram', selStyle = 'valor', selModel = null, selBones = null, selFrom = 'title', selMode = 'list', draft = null, editOf = null, selSpin = 0, selDrag = null;
let SELX = WP(4.6, 44.2)[0], SELZ = WP(4.6, 44.2)[1], SELYAW = 0.8;
function openSel(from) {
  selFrom = from; selOpen = true; selCls = S.hero; paused = true; closeSheets(); selSpin = 0;
  $('title').hidden = true; $('hud').classList.add('off'); $('sel').hidden = false;
  const r = roster(); if (!r.length) startMake(null); else { if (!r.includes(selCls)) selCls = r[0]; selMode = 'list'; renderSel(); }
}
function closeSel() {
  selOpen = false; $('sel').hidden = true; camera.clearViewOffset(); heroShadow.visible = true; heroModel.visible = true;
  if (selModel) { scene.remove(selModel); selModel = null; } if (selBones) { scene.remove(selBones); selBones = null; }
}
function showModel(eq, look, style, app) {
  if (selModel) scene.remove(selModel); if (selBones) { scene.remove(selBones); selBones = null; }
  selStyle = style; selModel = castAll(hero(eq, look, style, app)); scene.add(selModel);
  if (style === 'grave' && selMode === 'list') { selBones = castAll(bonewalker()); scene.add(selBones); }
  selAnim = { speed: 0, atk: 0, atkDur: 0.42, cast: 0, idle: 0 }; boneAnim = { speed: 0, atk: 0, atkDur: 0.42, cast: 0, idle: 2 }; selT = 0;
}
function renderSel() {
  $('selList').hidden = false; $('selMake').hidden = true;
  const r = roster();
  $('selH').textContent = 'Your heroes';
  $('selTabs').innerHTML = r.map(h => { const d = defOf(h), l = heroLvl(h); return `<button class="tab${h === selCls ? ' on' : ''}" data-c="${esc(h)}" aria-pressed="${h === selCls}"><b>${esc(d.name)}</b><small>${l ? 'Level ' + l : d.app ? 'Level 1' : 'New hero'}</small></button>`; }).join('')
    + (r.length < 12 ? '<button class="tab new" id="selNew"><b>+ New hero</b><small>Name and look</small></button>' : '');
  $('selTabs').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { selCls = b.dataset.c; sfx('ui'); renderSel(); });
  if ($('selNew')) $('selNew').onclick = () => { sfx('ui'); startMake(null); };
  const k = defOf(selCls), cur = selCls === S.hero, alt = cur ? S : S.alts[selCls], tal = alt ? alt.tal : [], l = heroLvl(selCls);
  const st = mainTree(tal, selCls);
  $('selSty').textContent = k.app ? k.tag + ' · Level ' + (l || 1) : k.tag; $('selBlurb').textContent = k.app ? '' : k.blurb; $('selBlurb').hidden = !!k.app;
  const c = treePts(tal);
  $('selAbs').innerHTML = (tal.length
    ? `<div class="wide"><i>${ICON[MAINICON[st]]}</i><span>Fights with ${esc(TREES[st].weapon.toLowerCase())}<small>Talents: ${TREE_IDS.map(t => TREES[t].name + ' ' + c[t]).join(' · ')}</small></span></div>`
    : TREE_IDS.map(t => `<div><i>${ICON[{ valor: 'cleave', grave: 'raise', thorn: 'pierce', ember: 'lantern' }[t]]}</i><span>${TREES[t].name}<small>${TREES[t].path}</small></span></div>`).join(''))
    + `<div class="selnote">${l ? 'Keeps their own level, gear, quests and talents.' : 'Any hero can learn talents from all four trees, one point every level. A new hero starts at level 1 with every quest fresh.'}</div>`;
  $('selGo').textContent = selFrom !== 'title' && cur ? 'Keep playing' : (l ? 'Play' : 'Start') + ' as ' + k.name;
  showModel(alt ? alt.eq : { w: k.start.w, a: k.start.a }, k.look, st, k.app);
}
// ---- the creator ----
function startMake(of) {
  selMode = 'make'; editOf = of; selSpin = 0;
  if (of) { const a = appOf(of); draft = a ? Object.assign({}, a) : Object.assign({ nm: HERO(of).name }, PRESET_APP[of] || PRESET_APP.bram); }
  else draft = randomApp('');
  $('selList').hidden = true; $('selMake').hidden = false;
  $('selH').textContent = of ? 'Change look' : 'Create your hero';
  $('mkName').value = draft.nm; $('mkMsg').textContent = '';
  $('mkGo').textContent = of ? 'Save look' : 'Create hero';
  renderMake();
}
const PICKS = [['lk', 'Outfit', i => APP_OUTFITS[i].name], ['b', 'Build', i => APP_BUILDS[i]], ['hs', 'Hair', i => APP_HAIRS[i][1]], ['bd', 'Beard', i => APP_BEARDS[i][1]], ['ey', 'Eyes', i => APP_EYES[i][1]], ['hd', 'Headwear', i => APP_HEADS[i][1]]];
const SWATCH = [['sk', 'Skin', APP_SKINS], ['hc', 'Hair colour', APP_HAIRC], ['cc', 'Outfit colour', APP_CLOTH]];
const hex = c => '#' + c.toString(16).padStart(6, '0');
function renderMake() {
  $('mkPicks').innerHTML = PICKS.map(([k, n, f]) => `<div class="mkp"><span>${n}</span><div><button class="mka" data-k="${k}" data-d="-1" aria-label="Previous ${n.toLowerCase()}">‹</button><b>${esc(f(draft[k]))}</b><button class="mka" data-k="${k}" data-d="1" aria-label="Next ${n.toLowerCase()}">›</button></div></div>`).join('');
  $('mkSw').innerHTML = SWATCH.map(([k, n, list]) => `<div class="mks"><span>${n}</span><div>${list.map((c, i) => `<button class="sw${draft[k] === i ? ' on' : ''}${c === null ? ' auto' : ''}" data-k="${k}" data-i="${i}" style="${c === null ? '' : 'background:' + hex(c)}" aria-label="${n} ${i + 1}${c === null ? ', changes with your armour' : ''}" aria-pressed="${draft[k] === i}"></button>`).join('')}</div></div>`).join('');
  $('mkPicks').querySelectorAll('.mka').forEach(b => b.onclick = () => { const k = b.dataset.k, n = APP_N[k]; draft[k] = (draft[k] + +b.dataset.d + n) % n; sfx('ui'); renderMake(); });
  $('mkSw').querySelectorAll('.sw').forEach(b => b.onclick = () => { draft[b.dataset.k] = +b.dataset.i; sfx('ui'); renderMake(); });
  const of = editOf, alt = of ? (of === S.hero ? S : S.alts[of]) : null;
  showModel(alt ? alt.eq : { w: HERO('bram').start.w, a: HERO('bram').start.a }, null, alt ? mainTree(alt.tal, of) : 'valor', draft);
}
$('mkRand').onclick = () => { const nm = $('mkName').value; draft = randomApp(nm); sfx('ui'); renderMake(); };
$('mkDice').onclick = () => { const taken = new Set(roster().map(h => defOf(h).name.toLowerCase())); const free = NAMES.filter(n => !taken.has(n.toLowerCase())); $('mkName').value = (free.length ? free : NAMES)[rint((free.length ? free : NAMES).length)]; $('mkMsg').textContent = ''; sfx('ui'); };
$('mkName').addEventListener('input', () => { $('mkMsg').textContent = ''; });
// Dec 24: a hero made with this name starts at level 30 in Dunehold, ready for the Sunscar Desert, with gear to match; your other heroes stay as they are
const DESERT_NAME = 'sunstrider';
function desertStart() {
  S.lvl = 30; S.xp = 0; S.gold += 2500; S.pot = 10; S.tut = 9; S.mount = 1; S.q.ds0_0 = { s: 2, c: [] }; // Brother Halim has already sent you down the pass
  S.eq.w = forClass({ n: 'Dunehold Sabre', k: 'w', r: 3, l: 30, d: 88 }); S.eq.a = { n: 'Sandsilk Brigandine', k: 'a', r: 3, l: 30, h: 300 }; S.eq.c = { n: 'Palmwell Charm', k: 'c', r: 3, l: 30, cr: 27, rg: 24 };
  const [x, z] = WP(58, 262); S.x = x; S.z = z; S.hp = -1; S.t++;
  applyState(); player.x = x; player.z = z; player.hp = maxHp(); refreshMountBtn(); persist();
  toast(`${S.app ? S.app.nm : 'Your hero'} arrives in Dunehold at level 30. Captain Saffa Dunmore has work for you.`, 'q', 6000);
}
$('mkGo').onclick = () => {
  const nm = cleanName($('mkName').value);
  if (nm.length < 2) { $('mkMsg').textContent = 'Give your hero a name of 2 to 16 letters.'; return; }
  if (roster().some(h => h !== editOf && defOf(h).name.toLowerCase() === nm.toLowerCase())) { $('mkMsg').textContent = 'You already have a hero called ' + nm + '.'; return; }
  const app = cleanApp(Object.assign({}, draft, { nm }));
  if (editOf) {
    if (editOf === S.hero) { S.app = app; rebuildHero(); $('pname').textContent = app.nm; } else S.alts[editOf].app = app;
    S.t++; persist(); selCls = editOf; selMode = 'list'; sfx('ui'); toast(`${app.nm}'s new look is saved.`, 'g', 2500); renderSel(); return;
  }
  const id = 'c' + Date.now().toString(36);
  if (nm.toLowerCase() === DESERT_NAME) { closeSel(); switchHero(id, app); desertStart(); startPlay(); return; }
  closeSel(); switchHero(id, app); toast(`${app.nm} arrives in Hollowmere. Every quest starts fresh.`, 'q', 3500); startPlay();
};
$('mkBack').onclick = () => { if (roster().length) { selMode = 'list'; sfx('ui'); renderSel(); } else { closeSel(); showTitle(); } };
$('selLook').onclick = () => { sfx('ui'); startMake(selCls); };
// turn the hero on the stage by dragging across it
canvas.addEventListener('pointerdown', e => { if (selOpen) selDrag = { x: e.clientX, id: e.pointerId }; });
canvas.addEventListener('pointermove', e => { if (selOpen && selDrag && e.pointerId === selDrag.id) { selSpin += (e.clientX - selDrag.x) * 0.012; selDrag.x = e.clientX; } });
const endDrag = e => { if (selDrag && e.pointerId === selDrag.id) selDrag = null; };
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
let selAnim = null, boneAnim = null, selT = 0;
function updateSel(dt) {
  selT += dt; const y = hAt(SELX, SELZ), fwd = SELYAW;
  heroModel.visible = false; heroShadow.visible = false;
  selModel.position.set(SELX, y, SELZ); selModel.rotation.y = fwd - 0.25 + selSpin + (selDrag ? 0 : Math.sin(selT * 0.6) * 0.08);
  if (selStyle === 'grave' && selT > 0.9 && selT < 1) selAnim.cast = 1.1;
  selAnim.cast = Math.max(0, selAnim.cast - dt); selAnim.cast2 = selAnim.cast > 0 ? 1 : 0; selAnim.idle += dt;
  animHuman(selModel, selAnim, dt);
  if (selBones) { const a = fwd + Math.PI / 2; selBones.position.set(SELX + Math.sin(a) * -1.15 + Math.sin(fwd) * -0.5, y, SELZ + Math.cos(a) * -1.15 + Math.cos(fwd) * -0.5); selBones.rotation.y = fwd + 0.2; boneAnim.idle += dt; animHuman(selBones, boneAnim, dt); }
  // frame the hero in the part of the screen the panel leaves free
  const r = $('sel').firstElementChild.getBoundingClientRect(), w = innerWidth, h = innerHeight, land = w > h;
  const fx = land ? Math.max(0.3, r.left / w) : 1, fy = land ? 1 : Math.max(0.3, r.top / h);
  const cxF = fx / 2, cyF = fy / 2; camera.setViewOffset(w, h, (0.5 - cxF) * w, (0.5 - cyF) * h, w, h);
  const vf = Math.tan(camera.fov * Math.PI / 360), need = Math.max(2.9 / (0.7 * fy * 2 * vf), (selBones ? 3.4 : 2.0) / (0.72 * fx * 2 * vf * camera.aspect));
  const D = need, ty = y + 1.0;
  camera.position.set(SELX + Math.sin(fwd) * D, ty + D * 0.12, SELZ + Math.cos(fwd) * D); camera.lookAt(SELX, ty, SELZ);
  scene.userData.sky.position.set(camera.position.x, 0, camera.position.z);
}
$('selGo').onclick = () => {
  const c = selCls; closeSel();
  if (c !== S.hero) { const back = heroLvl(c); switchHero(c); toast(back ? `Welcome back, ${H().name}.` : `${H().name} arrives in Hollowmere. Every quest starts fresh.`, 'q', 3500); }
  startPlay();
};
$('selBack').onclick = () => { closeSel(); if (selFrom === 'title') showTitle(); else { $('hud').classList.remove('off'); paused = false; } };
$('bMp').onclick = () => openMp(); $('mpPill').onclick = () => openMp();
$('bHero').onclick = () => { if (player.inCombat) { toast('Not while you are fighting.', 'r', 1800); return; } persist(); openSel('menu'); };

// ---------------- update ----------------
let paused = true, started = false, last = performance.now(), hudT = 0, mmT = 0, saveT = 0, areaName = '', areaT = 0, fpsAcc = 0, fpsN = 0, fpsT = 0;
const tmpV = new THREE.Vector3();
function moveEnt(e, dx, dz, r, swim) {
  let nx = e.x + dx, nz = e.z + dz;
  [nx, nz] = collide(nx, nz, r);
  if (!swim && deep(nx, nz)) { if (!deep(nx, e.z)) nz = e.z; else if (!deep(e.x, nz)) nx = e.x; else return false; }
  e.x = nx; e.z = nz; return true;
}
const angLerp = (a, b, t) => { let d = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI; return a + d * Math.min(1, t); };
function jump() {
  const p = player; if (!started || paused || p.dead || p.dash || p.air) return;
  p.air = true; p.vy = 7.6; p.anim.air = 0.01; sfx('jump'); burst(p.x, p.y + 0.15, p.z, 0xcbbf9a, 6, 0.5, 1.2, 0.45, 0.25);
}
function updateJump(dt) {
  const p = player; if (!p.air) return;
  p.vy -= 22 * dt; p.jy += p.vy * dt;
  if (p.jy <= 0 && p.vy < 0) { p.jy = 0; p.vy = 0; p.air = false; p.anim.land = 0.22; sfx('land'); burst(p.x, hAt(p.x, p.z) + 0.1, p.z, 0xcbbf9a, 8, 0.6, 1.5, 0.5, 0.3); }
}
function updatePlayer(dt) {
  const p = player;
  for (const k in p.cdm) p.cdm[k] = Math.max(0, p.cdm[k] - dt);
  p.potCd = Math.max(0, p.potCd - dt); p.armorT = Math.max(0, (p.armorT || 0) - dt); p.bufT = Math.max(0, (p.bufT || 0) - dt); p.undyT = Math.max(0, (p.undyT || 0) - dt); p.slowT = Math.max(0, (p.slowT || 0) - dt);
  if (p.bleed && !p.dead) { p.bleed.tick -= dt; if (p.bleed.tick <= 0) { p.bleed.tick = 1; p.bleed.n--; hurtPlayer(p.bleed.d, null); burst(p.x, p.y + 1, p.z, 0xc83a3a, 4, 0.8, 1, 0.5, 0.25); if (p.bleed && p.bleed.n <= 0) p.bleed = null; } } p.swingT = Math.max(0, p.swingT - dt); p.anim.atk = Math.max(0, p.anim.atk - dt); p.anim.cast = Math.max(0, p.anim.cast - dt); if (p.anim.cast <= 0) p.anim.cast2 = 0;
  p.combatT += dt;
  if (p.bufT > 0 && p.buf && !p.dead && Math.random() < dt * 8) burst(p.x + rnd(-0.4, 0.4), p.y + rnd(0.3, 1.8), p.z + rnd(-0.4, 0.4), p.buf.col, 1, 0.4, 1.2, 0.6, 0.3);
  if (FX().aura && !p.dead && p.inCombat) { p.auraT = (p.auraT || 0) - dt; if (p.auraT <= 0) { p.auraT = 1; let any = false; for (const m of mobs) { if (m.dead || m.st !== 'chase' || d2(m, p) - m.r > 4.5) continue; hitMob(m, FX().aura, true); any = true; } if (any) ringFx(p.x, p.y + 0.2, p.z, 4.5, 0xffe08a, 0.4); } }
  if (p.dead) { p.anim.speed = 0; p.air = false; p.jy = 0; p.vy = 0; if (p.cart) { p.cart = null; p.lift = 0; if (wagon) wagon.visible = false; } return; }
  if (p.cart && p.cart.ph !== 'away') { updateCartRide(dt); return; } else if (p.cart) updateWagonAway(dt);
  updateJump(dt);
  p.anim.air = p.air ? Math.max(0.01, Math.min(1, 0.5 + p.vy / 15)) : 0; p.anim.land = Math.max(0, (p.anim.land || 0) - dt);
  if (p.dash) {
    const ds = p.dash; ds.t += dt; const t = Math.min(1, ds.t / ds.dur);
    p.x = ds.fx + (ds.tx - ds.fx) * t; p.z = ds.fz + (ds.tz - ds.fz) * t; p.ry = Math.atan2(ds.tx - ds.fx, ds.tz - ds.fz);
    burst(p.x, p.y + 1, p.z, 0x9fdcff, 2, 0.4, 0.5, 0.35, 0.3);
    if (t >= 1) { p.dash = null; if (ds.tgt && !ds.tgt.dead) { swing(4); hitMob(ds.tgt, 1.3 * (ds.k || 1)); if (!ds.tgt.dead) ds.tgt.stun = Math.max(ds.tgt.stun, stunT(ds.tgt, 1)); } if (ds.aoe) spell(ds.aoe); [p.x, p.z] = collide(p.x, p.z, p.r); }
    p.anim.speed = ds.back ? 0 : 6; if (ds.back) p.ry = Math.atan2(ds.fx - ds.tx, ds.fz - ds.tz); return;
  }
  let mx = joy.x, mz = joy.y;
  if (keys.has('w') || keys.has('arrowup')) mz -= 1; if (keys.has('s') || keys.has('arrowdown')) mz += 1;
  if (keys.has('a') || keys.has('arrowleft')) mx -= 1; if (keys.has('d') || keys.has('arrowright')) mx += 1;
  let mag = Math.hypot(mx, mz); if (mag > 1) { mx /= mag; mz /= mag; mag = 1; }
  let vx = 0, vz = 0, speed = 0;
  const onRoad = p.x < CAVE_X0 && pathDist(p.x, p.z) < 3.4; // Dec 23: roads are quicker going
  const RUN = 6.6 * (has('fleet') ? 1.15 : 1) * Math.max(0.6, 1 + FX().speed + BF('speed')) * (p.slowT > 0 ? 0.55 : 1) * (p.mounted ? RIDE_K : 1) * (onRoad ? (p.mounted ? ROAD_RIDE : ROAD_WALK) : 1);
  if (mag > 0.14) {
    p.goal = null;
    const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw), rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
    vx = rx * mx - fx * mz; vz = rz * mx - fz * mz; const l = Math.hypot(vx, vz); vx /= l; vz /= l; speed = RUN * Math.min(1, mag * 1.3);
    if (S.tut < 1) { S.tut = 1; setTimeout(() => toast('Elder Maren has a gold scroll above her head. Tap her to talk.', 'q', 6000), 900); }
  } else {
    let goal = null, gr = 0;
    if (p.goal) { goal = p.goal.e; gr = p.goal.r; }
    // Dec 23: attacking no longer walks you to the enemy; you swing or shoot from where you stand
    if (goal) {
      const dx = goal.x - p.x, dz = goal.z - p.z, d = Math.hypot(dx, dz);
      if (d > gr) { vx = dx / d; vz = dz / d; speed = RUN; }
      else if (p.goal) { const fn = p.goal.then; p.goal = null; p.ry = Math.atan2(dx, dz); fn && fn(); }
    }
  }
  if (speed > 0) {
    const ox = p.x, oz = p.z;
    moveEnt(p, vx * speed * dt, vz * speed * dt, p.r);
    if (mag <= 0.14) { // walking by itself toward a target or a villager
      if (Math.hypot(p.x - ox, p.z - oz) < speed * dt * 0.25) p.stuckT = (p.stuckT || 0) + dt; else p.stuckT = 0;
      if (p.stuckT > 1.5) { p.stuckT = 0; p.auto = false; p.goal = null; toast("Can't find a way there. Walk closer yourself.", '', 2200); }
    }
    p.ry = angLerp(p.ry, Math.atan2(vx, vz), dt * 12);
  } else if (hostileAlive(p.tgt) && (p.auto || p.inCombat) && d2(p.tgt, p) < Math.max(12, reach() + 3)) p.ry = angLerp(p.ry, Math.atan2(p.tgt.x - p.x, p.tgt.z - p.z), dt * 10);
  p.anim.speed = speed;
  // Dec 25: little puffs at your feet as you run, the colour of the ground you're on
  if (speed > 3 && !p.air && !paused && (p.dustT = (p.dustT || 0) - dt) <= 0 && S.opt.gfx !== 2) { p.dustT = p.mounted ? 0.12 : 0.2; const b = curBiome, c = CITY.inside > 0.5 ? 0x9a8a78 : b === 'desert' ? 0xd8c090 : b === 'snow' ? 0xf0f4f8 : b === 'cave' ? 0x6a5a4a : b === 'swamp' ? 0x6a6a4a : 0xb09a70; dust(p.x - Math.sin(p.ry) * 0.3, p.y + 0.1, p.z - Math.cos(p.ry) * 0.3, c); }
  // auto attack
  const t = p.tgt;
  if (p.auto && hostileAlive(t)) {
    const d = d2(t, p) - t.r;
    if (d <= reach() && p.swingT <= 0) {
      const a = Math.atan2(t.x - p.x, t.z - p.z), da = Math.abs(((a - p.ry + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
      if (da < 1.3) {
        p.swingT = swingTime(); p.atkN = (p.atkN || 0) + 1; const bm = (has('shadow') ? 1.2 : 1) * (1 + (FX().ab.attack || 0)) * (evo('attack') ? 1.3 : 1), twice = evo('attack') >= 2 && p.atkN % 3 === 0;
        const hitB = (m, k) => { hitMob(m, k); if (twice && !m.dead) setTimeout(() => { if (!m.dead && !player.dead) { hitMob(m, k); burst(m.x, m.y + m.top * 0.6, m.z, 0xfff0c0, 6, 2, 1.5, 0.3, 0.3); } }, 140); if (FX().splash) { let n = 0; const max = FX().splash >= 0.4 ? 3 : 2; for (const o of mobs) { if (n >= max || o === m || o.dead || o.st === 'return' || Math.hypot(o.x - m.x, o.z - m.z) - o.r > 3.5) continue; hitMob(o, k * FX().splash); n++; } } };
        if (C().shot === 'arrow') { p.anim.cast = 0.45; sfx('bow'); spell(() => shoot(t, 'arrow', () => hitB(t, 0.95 * bm))); }
        else if (C().shot === 'bolt') { p.anim.cast = 0.45; sfx('bolt'); spell(() => shoot(t, 'bolt', () => hitB(t, 0.95 * bm))); }
        else { swing(); setTimeout(() => { if (!t.dead && d2(t, player) - t.r <= MELEE + 0.6 && !player.dead) hitB(t, bm); }, BLOW_MS[0]); }
      }
    }
  }
  // regen
  p.inCombat = mobs.some(m => m.st === 'chase' && !m.dead);
  const mh = maxHp();
  if (!p.inCombat && p.combatT > 4) p.hp = Math.min(mh, p.hp + mh * (has('trailwise') ? 0.15 : 0.05) * (1 + FX().ooc) * dt);
  else { const rg = regenIC() + (has('resolve') ? mh * 0.005 : 0) + mh * FX().regen; if (rg) p.hp = Math.min(mh, p.hp + rg * dt); }
  p.hp = Math.min(p.hp, mh);
}
// the red ring and red screen edge only stay while a living boss is mid-slam
function clearTele() { if (mobs.some(m => !m.dead && m.slamT > 0 && m.st === 'chase')) return; tele.visible = false; $('tele').classList.remove('on'); }
// Dec 24: a hero alone is meant to fight one or two creatures at a time, three at the very most. Creatures only notice you
// by themselves while fewer than NOTICE_CAP are already on you, and a pack calls at most one friend, so walking past a pocket
// starts a fight with one or two. Hitting more of them on purpose (a sweep, a fire nova) still pulls them all in.
const NOTICE_CAP = 2;
let onMe = 0;
const chasingMe = m => m.st === 'chase' && !m.dead && !m.temp && !(m.foe && m.foe !== player) && d2(m, player) < 30;
function updateMobs(dt) {
  const p = player;
  onMe = 0; for (const m of mobs) if (chasingMe(m)) onMe++;
  if (tele.visible || $('tele').classList.contains('on')) clearTele();
  for (const m of mobs) {
    m.anim.hit = Math.max(0, m.anim.hit - dt); m.anim.atk = Math.max(0, m.anim.atk - dt);
    if (m.dead) {
      m.respawn -= dt;
      if (m.anim.dt > 5) { m.g.visible = false; m.sh.visible = false; }
      if (m.respawn <= 0) { if (m.temp) { const [x, z] = [m.sx, m.sz]; m.x = x; m.z = z; } else { m.life = (m.life || 0) + 1; respawnSpot(m); } m.net = null; m.dead = false; m.anim.dead = false; m.anim.dt = 0; m.hp = m.max; m.st = 'idle'; m.g.visible = true; m.sh.visible = true; m.stun = 0; m.slamT = 0; m.summoned = false; m.pk = 1; m.hitBy = null; m.sc = -1; scaleMob(m); m.hp = m.max; }
      m.anim.speed = 0; continue;
    }
    if (m.net) {
      if (m.pn !== (m.pk || 1)) scaleMob(m);
      if (now - m.net.t < 1.2) { netMob(m, dt); continue; }
      m.net = null; if (m.st === 'chase' || m.st === 'return') m.st = 'return';
    }
    if ((m.st === 'idle' || m.st === 'wander') && !m.temp && Math.abs(m.x - p.x) + Math.abs(m.z - p.z) > 150) { m.anim.speed = 0; continue; }
    let speed = 0;
    const dp = d2(m, p);
    if (m.weakT > 0) m.weakT -= dt;
    if (m.st === 'chase') fightersTick(m, dt); else if (m.pk > 1) m.pk = 1;
    if (m.sc !== S.lvl || m.pn !== (m.pk || 1)) scaleMob(m);
    if (m.dot) { m.dot.tick -= dt; if (m.dot.tick <= 0) { m.dot.tick = 1; m.dot.n--; hitMob(m, (m.dot.k === 'fire' ? 0.35 : 0.3) * (has('rot') ? 1.5 : 1) * (1 + FX().dot) * (m.dot.mul || 1), true); burst(m.x, m.y + m.top * 0.7, m.z, m.dot.k === 'fire' ? 0xff8a3a : m.dot.k === 'bleed' ? 0xc83a3a : 0xb070ff, 5, 0.8, 1.2, 0.6, 0.3); if (m.dot.n <= 0 || m.dead) m.dot = null; } if (m.dead) { m.dot = null; continue; } }
    if (m.wind && m.st !== 'chase') m.wind = false;
    if (m.stun > 0) { if (m.wind) m.wind = false; m.stun -= dt; m.anim.speed = 0; if (Math.random() < dt * 6) burst(m.x, m.y + m.top + 0.2, m.z, 0xfff3a0, 1, 0.5, 0.5, 0.5, 0.25); continue; }
    if (m.st === 'idle' || m.st === 'wander') {
      const ar = m.def.boss ? m.def.aggro : Math.max(3.5, m.def.aggro + (m.lvl - S.lvl) * 1.1);
      if (!p.dead && dp < ar && !m.temp && (onMe < NOTICE_CAP || m.def.boss)) { aggro(m); onMe++; }
      else if (m.temp && !p.dead) aggro(m);
      else if (m.st === 'idle') { m.wt -= dt; if (m.wt <= 0 && !m.def.boss) { const a = Math.random() * 6.28, r = Math.random() * 5; m.tx = m.sx + Math.cos(a) * r; m.tz = m.sz + Math.sin(a) * r; m.st = 'wander'; } }
      else { const dx = m.tx - m.x, dz = m.tz - m.z, d = Math.hypot(dx, dz); if (d < 0.3) { m.st = 'idle'; m.wt = rnd(3, 9); } else { speed = m.def.move * 0.32; const ox = m.x, oz = m.z; moveEnt(m, dx / d * speed * dt, dz / d * speed * dt, m.r * 0.6); m.ry = angLerp(m.ry, Math.atan2(dx, dz), dt * 5); if (Math.hypot(m.x - ox, m.z - oz) < speed * dt * 0.25) { m.st = 'idle'; m.wt = rnd(2, 5); } } }
    } else if (m.st === 'chase') {
      const leash = m.def.boss ? 28 : 34;
      if (p.dead || Math.hypot(m.x - m.sx, m.z - m.sz) > leash) { m.st = 'return'; if (p.tgt === m) { p.auto = false; } if (m.def.boss) { tele.visible = false; $('tele').classList.remove('on'); m.slamT = 0; } }
      else {
        // boss: root slam
        if (m.def.boss) {
          if (m.slamT > 0) {
            m.slamT -= dt; m.anim.slam = 1 - m.slamT / 1.8; tele.visible = true; tele.position.set(m.x, hAt(m.x, m.z) + 0.12, m.z); const s = 15 * (0.9 + Math.sin(now * 12) * 0.04); tele.scale.set(s, 1, s);
            if (m.slamT <= 0) { tele.visible = false; $('tele').classList.remove('on'); m.anim.slam = 0; sfx('slam', m); shake = 0.5; ringFx(m.x, m.y, m.z, 7.5, 0xff8a4a, 0.6); burst(m.x, m.y + 0.5, m.z, 0x8a6a3a, 30, 6, 2, 0.8, 0.5); if (d2(m, p) < 7.5) hurtPlayer(Math.round((48 + S.lvl * 4) * SLAM_K), m); for (const mn of minions) if (!mn.dead && d2(m, mn) < 7.5) hurtMinion(mn, Math.round((48 + S.lvl * 4) * SLAM_K)); m.slamCd = rnd(7, 9.5); }
            m.anim.speed = 0; continue;
          }
          m.slamCd -= dt;
          if (m.slamCd <= 0 && dp < 10) { m.slamT = 1.8; call(m, 'Notice', 1.3); $('tele').classList.add('on'); toast(m.def.slamMsg || 'Old Rootjaw raises his roots. Get out of the red ring!', 'r', 2200); continue; }
          if ((!m.summoned && m.hp < m.max * 0.5) || (m.summoned === true && m.hp < m.max * 0.25)) { m.summoned = m.summoned ? 2 : true; toast(m.def.callMsg || 'Old Rootjaw calls his saplings!', 'r', 2500); for (let i = 0; i < (m.summoned === 2 ? 3 : 2); i++) { const a = Math.random() * 6.28; const s = makeMob(m.def.summon || 'rootling', m.x + Math.cos(a) * 4, m.z + Math.sin(a) * 4, m.def.summonLv || 6, { temp: true }); s.st = 'chase'; s.atkT = 1.5; } }
        }
        const reach = m.def.range + 0.35;
        if (m.foe && (m.foe.dead || d2(m.foe, m) > 24)) m.foe = null;
        const f = m.foe || p, df = d2(m, f);
        // boars charge, lurkers spit from range
        if (m.def.charge) {
          m.chCd = (m.chCd ?? rnd(1.5, 4)) - dt;
          if (!(m.charging > 0) && m.chCd <= 0 && f === p && df > 4.5 && df < 14) { m.charging = 1.3; m.chCd = rnd(7, 10); floatText('Charge!', m.x, m.y + m.top + 0.5, m.z, 'hurt'); sfx('dash'); }
          if (m.charging > 0) {
            m.charging -= dt; speed = m.def.move * 2.7; const dx = f.x - m.x, dz = f.z - m.z; moveEnt(m, dx / df * speed * dt, dz / df * speed * dt, m.r * 0.6); m.ry = Math.atan2(dx, dz);
            if (Math.random() < dt * 20) burst(m.x, m.y + 0.2, m.z, 0xa08a5a, 2, 1, 0.6, 0.4, 0.3);
            if (df - f.r <= reach) { m.charging = 0; mobAttack(m, f, 1.6); m.atkT = m.def.atk; shake = Math.max(shake, 0.15); }
            m.anim.speed = speed; continue;
          }
        }
        if (m.def.spit) {
          m.spitCd = (m.spitCd ?? rnd(2, 5)) - dt;
          if (m.spitCd <= 0 && f === p && df > reach + 0.8 && df < 12) { m.spitCd = rnd(6, 9); m.anim.atk = m.anim.atkDur; sfx('curse'); const dd = mobDmg(m, 0.9); shoot(player, 'acid', () => { if (!player.dead) hurtPlayer(dd, m); }, m); }
        }
        if (df - f.r > reach * 0.85) {
          speed = m.def.move; const dx = f.x - m.x, dz = f.z - m.z, ox = m.x, oz = m.z; moveEnt(m, dx / df * speed * dt, dz / df * speed * dt, m.r * 0.6, m.kind === 'lurker' || m.def.swim);
          // a creature that can't get any closer (water, rocks) gives up and walks home
          if (Math.hypot(m.x - ox, m.z - oz) < speed * dt * 0.25) m.stuckT = (m.stuckT || 0) + dt; else m.stuckT = Math.max(0, (m.stuckT || 0) - dt);
          if (m.stuckT > 4 && !m.def.boss) { m.st = 'return'; m.stuckT = 0; if (p.tgt === m) { p.auto = false; setTarget(null); } continue; }
        } else m.stuckT = 0;
        m.ry = angLerp(m.ry, Math.atan2(f.x - m.x, f.z - m.z), dt * 8);
        m.atkT -= dt;
        if (!m.wind && df - f.r <= reach && m.atkT <= RAISE) { m.wind = true; m.atkT = Math.max(m.atkT, RAISE * 0.9); raiseArm(m); }
        if (m.wind && m.atkT <= 0 && df - f.r > reach + 1.2) { m.wind = false; m.atkT = 0.1; } // it got away from under the blow
        if (m.wind && m.atkT <= 0) { mobAttack(m, f); m.atkT = 1 / pkSpd(m.pk || 1) * m.def.atk * MOB_ATK * (m.def.frenzy && m.hp < m.max * 0.35 ? 0.7 : 1) * rnd(0.9, 1.1); }
      }
    } else if (m.st === 'return') {
      const dx = m.sx - m.x, dz = m.sz - m.z, d = Math.hypot(dx, dz);
      m.hp = Math.min(m.max, m.hp + m.max * dt * 0.5);
      if (d < 0.6) { m.st = 'idle'; m.wt = rnd(2, 6); m.hp = m.max; if (m.temp) { m.dead = true; m.respawn = 9999; m.g.visible = false; m.sh.visible = false; } }
      else { speed = m.def.move * 1.4; const ox = m.x, oz = m.z; moveEnt(m, dx / d * speed * dt, dz / d * speed * dt, m.r * 0.5, true); m.ry = angLerp(m.ry, Math.atan2(dx, dz), dt * 8); if (Math.hypot(m.x - ox, m.z - oz) < speed * dt * 0.25) { m.x = m.sx; m.z = m.sz; } }
    }
    m.anim.speed = speed;
  }
  // keep chasers from stacking
  for (let i = 0; i < mobs.length; i++) {
    const a = mobs[i]; if (a.dead || a.st !== 'chase') continue;
    for (let j = i + 1; j < mobs.length; j++) { const b = mobs[j]; if (b.dead || b.st !== 'chase') continue; const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), mn = (a.r + b.r) * 0.9; if (d < mn && d > 1e-3) { const k = (mn - d) / d * 0.5; a.x -= dx * k; a.z -= dz * k; b.x += dx * k; b.z += dz * k; } }
    const dx = a.x - p.x, dz = a.z - p.z, d = Math.hypot(dx, dz), mn = a.r + p.r; if (d < mn && d > 1e-3) { a.x = p.x + dx / d * mn; a.z = p.z + dz / d * mn; }
  }
  // temp mobs cleanup
  for (let i = mobs.length - 1; i >= 0; i--) { const m = mobs[i]; if (m.temp && m.dead && m.anim.dt > 5) { scene.remove(m.g); scene.remove(m.sh); mobs.splice(i, 1); if (player.tgt === m) setTarget(null); } }
}
let emberT = 0, now = 0, TS = 1, camK = 1, cullT = 0, noRender = false, dbgShot = null;
const named = []; function names(dt) { named.length = 0; for (const o of others.values()) if (o.lab) { if (o.bub) named.push({ lab: o.bub, said: true }); named.push(o); } for (const n of npcs) if (n.lab.visible || n.lab.material.opacity) named.push(n); if (named.length) { camera.updateMatrixWorld(); nameRoom(named, camera, dt); } }
function updateVisuals(dt) {
  const p = player; p.y = hAt(p.x, p.z);
  townT -= dt; if (townT <= 0) { townT = 0.4; refreshMountBtn(); nearTown = p.x < CAVE_X0 && nearVillagers(p.x, p.z); if (p.mounted) { const w = placeBlocksRide(p); if (w) dismount(w); } else if (p.autoRe && !placeBlocksRide(p)) { if (!p.inCombat && !p.dead) mountUp(true); else p.autoRe = false; } }
  if (p.mounted && p.dead) dismount('');
  const rideY = p.mounted ? SEAT - HIP_Y + hopY(steed) : 0;
  heroModel.position.set(p.x, p.y + p.jy + rideY + (p.lift || 0), p.z); heroModel.rotation.y = p.ry; heroModel.visible = true;
  steed.visible = !!p.mounted; if (p.mounted) { steed.position.set(p.x, p.y + p.jy, p.z); steed.rotation.y = p.ry; steedAnim.speed = p.anim.speed * 0.4; steedAnim.k = 2.5; animCreature(steed, steedAnim, dt); if (!p.air) steps(p, steedAnim, 1, 1.9, true); }
  if (p.dead) { heroModel.rotation.z = 0; heroModel.position.y = p.y - 0.4; heroModel.rotation.x = -1.3; } else heroModel.rotation.x = 0;
  animHuman(heroModel, p.anim, dt); FXS.swipe(heroModel, p.anim, 0xffe6bc); if (!p.mounted && !p.air && !p.dead && !p.cart && !p.dash) steps(p, p.anim, 0, 1, true); readyVoices(dt);
  for (const mn of minions) { mn.y = SUN.y(mn.x, mn.z, mn) ?? hAt(mn.x, mn.z); mn.g.position.set(mn.x, mn.y - (1 - mn.rise) * 1.9, mn.z); mn.g.rotation.y = mn.ry; animHuman(mn.g, mn.anim, dt); FXS.swipe(mn.g, mn.anim, 0x9dffb8); boneSteps(mn, mn.anim); mn.sh.position.set(mn.x, mn.y + 0.05, mn.z); }
  heroShadow.position.set(p.x, p.y + 0.05, p.z); { const k = 1 / (1 + p.jy * 0.45); heroShadow.scale.set(k, 1, k); }
  for (const m of mobs) {
    // far creatures are taken out of the scene altogether, so the renderer never walks through their parts
    if (d2(m, p) > (p.x > CAVE_X0 ? 60 : 95)) { /* underground the walls hide anything farther off anyway */ if (m.g.visible || !m.far) { m.far = true; m.g.visible = false; m.sh.visible = false; } if (!m.out && !m.temp) { scene.remove(m.g); scene.remove(m.sh); m.out = true; } continue; }
    if (m.out) { scene.add(m.g); scene.add(m.sh); m.out = false; }
    if (m.far) { m.far = false; if (!(m.dead && m.anim.dt > 5)) { m.g.visible = true; m.sh.visible = true; } }
    if (m.g.userData.human) {
      m.y = hAt(m.x, m.z); m.g.position.set(m.x, m.y, m.z); m.g.rotation.y = m.ry;
      if (m.anim.dead) { m.anim.dt = (m.anim.dt || 0) + dt; const t = Math.min(1, m.anim.dt * 3); m.g.rotation.x = -1.45 * t * t; m.g.position.y -= Math.max(0, m.anim.dt - 3) * 0.4; } else if (m.g.rotation.x) { m.g.rotation.x = 0; m.anim.dt = 0; }
      if (m.g.visible) { animHuman(m.g, m.anim, dt); if (d2(m, p) < 40) FXS.swipe(m.g, m.anim, 0xdfe6f2); steps(m, m.anim, 0, m.top / 1.9); }
      m.sh.position.set(m.x, m.y + 0.04, m.z); continue;
    }
    m.y = hAt(m.x, m.z); const sink = m.kind === 'lurker' ? Math.min(0, Math.max(-0.5, m.y)) : 0;
    m.g.position.set(m.x, Math.max(m.y, m.kind === 'lurker' ? -0.45 : m.y) - (m.kind === 'lurker' && m.y < 0 ? 0 : sink), m.z); m.g.rotation.y = m.ry;
    if (m.g.visible) { m.anim.wary = m.st !== 'idle' && m.st !== 'wander'; lie(m, dt, hAt); animCreature(m.g, m.anim, dt); const u = m.g.userData.u; if (u && !u.fly && (u.legs || u.hop)) steps(m, m.anim, u.hop ? 1 : 0, m.r / 0.55); }
    m.sh.position.set(m.x, Math.max(m.y, 0.02) + 0.04, m.z);
  }
  for (const n of npcs) {
    const nd = Math.abs(n.x - p.x) + Math.abs(n.z - p.z), nv = nd < 140 && !CITY.hides(n) && !SUN.hides(n); if (n.g.visible !== nv) { n.g.visible = nv; n.lab.visible = false; } if (nv) { if (!n.g.parent) scene.add(n.g); } else { if (n.g.parent) scene.remove(n.g); continue; }
    n.anim.idle += dt;
    if (d2(n, p) < 7 && !p.dead) n.g.rotation.y = angLerp(n.g.rotation.y, Math.atan2(p.x - n.x, p.z - n.z), dt * 3); else n.g.rotation.y = angLerp(n.g.rotation.y, n.ry, dt * 1.5);
    n.animT = (n.animT || 0) + dt; if (nd < 36 || (beatN + n.g.id) % 2) { animHuman(n.g, n.anim, n.animT); n.animT = 0; } // people across the square move every other frame
    n.mk.position.y = n.y + 3.35 + Math.sin(now * 2.2 + n.x) * 0.12;
    n.lab.visible = d2(n, p) < 26;
  }
  for (const l of W.lanterns) if (l.g.visible) { l.g.position.y = hAt(l.x, l.z) + 0.25 + Math.sin(now * 2 + l.i) * 0.12; l.g.rotation.y += dt; }
  if (W.beaconFire.visible) { const s = 1 + Math.sin(now * 13) * 0.06 + Math.sin(now * 7.3) * 0.05; W.beaconFire.children[0].scale.set(s, 1 + Math.sin(now * 9) * 0.1, s); }
  const fs = 1 + Math.sin(now * 14) * 0.08 + Math.sin(now * 5.1) * 0.06; emberT -= dt; const ember = emberT <= 0 && S.opt.gfx !== 2; if (ember) emberT = 0.18; for (const [f1, f2] of W.fires) { if (Math.abs(f1.position.x - p.x) + Math.abs(f1.position.z - p.z) > 90) continue; if (ember && Math.abs(f1.position.x - p.x) + Math.abs(f1.position.z - p.z) < 40 && Math.random() < 0.6) burst(f1.position.x + rnd(-0.2, 0.2), f1.position.y + 0.4, f1.position.z + rnd(-0.2, 0.2), 0xffa040, 1, 0.4, 1.6, 1.4, 0.13); /* Dec 25: embers drift up from fires */ f1.scale.set(fs, 2 - fs, fs); f2.scale.setScalar(0.9 + Math.sin(now * 11 + f1.position.x) * 0.1); }
  updateNodes(dt);
  W.shrineLamp.rotation.y += dt; W.shrineLamp.position.y += Math.sin(now * 2) * 0.002;
  // target ring
  const t = p.tgt;
  if (t && (t.friendly || !t.dead)) { ring.visible = true; ring.position.set(t.x, Math.max(hAt(t.x, t.z), 0.02) + 0.08, t.z); const s = (t.r || 0.5) * 2.6 + 0.6; ring.scale.set(s, 1, s); ring.rotation.y += dt * 0.8; ring.material.color.set(t.friendly ? 0x7dff86 : 0xff5a4a); }
  else ring.visible = false;
  // particles & fx
  for (let i = parts.length - 1; i >= 0; i--) { const o = parts[i]; o.t += dt; if (o.t > o.life) { scene.remove(o.s); parts.splice(i, 1); continue; } o.vy -= (o.grow ? 0.4 : 5) * dt; o.s.position.x += o.vx * dt; o.s.position.y += o.vy * dt; o.s.position.z += o.vz * dt; o.s.scale.setScalar(o.grow ? o.size * (1 + o.t / o.life * 1.4) * (1 - Math.pow(o.t / o.life, 3)) : o.size * (1 - o.t / o.life * 0.7)); }
  for (let i = fx.length - 1; i >= 0; i--) { const o = fx[i]; o.t += dt; const k = o.t / o.life; if (k >= 1) { scene.remove(o.m); o.m.geometry.dispose(); o.m.material.dispose(); fx.splice(i, 1); continue; } o.m.material.opacity = (1 - k) * 0.7; if (o.kind === 'grow') o.m.scale.setScalar(0.3 + k * o.r); }
}
const occNear = []; let camCK = 1;
// is a point open air for the camera, given that you are in a tunnel or a cave
function camFree(x, y, z) {
  const inC = x > CAVE_X0;
  for (const tb of TUBES) {
    let sx = x, sy = y, sz = z; if (inC) { if (caveAt(x, z) !== tb.c) continue; sx += tb.T.x; sy += tb.T.y; sz += tb.T.z; }
    const [s, l] = tubeSL(tb, sx, sz); if (Math.abs(l) > TUBE_HW + 6 || s < -1) continue;
    if (s <= tb.Ls) { const f = tubeFloorS(tb, Math.max(0, s)); if (Math.abs(l) < TUBE_HW - 0.5 && sy < f + TUBE_H - 0.6 && sy > f + 0.4) return true; if (inC) return false; return sy > hAtW(sx, sz) + 0.5 && sy > f + TUBE_H + (s < 12 ? 6 : 0.8); }
    if (s < tb.Ls + 60 && sy < hAtW(sx, sz) - 0.5) { const qx = sx - tb.T.x, qz = sz - tb.T.z, qy = sy - tb.T.y; return caveMargin(qx, qz) >= 0.8 && qy < caveCeil(qx, qz) - 1.6 && qy > caveFloor(qx, qz) + 0.5; }
  }
  if (inC) return caveMargin(x, z) >= 0.8 && y < caveCeil(x, z) - 1.6 && y > caveFloor(x, z) + 0.5;
  return true;
}
// the ground under the camera while you are underground: over the tunnel and its hill the walls decide, so the hill on top never lifts the camera
function groundUnder(x, z) {
  if (x > CAVE_X0) return -1e9;
  for (const tb of TUBES) { const [s, l] = tubeSL(tb, x, z); if (s > -0.5 && s < tb.Ls + 60 && Math.abs(l) < TUBE_HW + 30) return -1e9; }
  return hAt(x, z);
}
let seeK = 1; // in Frostwatch the camera stays on your side of walls, stairs and roofs
function placeCamera(dt, x, y, z) {
  const k = Math.min(CITY.see(camT.x, camT.y, camT.z, x, y, z), SUN.see(camT.x, camT.y, camT.z, x, y, z)); seeK = k < seeK ? k : seeK + (k - seeK) * (1 - Math.exp(-dt * 3));
  if (seeK > 0.999) camera.position.set(x, y, z); else camera.position.set(camT.x + (x - camT.x) * seeK, camT.y + (y - camT.y) * seeK, camT.z + (z - camT.z) * seeK);
}
function updateCamera(dt) {
  const p = player;
  tmpV.set(p.x, p.y + 1.7 + p.jy * 0.45 + (p.mounted ? 0.7 : 0) + (p.lift || 0) * 0.8, p.z); camT.lerp(tmpV, 1 - Math.exp(-dt * 12)); if (camT.distanceTo(tmpV) > 8) camT.copy(tmpV);
  const cp = Math.cos(camPitch), sp = Math.sin(camPitch);
  let cx = camT.x + Math.sin(camYaw) * cp * camDist, cz = camT.z + Math.cos(camYaw) * cp * camDist, cy = camT.y + sp * camDist;
  // keep the camera above ground along the way (underground, the tunnel and cave walls below decide instead)
  const under = camT.x > CAVE_X0 || !!tubeOf(camT.x, camT.z, 1);
  for (let k = 0.5; k <= 1.001; k += 0.25) { const x = camT.x + (cx - camT.x) * k, z = camT.z + (cz - camT.z) * k, y = camT.y + (cy - camT.y) * k, g = (under ? groundUnder(x, z) : CITY.under(x, z, camT.y) ?? SUN.under(x, z, camT.y) ?? hAt(x, z)) + 0.6; if (y < g) cy += (g - y) / k; }
  // pull in when a tree canopy, house or the tower would block the view
  let kmin = 1;
  const dx = cx - camT.x, dz = cz - camT.z, dy = cy - camT.y, L2 = dx * dx + dz * dz;
  const near = occlAround(camT.x, camT.z, camDist + 8, occNear);
  if (L2 > 0.01) for (const o of near) {
    const ox = o.x - camT.x, oz = o.z - camT.z; if (ox * ox + oz * oz > (camDist + o.r) ** 2) continue;
    const t = clamp((ox * dx + oz * dz) / L2, 0, 1), px = ox - dx * t, pz = oz - dz * t, rr = o.r * o.r; if (px * px + pz * pz > rr) continue;
    const back = Math.sqrt(Math.max(0, rr - (px * px + pz * pz)) / L2), t0 = Math.max(0.05, t - back), y = camT.y + dy * t0;
    if (y < o.y0 || y > o.y1) continue;
    if (o.ref) { stepAside(o.x, o.z); continue; }
    kmin = Math.min(kmin, t0);
  }
  for (const o of near) if (o.ref && Math.abs(o.x - camera.position.x) < o.r + 1 && Math.abs(o.z - camera.position.z) < o.r + 1 && Math.hypot(o.x - camera.position.x, o.z - camera.position.z) < o.r + 0.7) stepAside(o.x, o.z);
  camK += ((kmin < camK ? kmin : Math.max(kmin, 0.25)) - camK) * (kmin < camK ? 1 : 1 - Math.exp(-dt * 3));
  const kk = Math.max(0.28, camK); cx = camT.x + dx * kk; cz = camT.z + dz * kk; cy = camT.y + dy * kk;
  if (under || tubeOf(cx, cz)) { // underground the camera stays inside the tunnel or cave, under the roof
    const ex = cx - camT.x, ey = cy - camT.y, ez = cz - camT.z; let k = 1;
    for (let s = 0.1; s <= 1.001; s += 0.1) { if (!camFree(camT.x + ex * s, camT.y + ey * s, camT.z + ez * s)) { k = s - 0.1; break; } }
    k = Math.max(0.1, k); camCK += (k - camCK) * (1 - Math.exp(-dt * (k < camCK ? 14 : 3))); // eased, so the camera never snaps
    if (camCK < 0.999) { cx = camT.x + ex * camCK; cy = camT.y + ey * camCK; cz = camT.z + ez * camCK; }
  } else camCK += (1 - camCK) * (1 - Math.exp(-dt * 3));
  // Dec 23: in the tunnels and caves the camera turns freely like anywhere else; it only pulls in so it stays under the roof
  if (shake > 0) { shake = Math.max(0, shake - dt); cx += rnd(-1, 1) * shake * 0.5; cy += rnd(-1, 1) * shake * 0.5; }
  placeCamera(dt, cx, cy, cz); camera.lookAt(camT);
  scene.userData.sky.position.set(cx, 0, cz);
}
function updateFloats(dt) {
  for (let i = floats.length - 1; i >= 0; i--) {
    const o = floats[i]; o.t += dt; if (o.t > o.life) { o.el.remove(); floats.splice(i, 1); continue; }
    v3.set(o.x, o.y + o.t * 1.3, o.z).project(camera);
    if (v3.z > 1) { o.el.style.opacity = 0; continue; }
    const sx = (v3.x + 1) / 2 * innerWidth, sy = (1 - v3.y) / 2 * innerHeight, k = o.t / o.life;
    o.el.style.transform = `translate(${sx}px,${sy}px) translate(-50%,-50%) scale(${k < 0.12 ? 0.6 + k * 4 : 1})`; o.el.style.opacity = k > 0.7 ? (1 - k) / 0.3 : 1;
  }
}
const hpI = $('php'), hpT = $('phpt'), xpI = $('pxp'), tHp = $('thp'), tHpT = $('thpt');
let lastTxt = '';
function updateTargetFrame(force) {
  const t = player.tgt, tf = $('tf');
  if (!t || (!t.friendly && t.dead && !force)) { if (!tf.hidden) tf.hidden = true; return; }
  if (!t) return;
  tf.hidden = false; tf.className = 'panelish ' + (t.friendly ? 'friend' : 'hostile');
  $('tname').textContent = t.name; $('tlvl').textContent = t.friendly ? '' : 'Lv ' + t.lvl; $('tel').textContent = t.def && t.def.elite ? 'Elite' : '';
  if (t.friendly) { tHp.style.transform = 'scaleX(1)'; tHpT.textContent = t.d.title; }
  else { tHp.style.transform = `scaleX(${clamp(t.hp / t.max, 0, 1)})`; tHpT.textContent = Math.max(0, Math.ceil(t.hp)) + ' / ' + t.max; }
}
function updateHUD(dt) {
  const mh = maxHp();
  hpI.style.transform = `scaleX(${clamp(player.hp / mh, 0, 1)})`;
  const txt = Math.ceil(player.hp) + ' / ' + mh; if (txt !== lastTxt) { hpT.textContent = txt; lastTxt = txt; }
  xpI.style.transform = `scaleX(${S.lvl >= MAX_LVL ? 1 : clamp(S.xp / xpNeed(S.lvl), 0, 1)})`;
  $('plvl').textContent = S.lvl;
  updateTargetFrame();
  setClassButtons();
  const AA = AB(); if (fl && fl.open) flickCd(AA);
  AA.slice(0, 4).forEach((ab, i) => {
    const el = $('a' + (i + 1)), cd = ab ? player.cdm[ab.id] || 0 : 0; el.classList.toggle('lock', !ab);
    el.style.setProperty('--cd', ab ? cd / ab.cd : 0);
    const tx = ab ? (cd > 0 ? String(Math.ceil(cd)) : '') : ''; const te = el.querySelector('.t'); if (te.textContent !== tx) te.textContent = tx;
  });
  $('pot').style.setProperty('--cd', player.potCd / 20); $('potn').textContent = S.pot;
  $('a0').classList.toggle('on', player.auto && hostileAlive(player.tgt));
  $('a0t').textContent = player.tgt && player.tgt.friendly ? 'Talk' : '';
  interact = findInteract();
  const act = $('act'); if (interact) { act.hidden = false; if (act.textContent !== interact.label) act.textContent = interact.label; } else act.hidden = true;
  // area name
  let a = ZONE; for (const ar of AREAS) if (Math.hypot(player.x - ar.x, player.z - ar.z) < ar.r) { a = ar.name; break; }
  if ((biomeT -= 1) <= 0) { biomeT = 20; curBiome = biomeAt(player.x, player.z); if (AC) setBiome(curBiome); }
  if (a !== areaName) { areaName = a; $('zone').textContent = a; if (started && a !== ZONE && now - areaT > 4) { bigText(a, '', 1800); areaT = now; } }
}

// walking into a tunnel mouth takes you down into its cave; the light at the cave's far end brings you back up
let portalCd = 0;
const fadeEl = (() => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .7s ease-out;z-index:40'; document.body.appendChild(d); return d; })();
function travel(x, z, ry, title, sub) {
  portalCd = 1.6; const p = player;
  fadeEl.style.transition = 'none'; fadeEl.style.opacity = '1'; void fadeEl.offsetWidth; fadeEl.style.transition = 'opacity .8s ease-out'; fadeEl.style.opacity = '0';
  p.dash = null; p.goal = null; p.auto = false; setTarget(null); p.x = x; p.z = z; p.y = hAt(x, z); p.ry = ry; p.air = false; p.jy = 0;
  for (const mn of minions) if (!mn.dead) { mn.x = x + rnd(-1.5, 1.5); mn.z = z + rnd(-1.5, 1.5); [mn.x, mn.z] = collide(mn.x, mn.z, 0.4); mn.y = hAt(mn.x, mn.z); }
  camYaw = ry + Math.PI; camT.set(x, p.y + 1.7, z);
  curBiome = biomeAt(x, z); WX.snap(curBiome); if (AC) { snapBiome(curBiome); setBiome(curBiome); }
  cullScenery(x, z); CV.update(0, x, z); bigText(title, sub || '', 2200); sfx('ui'); saveSoon();
}
// Dec 22: at the foot of a tunnel you simply walk on into the cave: everything you see stays put, only the ground under you
// changes from the tunnel's to the cave's (the cave is drawn right there under the tunnel), so there is no break at all
function shiftAll(dx, dy, dz) {
  const p = player; p.x += dx; p.z += dz; p.y += dy;
  if (p.dash) { p.dash.fx += dx; p.dash.tx += dx; p.dash.fz += dz; p.dash.tz += dz; }
  camT.x += dx; camT.y += dy; camT.z += dz; camera.position.x += dx; camera.position.y += dy; camera.position.z += dz;
  for (const mn of minions) if (!mn.dead) { mn.x += dx; mn.z += dz; mn.y += dy; mn.g.position.x += dx; mn.g.position.y += dy; mn.g.position.z += dz; }
  CV.update(0, p.x, p.z); scene.userData.sky.position.set(camera.position.x, 0, camera.position.z);
}
// Dec 24: the whirlpool and the tornado. Walk in and you are pulled round and down under the water, or round and up into the sky,
// and you come out in the dungeon; a glowing pool at the dungeon's back door brings you out again beside them
const gritMat = () => { const m = new THREE.PointsMaterial({ color: 0x8a6a42, size: 0.42 }); m.onBeforeCompile = sh => { sh.uniforms.uTone = EVE.tone; sh.fragmentShader = 'uniform vec3 uTone;\n' + sh.fragmentShader.replace('#include <map_particle_fragment>', '{ vec2 q = gl_PointCoord - 0.5; if ( dot( q, q ) > 0.2 - 0.09 * sin( atan( q.y, q.x ) * 3.0 ) ) discard; diffuseColor.rgb *= uTone; }'); }; return m; }; // grains, not squares
const PORTAL_T = { whirl: 1.8, tornado: 2.6 };
function portalFx() {
  const out = [];
  for (const P of PORTALS) {
    const g = new THREE.Group(), y = P.kind === 'whirl' ? 0.06 : hAt(P.x, P.z) - 0.2; g.position.set(P.x, y, P.z); scene.add(g);
    const uni = { uT: { value: 0 }, uTone: EVE.tone }, kind = P.kind;
    const mat = new THREE.ShaderMaterial({ uniforms: uni, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: kind === 'whirl'
        ? 'uniform vec3 uTone; uniform float uT; varying vec2 vUv; varying vec3 vP; void main(){ float r = length(vP.xz) / 9.0; float a = atan(vP.z, vP.x) + 5.0 * log(max(r, 0.02)) - uT * 2.6; float b = smoothstep(0.35, 1.0, sin(a * 4.0)); vec3 c = mix(vec3(0.05, 0.22, 0.26), vec3(0.75, 0.95, 0.95), b * (0.35 + r * 0.6)); c = mix(vec3(0.0, 0.05, 0.08), c, smoothstep(0.0, 0.35, r)); gl_FragColor = vec4(c * uTone, (1.0 - smoothstep(0.85, 1.0, r)) * 0.92); }'
        : 'uniform vec3 uTone; uniform float uT; varying vec2 vUv; void main(){ float a = vUv.x * 6.2832 * 3.0 + vUv.y * 9.0 - uT * 5.0; float b = 0.5 + 0.5 * sin(a) * sin(vUv.x * 40.0 - uT * 7.0 + vUv.y * 20.0); vec3 c = mix(vec3(0.55, 0.44, 0.3), vec3(0.9, 0.8, 0.62), b); float al = (0.7 + 0.3 * b) * smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.85, 1.0, vUv.y)); gl_FragColor = vec4(c * uTone, al); }' });
    const parts = [];
    if (kind === 'whirl') { // a funnel of spinning water sinking into the dark
      const fg = new THREE.CylinderGeometry(9, 0.6, 5, 48, 8, true); fg.translate(0, -2.5, 0); const f = new THREE.Mesh(fg, mat); f.renderOrder = 3; g.add(f);
      const disc = new THREE.Mesh(new THREE.RingGeometry(0.1, 9, 48, 4).rotateX(-Math.PI / 2), mat); disc.position.y = 0.1; disc.renderOrder = 3; g.add(disc);
      for (let i = 0; i < 3; i++) { const fr = new THREE.Mesh(new THREE.TorusGeometry(9.2 - i * 2.6, 0.18, 6, 48).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xe8fbff, transparent: true, opacity: 0.55 - i * 0.12 })); fr.position.y = 0.14; fr.renderOrder = 4; fr.userData.sp = 1.2 + i * 0.6; fr.onBeforeRender = () => { const t = EVE.tone.value; fr.material.color.setRGB(0.807 * t.r, 0.965 * t.g, t.b); }; g.add(fr); parts.push(fr); } // white foam rings circling the funnel
    } else { // a tall funnel of sand, wide at the top, two layers turning against each other, with grit circling it
      for (const [k, sp] of [[1, 1], [0.92, -0.7]]) { const tg = new THREE.CylinderGeometry(26 * k, 3.4 * k, 90, 40, 12, true); tg.translate(0, 45, 0); const t = new THREE.Mesh(tg, mat); t.userData.sp = sp; t.renderOrder = 3; g.add(t); parts.push(t); }
      const n = 160, pp = new Float32Array(n * 3), meta = []; for (let i = 0; i < n; i++) meta.push([Math.random() * 6.283, Math.random() * 85, 0.5 + Math.random()]);
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); const pts = new THREE.Points(pg, gritMat()); pts.frustumCulled = false; g.add(pts);
      g.userData.grit = { pg, pp, meta };
    }
    out.push({ P, g, uni, parts });
  }
  return out;
}
const PFX = portalFx();
function updatePortalFx(dt) {
  for (const f of PFX) { f.uni.uT.value += dt; f.g.visible = Math.abs(f.P.x - camera.position.x) + Math.abs(f.P.z - camera.position.z) < 420 && player.x < CAVE_X0;
    for (const t of f.parts) t.rotation.y += dt * t.userData.sp * 1.6;
    const gr = f.g.userData.grit; if (gr && f.g.visible) { for (let i = 0; i < gr.meta.length; i++) { const m = gr.meta[i]; m[0] += dt * (2.4 / m[2]); m[1] += dt * 6; if (m[1] > 88) m[1] = 0; const r = 2.5 + m[1] * 0.27; gr.pp[i * 3] = Math.cos(m[0]) * r; gr.pp[i * 3 + 1] = m[1]; gr.pp[i * 3 + 2] = Math.sin(m[0]) * r; } gr.pg.attributes.position.needsUpdate = true; }
  }
  for (const c of CV.caves) if (c.backDoor) c.backDoor.rotation.y += dt * 1.5;
}
// the glowing pool at each portal dungeon's back door
for (const P of PORTALS) { const c = caveById(P.cave); if (!c) continue; const E = c.exitRoom, ring = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.25, 8, 32).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: P.kind === 'whirl' ? 0x5ad8ff : 0xffffff })); const pool = new THREE.Mesh(new THREE.CircleGeometry(2.5, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: P.kind === 'whirl' ? 0x2a8aa8 : 0xd8ecff, transparent: true, opacity: 0.75 })); const gp = new THREE.Group(); gp.add(ring, pool); gp.position.set(E.x, caveFloor(E.x, E.z) + 0.12, E.z); c.grp.add(gp); c.backDoor = gp; c.portal = P; }
// Dec 24: the Sunken Temple's beam of sunlight stays fixed over the temple and can be seen from anywhere in the desert.
// Past the drawing distance it is drawn nearer and smaller in exact proportion, which looks the same as the real beam
// standing in its real place, so it never moves with you. The temple itself is only drawn at the usual distance.
const TEMPLE_W = (() => { const [x, z] = WP(-62, 436); return { x, z }; })();
const BEAM_H = 240, BEAM_NEAR = 140;
const templeBeam = (() => {
  const g = new THREE.Group(), mt = new THREE.MeshBasicMaterial({ color: 0xffe8a0, transparent: true, opacity: 0.34, fog: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
  mt.vertexColors = true; const beam = new THREE.Mesh(softBeam(BEAM_H), mt); beam.position.y = 40 + BEAM_H / 2; beam.renderOrder = 2; g.add(beam);
  g.userData.mt = mt; g.userData.beam = beam; g.visible = false; scene.add(g); return g; })();
function updateTempleFar() {
  const c = camera.position, dx = TEMPLE_W.x - c.x, dz = TEMPLE_W.z - c.z, D = Math.hypot(dx, dz), inDes = UP(c.x, c.z)[1] > 150 && c.x < CAVE_X0 && !(selOpen && selModel);
  templeBeam.visible = inDes; if (!inDes) return; templeBeam.rotation.y = Math.atan2(-dx, -dz);
  const by = hAtW(TEMPLE_W.x, TEMPLE_W.z) - 0.6;
  if (D <= BEAM_NEAR) { templeBeam.position.set(TEMPLE_W.x, by, TEMPLE_W.z); templeBeam.scale.set(1, 1, 1); templeBeam.userData.mt.opacity = 0.34; return; }
  const k = BEAM_NEAR / D, wide = Math.min(3, D / BEAM_NEAR); // a little wider far off so it is not lost on a phone screen; its height and base stay true
  templeBeam.position.set(c.x + dx * k, c.y + (by - c.y) * k, c.z + dz * k); templeBeam.scale.set(k * wide, k, k * wide); templeBeam.userData.mt.opacity = Math.min(0.55, 0.34 + D / 4000);
}
function startPortal(P) { const p = player; dismount(''); p.portal = { P, t: 0 }; p.goal = null; p.auto = false; setTarget(null); sfx(P.kind === 'whirl' ? 'wail' : 'dash'); toast(P.kind === 'whirl' ? 'The whirlpool drags you under!' : 'The tornado lifts you off your feet!', 'q', 2200); }
function updatePortalRide(dt) {
  const p = player, o = p.portal; if (!o) return; o.t += dt; const P = o.P, T = PORTAL_T[P.kind], k = Math.min(1, o.t / T);
  p.x += (P.x - p.x) * Math.min(1, dt * 3); p.z += (P.z - p.z) * Math.min(1, dt * 3); p.ry += dt * (5 + o.t * 7); p.jy = 0; p.air = false;
  p.lift = P.kind === 'whirl' ? -k * k * 3.2 : k * k * 46;
  if (P.kind === 'tornado') { camDist += (16 - camDist) * Math.min(1, dt * 2); camPitch += (0.15 - camPitch) * Math.min(1, dt * 2); }
  fadeEl.style.transition = 'none'; fadeEl.style.background = P.kind === 'whirl' ? '#0a3a4a' : '#f4f0e6'; fadeEl.style.opacity = String(Math.max(0, (k - 0.55) / 0.45));
  if (o.t >= T) { const c = caveById(P.cave); p.portal = null; p.lift = 0; travel(c.arrive.x, c.arrive.z, 0, c.name, P.kind === 'whirl' ? 'You surface in a flooded hall far below Blackmire' : 'You land on a hall of clouds above the storm'); setTimeout(() => { fadeEl.style.background = '#000'; }, 900); camDist = 10.5; camPitch = 0.42; }
}
function checkPortals() {
  const p = player; if (p.dead) return;
  if (p.portal || (p.cart && p.cart.ph !== 'away')) return;
  if (portalCd <= 0 && p.x < CAVE_X0) for (const P of PORTALS) if (Math.hypot(p.x - P.x, p.z - P.z) < P.r) { startPortal(P); return; }
  if (portalCd <= 0 && p.x > CAVE_X0) { const c = caveAt(p.x, p.z); if (c && c.portal) { const E = c.exitRoom; if (Math.hypot(p.x - E.x, p.z - E.z) < 2.6) { const P = c.portal; travel(P.x, P.z - P.r - 14, Math.PI, P.kind === 'whirl' ? 'Blackmire' : 'The Glittering Saltpan', 'Back out under the open sky'); portalCd = 5; return; } } }
  for (const tb of TUBES) {
    if (p.x < CAVE_X0) { const [s, l] = tubeSL(tb, p.x, p.z); if (Math.abs(l) < TUBE_HW + 1 && s > tb.Ls + 0.3 && s < tb.Ls + 4) { shiftAll(-tb.T.x, -tb.T.y, -tb.T.z); return; } }
    else if (caveAt(p.x, p.z) === tb.c) { const [s, l] = tubeSL(tb, p.x + tb.T.x, p.z + tb.T.z); if (Math.abs(l) < TUBE_HW + 1 && s < tb.Ls - 0.3 && s > tb.Ls - 6) { shiftAll(tb.T.x, tb.T.y, tb.T.z); return; } }
  }
}
// ---------------- playing together (Dec 23) ----------------
// other players walk, fight and level in your world; creatures are shared: hits, kills and the creature a player
// is fighting are sent to everyone, so all phones see one fight, and everyone nearby gets the kill and quest credit
const NET = makeNet();
const others = new Map();
let atkSeq = 0, castSeq = 0, lastAtkV = 0, lastCastV = 0, mbT = 0, infoT = 0, infoSig = '', mpRenderT = 0;
const r2 = v => Math.round(v * 100) / 100;
const mpOn = () => NET.state === 'on';
const ownedHere = m => !m.dead && !m.temp && (m.st === 'chase' || m.st === 'return') && !(m.net && now - m.net.t < 1.2);
function myInfo() {
  const eq = {}; for (const k of ['w', 'a', 'c']) if (S.eq[k]) eq[k] = { n: S.eq[k].n, k, r: S.eq[k].r, l: S.eq[k].l, t: S.eq[k].t };
  return { name: String(myName()).slice(0, 18), hero: S.hero, tree: mainTree(), lvl: S.lvl, eq, app: S.app };
}
function cleanInfo(i) {
  if (!i || typeof i !== 'object') return null;
  const eq = {}; if (i.eq && typeof i.eq === 'object') for (const k of ['w', 'a', 'c']) { const it = cleanItem(i.eq[k]); if (it) eq[k] = it; }
  return { name: String(i.name || 'Warden').replace(/[\u0000-\u001f]/g, '').slice(0, 18) || 'Warden', hero: HERO_IDS.includes(i.hero) ? i.hero : 'bram', app: cleanApp(i.app), tree: TREE_IDS.includes(i.tree) ? i.tree : 'valor', lvl: clamp(Math.floor(+i.lvl) || 1, 1, MAX_LVL), eq };
}
NET.myState = () => { const p = player; return [r2(p.x), r2(p.y + p.jy), r2(p.z), r2(p.ry), r2(p.anim.speed), atkSeq, castSeq, p.anim.cast2 ? 1 : 0, Math.max(0, Math.round(p.hp)), maxHp(), p.dead ? 1 : 0, p.mounted ? 1 : 0]; };
NET.worldState = () => { const a = []; for (const m of MOBI.values()) if ((m.life || 0) > 0 || m.dead) a.push([m.id, m.life || 0, m.dead ? Math.max(0.5, r2(m.respawn)) : -1]); return { m: a, h: r2(HR.h) }; };
function otherFor(id) {
  const info = cleanInfo(NET.roster.get(id)); if (!info || id === NET.me) return null;
  let o = others.get(id);
  if (!o) { o = { id, x: 0, y: 0, z: 0, ry: 0, tx: 0, ty: 0, tz: 0, tr: 0, have: false, aSeq: -1, cSeq: -1, hp: 1, max: 1, dead: false, sig: '', lt: '', bubT: 0, anim: { speed: 0, atk: 0, atkDur: 0.42, cast: 0, cast2: 0 } }; others.set(id, o); }
  o.info = info;
  const sig = info.hero + '|' + info.tree + '|' + JSON.stringify(info.eq) + JSON.stringify(info.app);
  if (sig !== o.sig) { if (o.g) scene.remove(o.g); o.g = slimHero(hero(info.eq, HERO(info.hero).look, info.tree, info.app)); o.g.visible = false; scene.add(o.g); o.sig = sig; if (!o.sh) { o.sh = shadow(0.6); o.sh.visible = false; scene.add(o.sh); } }
  const lt = info.name + '|' + info.lvl;
  if (lt !== o.lt) { if (o.lab) { scene.remove(o.lab); o.lab.material.map.dispose(); o.lab.material.dispose(); } o.lab = label(info.name, '#8fd0ff', 'Level ' + info.lvl); o.lab.visible = false; scene.add(o.lab); o.lt = lt; }
  return o;
}
function dropOther(id) { const o = others.get(id); if (!o) return; for (const k of ['g', 'sh', 'lab', 'bub', 'steed']) if (o[k]) scene.remove(o[k]); others.delete(id); }
function setParty() {
  const n = mpOn() ? clamp(NET.roster.size, 1, MAX_PLAYERS) : 1;
  partyN = n;
}
NET.on('status', () => { setParty(); if (!mpOn()) for (const id of [...others.keys()]) dropOther(id); renderMp(); mpPill(); });
NET.on('joined', (id, info) => { if (id === NET.me) return; const o = otherFor(id); if (o && started) toast(`<b>${esc(o.info.name)}</b> joined the game`, '', 2600); setParty(); renderMp(); mpPill(); });
NET.on('info', id => { otherFor(id); renderMp(); });
NET.on('left', id => { const o = others.get(id); if (o && started) toast(`<b>${esc(o.info.name)}</b> left the game`, '', 2600); dropOther(id); setParty(); renderMp(); mpPill(); });
NET.on('error', msg => { toast(esc(msg), 'r', 4200); });
NET.on('st', (id, s) => {
  if (!Array.isArray(s) || s.length < 11) return; const o = others.get(id) || otherFor(id); if (!o) return;
  const [x, y, z, ry, sp, aq, cq, c2, hp, mx, dead] = s.map(v => +v || 0);
  if (!isFinite(x + y + z)) return;
  o.tx = x; o.ty = y; o.tz = z; o.tr = ry; o.anim.speed = clamp(sp, 0, 26); o.mounted = !!+s[11] && !dead; o.anim.ride = o.mounted; o.hp = hp; o.max = Math.max(1, mx); o.dead = !!dead;
  if (!o.have || Math.hypot(o.x - x, o.z - z) > 25) { o.x = x; o.y = y; o.z = z; o.ry = ry; o.have = true; }
  if (o.aSeq >= 0 && aq !== o.aSeq) { const across = now - (o.arcT ?? -9) < 0.3; o.anim.side = across ? 1 : 0; o.anim.atk = o.anim.atkDur * (across ? 0.8 : 1); o.anim.la = 0; } o.aSeq = aq;
  if (o.cSeq >= 0 && cq !== o.cSeq) { o.anim.cast = 0.5; o.anim.cast2 = c2; } o.cSeq = cq;
});
let hourN = 0; const hostHour = h => { if (NET.isHost || HR.dark || !(h >= 0 && h < 24)) return; let off = h - HR.h; if (off > 12) off -= 24; if (off < -12) off += 24; HR.h = Math.abs(off) > 0.15 ? h : (HR.h + off * 0.3 + 24) % 24; }; // everybody keeps the host's hour
NET.on('hr', m => { if (m.f === NET.hostId || !m.f) hostHour(+m.h); });
NET.on('welcome', m => {
  if (m.world) hostHour(+m.world.h);
  for (const [id] of NET.roster) if (id !== NET.me) otherFor(id);
  // take the host's world: which creatures are down and where the ones that came back stand
  const w = m.world && Array.isArray(m.world.m) ? m.world.m : [], got = new Map(w.filter(e => Array.isArray(e)).map(e => [+e[0], e]));
  for (const mb of MOBI.values()) {
    const e = got.get(mb.id), life = e ? Math.max(0, Math.floor(+e[1]) || 0) : 0, rs = e ? +e[2] : -1;
    if ((mb.life || 0) === life && !mb.dead && rs < 0) continue;
    mb.life = life; mb.net = null; mb.stun = 0; mb.dot = null; mb.slamT = 0;
    if (life > 0) respawnSpot(mb); else { mb.x = mb.sx = mb.home0[0]; mb.z = mb.sz = mb.home0[1]; mb.base = mb.home0[2]; mb.sc = -1; }
    if (rs > 0) { mb.dead = true; mb.hp = 0; mb.anim.dead = true; mb.anim.dt = 9; mb.respawn = Math.min(rs, 600); mb.st = 'dead'; mb.g.visible = false; mb.sh.visible = false; }
    else { mb.dead = false; mb.anim.dead = false; mb.anim.dt = 0; mb.st = 'idle'; mb.sc = -1; scaleMob(mb); mb.hp = mb.max; if (!mb.far) { mb.g.visible = true; mb.sh.visible = true; } }
    if (player.tgt === mb) setTarget(null);
  }
  toast(`Joined <b>${esc(NET.code)}</b> with ${NET.roster.size - 1} other player${NET.roster.size === 2 ? '' : 's'}`, 'q', 3200);
});
// someone hit or killed a creature
function mpHit(m, d) { (m.hitBy || (m.hitBy = {}))[NET.me || 'me'] = now; if (mpOn()) NET.send({ t: 'h', i: m.id, d }); }
function mpKill(m) { if (mpOn()) NET.send({ t: 'k', i: m.id }); }
NET.on('h', msg => {
  const m = MOBI.get(+msg.i), d = Math.floor(+msg.d); if (!m || m.dead || !(d > 0)) return;
  m.hp -= Math.min(d, 1e6); m.anim.hit = 0.18; (m.hitBy || (m.hitBy = {}))[msg.f] = now;
  if (d2(m, player) < 30) floatText(String(d), m.x, m.y + m.top * 0.8, m.z, 'ally');
  if (m.hp <= 0) remoteKill(m);
});
NET.on('k', msg => { const m = MOBI.get(+msg.i); if (m) remoteKill(m); });
function remoteKill(m) {
  if (m.dead) return;
  // a kill close to you counts for you too: experience, gold, loot of your own and quest credit, like a party
  if (!player.dead && d2(m, player) < 45 && Math.abs(m.y - player.y) < 14) { killMob(m, true); return; }
  m.dead = true; m.hp = 0; m.anim.dead = true; m.anim.dt = 0; m.respawn = m.def.respawn || 24; m.st = 'dead'; m.net = null; m.dot = null; m.slamT = 0; call(m, 'Die');
  if (player.tgt === m) setTarget(null);
}
function fightersTick(m, dt) {
  m.pkT = (m.pkT || 0) - dt; if (m.pkT > 0) return; m.pkT = 0.5;
  const w = L => clamp(1 - 0.12 * (m.lvl - L), 0.25, 1), hb = m.hitBy || {}, me = NET.me || 'me';
  let k = player.dead ? 0 : w(S.lvl);
  for (const o of others.values()) if (o.have && !o.dead && hb[o.id] > now - 10 && d2(o, m) < 40) k += w(o.info.lvl);
  k = Math.round(Math.max(1, k) * 20) / 20;
  if (k > (m.pk || 1)) { m.pk = k; scaleMob(m); } // only grows during a fight, so stepping away doesn't heal it
}
function mpHandOff(m) {
  if (!mpOn() || m.temp || m.dead) return false;
  let best = null, bd = 45;
  for (const o of others.values()) { if (!o.have || o.dead || (o.x > CAVE_X0) !== (m.x > CAVE_X0)) continue; const d = d2(o, m); if (d < bd) { bd = d; best = o; } }
  if (!best) return false;
  NET.send({ t: 'hand', i: m.id, to: best.id, x: r2(m.x), z: r2(m.z), hp: Math.max(1, Math.round(m.hp)) });
  m.net = { t: now + 1.5, x: m.x, z: m.z, ry: m.ry, from: best.id }; m.st = 'chase'; m.foe = null; m.charging = 0;
  return true;
}
NET.on('hand', msg => {
  if (msg.to !== NET.me) return;
  const m = MOBI.get(+msg.i); if (!m || m.dead || player.dead) return;
  const x = +msg.x, z = +msg.z; if (isFinite(x + z) && Math.hypot(m.x - x, m.z - z) < 30) { m.x = x; m.z = z; }
  if (+msg.hp > 0) m.hp = Math.min(m.max, +msg.hp);
  m.net = null; m.st = 'chase'; m.foe = null; m.atkT = Math.max(m.atkT, 0.8); m.stuckT = 0;
  if (!hostileAlive(player.tgt)) { setTarget(m); player.auto = true; }
});
// the creatures someone is fighting move on everyone's screen the way they move on that player's
NET.on('mb', (msg, from) => {
  if (!Array.isArray(msg.m)) return;
  for (const e of msg.m.slice(0, 40)) {
    if (!Array.isArray(e)) continue; const m = MOBI.get(+e[0]); if (!m || m.dead) continue;
    if (ownedHere(m) && !(String(from) < String(NET.me))) continue; // both pulled it at once: the lower id keeps it
    const [, x, z, ry, st, aq, hp, pk] = e.map(v => +v || 0); if (!isFinite(x + z)) continue;
    if (pk >= 1 && pk <= MAX_PLAYERS && pk !== (m.pk || 1)) { m.pk = pk; scaleMob(m); }
    if (!m.net && Math.hypot(m.x - x, m.z - z) > 20) { m.x = x; m.z = z; }
    if (m.net && m.netA !== undefined && aq !== m.netA) { m.anim.atk = m.anim.atkDur; call(m, 'Strike'); }
    m.net = { t: now, x, z, ry, from }; m.netA = aq; m.st = st ? 'return' : 'chase';
    if (hp > 0) m.hp = Math.min(m.max, hp);
  }
});
function netMob(m, dt) {
  const n = m.net, dx = n.x - m.x, dz = n.z - m.z, d = Math.hypot(dx, dz), k = 1 - Math.exp(-dt * 9);
  if (d > 14) { m.x = n.x; m.z = n.z; } else { m.x += dx * k; m.z += dz * k; }
  m.anim.speed = Math.min(m.def.move * 2.7, d * k / Math.max(dt, 1e-3)); m.ry = angLerp(m.ry, n.ry, dt * 10);
  if (m.st === 'return') m.hp = Math.min(m.max, m.hp + m.max * dt * 0.5);
}
// a friend's spells: only drawn, never felt here (their hits come as 'h'). Nothing is taken on trust: what is far from them or out of measure is left out
NET.on('fx', (msg, from) => {
  const o = others.get(from); if (!o || !o.have || !Array.isArray(msg.a) || !o.g || !o.g.visible) return;
  if (!(now - o.fxT < 1)) { o.fxT = now; o.fxN = 0; } // at most so many a second
  const num = (v, a, b) => { v = +v; return isFinite(v) ? clamp(v, a, b) : a; }, near = (x, z) => Math.hypot(+x - o.tx, +z - o.tz) < 45, col = v => (+v || 0) & 0xffffff;
  const who = w => w === 'me' ? o : Array.isArray(w) && near(w[0], w[2]) ? { x: +w[0], y: num(w[1], -50, 400), z: +w[2], top: 1.5, r: 0.4 } : MOBI.get(+w);
  for (const e of msg.a.slice(0, 60)) {
    if (!Array.isArray(e) || ++o.fxN > 150) continue; const [k, x, y, z, a, b, c, d, s] = e;
    if (k === 's') { const t = who(x), f = who(z); if (!SHOT[y] || !Object.hasOwn(SHOT, y) || !t || !f || !near(t.x, t.z) || !near(f.x, f.z)) continue; if (f === o) shoot(t, y, null, { x: o.x + Math.sin(o.ry) * 0.5 - Math.cos(o.ry) * 0.3, z: o.z + Math.cos(o.ry) * 0.5 + Math.sin(o.ry) * 0.3, y: o.y, top: 2.25 }); else shoot(t, y, null, f); continue; }
    if (k === 'f') { if (near(x, y)) fallArrow(+x, +y, num(z, 0, 2)); continue; }
    if (!near(x, z) || !isFinite(+y)) continue;
    if (k === 'b') burst(+x, +y, +z, col(a), Math.round(num(b, 1, 30)), num(c, 0, 8), num(d, 0, 6), num(s, 0.1, 2), num(e[9], 0.05, 1));
    else if (k === 'a') { arcFx(+x, +y, +z, num(a, -10, 10)); o.arcT = now; if (o.anim.atk > o.anim.atkDur * 0.65) o.anim.side = 1; }
    else if (k === 'o') sphereFx(+x, +y, +z, num(a, 0.2, 14), col(b), num(c, 0.1, 2));
    else if (k === 'r') ringFx(+x, +y, +z, num(a, 0.2, 14), col(b), num(c, 0.1, 2));
  }
});
NET.on('c', (msg, from) => {
  const o = others.get(from) || otherFor(from); const txt = String(msg.s || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 80); if (!txt) return;
  toast(`<b>${esc(o ? o.info.name : 'Player')}:</b> ${esc(txt)}`, 'q', 5000); if (o) bubble(o, txt);
  chatLog.push([o ? o.info.name : 'Player', txt]); if (chatLog.length > 6) chatLog.shift(); renderMp();
});
const chatLog = [];
function bubble(o, txt) { if (o.bub) { scene.remove(o.bub); o.bub.material.map.dispose(); o.bub.material.dispose(); } o.bub = label(txt.length > 22 ? txt.slice(0, 21) + '…' : txt, '#fff3c8'); o.bub.scale.set(3.4, 0.85, 1); scene.add(o.bub); o.bubT = 6; }
function mpUpdate(dt) {
  if (player.anim.atk > lastAtkV + 0.01) atkSeq++; lastAtkV = player.anim.atk;
  if (player.anim.cast > lastCastV + 0.01) castSeq++; lastCastV = player.anim.cast;
  if (!mpOn()) { drawn.length = 0; return; }
  if (drawn.length) NET.send({ t: 'fx', a: drawn.splice(0, 60) });
  infoT -= dt; if (infoT <= 0) { infoT = 1; const i = myInfo(), sg = JSON.stringify(i); if (sg !== infoSig) { infoSig = sg; if (NET.isHost) { NET.roster.set(NET.me, Object.assign(i, { st: (NET.roster.get(NET.me) || {}).st })); NET.send({ t: 'info', info: i }); } else NET.send({ t: 'hi', info: i }); } }
  mbT -= dt;
  if (mbT <= 0) { mbT = 0.125; const a = []; for (const m of MOBI.values()) { if (!ownedHere(m)) continue; a.push([m.id, r2(m.x), r2(m.z), r2(m.ry), m.st === 'return' ? 1 : 0, m.aSeq || 0, Math.max(1, Math.round(m.hp)), r2(m.pk || 1)]); if (a.length >= 40) break; } if (a.length) NET.send({ t: 'mb', m: a }); }
  const p = player, k = 1 - Math.exp(-dt * 10);
  for (const o of others.values()) {
    if (!o.have) continue;
    o.x += (o.tx - o.x) * k; o.z += (o.tz - o.z) * k; o.y += (o.ty - o.y) * k; o.ry = angLerp(o.ry, o.tr, dt * 12);
    o.anim.atk = Math.max(0, o.anim.atk - dt); o.anim.cast = Math.max(0, o.anim.cast - dt); if (o.anim.cast <= 0) o.anim.cast2 = 0;
    const vis = Math.abs(o.x - p.x) + Math.abs(o.z - p.z) < 130 && (o.x > CAVE_X0) === (p.x > CAVE_X0);
    o.g.visible = o.sh.visible = vis; o.lab.visible = vis && d2(o, p) < 40; if (o.steed) o.steed.visible = vis && o.mounted;
    if (o.bub) { o.bubT -= dt; o.bub.visible = vis && o.bubT > 0; o.bub.position.set(o.x, o.y + 3.25, o.z); if (o.bubT <= 0) { scene.remove(o.bub); o.bub = null; } }
    if (!vis) continue;
    const gy = hAt(o.x, o.z);
    o.g.position.set(o.x, Math.max(o.y, gy - 0.2) + (o.mounted ? SEAT - HIP_Y + (o.steed ? hopY(o.steed) : 0) : 0), o.z); o.g.rotation.y = o.ry;
    if (o.mounted && !o.steed) { o.steed = mkSteed(); o.sa = { speed: 0 }; scene.add(o.steed); }
    if (o.steed) { o.steed.visible = o.mounted; if (o.mounted) { o.steed.position.set(o.x, Math.max(o.y, gy - 0.2), o.z); o.steed.rotation.y = o.ry; o.sa.speed = o.anim.speed * 0.5; o.sa.k = 2; animCreature(o.steed, o.sa, dt); } }
    if (o.dead) { o.g.position.y = gy - 0.4; o.g.rotation.x = -1.3; o.anim.speed = 0; } else o.g.rotation.x = 0;
    animHuman(o.g, o.anim, dt); FXS.swipe(o.g, o.anim, 0xffe6bc); if (!o.mounted && !o.dead) steps(o, o.anim, 0, 1);
    o.sh.position.set(o.x, gy + 0.05, o.z); o.lab.position.set(o.x, Math.max(o.y, gy) + 2.6, o.z);
  }
  mpRenderT -= dt; if (mpRenderT <= 0) { mpRenderT = 1; if (panelOpen === 'mp') renderMp(true); if (panelOpen === 'map') drawBigMap(); mpPill(); }
}
// ---- the Play together sheet ----
let mpJoinCode = cleanCode(new URLSearchParams(location.search).get('room'));
function mpPill() {
  const el = $('mpPill'); if (!el) return;
  el.hidden = !(started && NET.state !== 'off');
  el.textContent = NET.state === 'on' ? `${NET.roster.size} player${NET.roster.size === 1 ? '' : 's'} · ${NET.code}` : 'Connecting…';
}
function renderMp(soft) {
  const b = $('mpBody'); if (!b || !S) return;
  const name = esc(myName());
  if (soft && document.activeElement && b.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return; // don't wipe what they're typing
  if (NET.state === 'off') {
    b.innerHTML = `<label class="mpl">Your name<input id="mpName" maxlength="18" value="${name}" autocomplete="off"></label>
      <div class="btnrow"><button class="btn" id="mpHost">Host a game</button></div>
      <div class="mpor">or join a friend's game</div>
      <div class="btnrow"><input id="mpCode" class="mpcode" maxlength="5" placeholder="CODE" value="${esc(mpJoinCode)}" autocomplete="off" autocapitalize="characters"><button class="btn alt" id="mpJoin">Join</button></div>
      ${NET.err ? `<p class="mperr">${esc(NET.err)}</p>` : ''}
      <p class="mpnote">Up to ${MAX_PLAYERS} players in the same world. Everyone keeps their own hero, loot and quests, and kills near you count for you too. A creature gets a little tougher for each player fighting it, and the experience is shared, so groups level a bit faster than alone.</p>`;
    const nm = () => { const v = $('mpName').value.trim().slice(0, 18); S.opt.mpName = v; saveSoon(); };
    $('mpHost').onclick = () => { nm(); audioInit(); NET.host(myInfo()); infoSig = ''; };
    $('mpJoin').onclick = () => { nm(); audioInit(); const c = cleanCode($('mpCode').value); if (c.length < 5) { NET.err = 'Codes are 5 letters and numbers.'; renderMp(); return; } mpJoinCode = c; NET.join(c, myInfo()); infoSig = ''; };
    return;
  }
  if (NET.state === 'connecting') {
    b.innerHTML = `<p class="mpbig">${NET.isHost ? 'Opening a room…' : 'Joining ' + esc(NET.code) + '…'}</p><div class="btnrow"><button class="btn alt" id="mpLeave">Cancel</button></div>`;
    $('mpLeave').onclick = () => NET.leave(); return;
  }
  const rows = [...NET.roster.keys()].map(id => {
    if (id === NET.me) return `<div class="mprow"><span class="mpn">${name} <i>(you)</i></span><span>Level ${S.lvl}</span><span></span></div>`;
    const o = others.get(id); if (!o) return '';
    const far = o.have ? Math.round(d2(o, player)) : null, hp = Math.round(o.hp / o.max * 100);
    return `<div class="mprow"><span class="mpn">${esc(o.info.name)}</span><span>Level ${o.info.lvl} · ${o.dead ? 'down' : hp + '%'}${far !== null ? ' · ' + far + ' steps' : ''}</span><span>${o.have ? `<button class="btn alt small" data-meet="${esc(id)}">Meet up</button>` : ''}</span></div>`;
  }).join('');
  b.innerHTML = `<div class="mpcodebox"><div class="mpcl">Room code</div><div class="mpbig">${esc(NET.code)}</div>${navigator.clipboard ? '<button class="btn alt small" id="mpCopy">Copy invite link</button>' : ''}</div>
    <div class="mpl">${NET.roster.size} of ${MAX_PLAYERS} players · creatures get tougher only for the players fighting them</div>${rows}
    <div class="mpchat">${chatLog.map(([n, t]) => `<div><b>${esc(n)}:</b> ${esc(t)}</div>`).join('')}</div>
    <div class="btnrow"><input id="mpSay" maxlength="80" placeholder="Say something" autocomplete="off"><button class="btn alt small" id="mpSend">Send</button></div>
    <div class="btnrow"><button class="btn alt" id="mpLeave" style="color:#ff9f8a">${NET.isHost ? 'End the game for everyone' : 'Leave the game'}</button></div>`;
  $('mpLeave').onclick = () => { NET.leave(); toast('You left the game', '', 2200); };
  const say = () => { const t = $('mpSay').value.trim().slice(0, 80); if (!t) return; NET.send({ t: 'c', s: t }); chatLog.push([myName(), t]); if (chatLog.length > 6) chatLog.shift(); $('mpSay').value = ''; renderMp(); };
  $('mpSend').onclick = say; $('mpSay').onkeydown = e => { if (e.key === 'Enter') say(); };
  if ($('mpCopy')) $('mpCopy').onclick = () => { navigator.clipboard.writeText(location.origin + location.pathname + '?room=' + NET.code).then(() => toast('Invite link copied', '', 2000), () => toast('Couldn\'t copy. Share the code instead.', 'r', 2400)); };
  b.querySelectorAll('[data-meet]').forEach(btn => btn.onclick = () => {
    const o = others.get(btn.dataset.meet); if (!o || !o.have) return;
    if (player.inCombat) { toast('Finish your fight first', 'r', 2000); return; }
    const a = Math.random() * 6.28; let x = o.tx + Math.cos(a) * 2.2, z = o.tz + Math.sin(a) * 2.2; [x, z] = collide(x, z, 0.45);
    closeSheets(); travel(x, z, Math.atan2(o.tx - x, o.tz - z), 'Met up', 'with ' + o.info.name);
  });
}
function openMp() { openSheet('mp'); renderMp(); }

function startPace() {
  const KEY = 'adkiller.lantern.pace3';
  paceG = makePace({ first: PC ? 0 : 1,
    mem: { get() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }, set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { } } },
    apply(l) { if (S && S.opt.gfx !== 0) return; const r = prFor(l.r); if (r !== pr) { pr = r; renderer.setPixelRatio(pr); resize(); } setShadows(true); reachShadows(l.shadow); shK = l.shadow; farW = l.far; grassW = l.grass; } });
  fpsG = fpsBox(document, 'adkiller.lantern.fps', () => `, screen ${paceG.hz}, sharpness ${Math.round(100 * pr / topPr())}%`);
  $('bQual').insertAdjacentHTML('afterend', '<button class="btn alt" id="bFps"></button>'); const lab = () => { $('bFps').textContent = 'Show fps: ' + (fpsG.on ? 'on' : 'off'); }; $('bFps').onclick = () => { fpsG.toggle(); lab(); }; lab();
  if (canFull) { $('bQual').insertAdjacentHTML('afterend', '<button class="btn alt" id="bFull"></button>'); const say = () => { $('bFull').textContent = 'Full sharpness: ' + (fullOn ? 'on' : 'off'); }; say();
    $('bFull').onclick = () => { fullOn = !fullOn; try { localStorage.setItem(FULL_KEY, fullOn ? '1' : '0'); } catch (e) { } say(); if (S.opt.gfx === 2) { if (fullOn) toast('Full sharpness shows with graphics on auto or sharp.', 'q', 2600); return; } pr = topPr(); renderer.setPixelRatio(pr); resize(); applyGfx(); if (fullOn) toast('Sharper picture, more work for your phone. If it stutters, turn this off.', 'q', 3200); }; }
  warmG = makeWarm(renderer, scene, camera); onShown(m => { for (const q of m.children.length ? m.children : [m]) warmG.add(q); }); freezeWorld(scene, landCells); cullSparks(scene); warmG.paints([...mobs.map(m => m.g), ...landCells.map(c => c.m)]);
}
// once a frame: true when the picture should be drawn
function paceStep(t) {
  if (!paceG) startPace();
  const ms = t - paceT; paceT = t; beatN++; fpsG.frame(ms); const see = paceG.frame(ms, started && !paused);
  if (see) { const k = (paceG.hz > 75 ? 2 : 1) * (shK > 1 ? 1 : shK ? 2 : 3); /* never switched off on the way: that makes every paint in the world anew, a stop of half a second or more */ const seen = sun.shadow.intensity > 0; sun.shadow.autoUpdate = seen && k === 1; if (seen && k > 1 && beatN % k === 0) sun.shadow.needsUpdate = true; } // on a quick screen the shadows are redrawn 60 times a second, not 120
  return see;
}
// Dec 30: the cliffs, once the game is on its way (crags.js)
const CRAG_FILE = typeof __CRAG_FILE__ === 'string' ? __CRAG_FILE__ : 'lanternreach-crags.js';
function cragTick() {
  if (CRAGS.state !== 'no' || !paceG || now < 1 || CRAGS.again > performance.now()) return; const C = new THREE.Color(), keep = []; // what stays clear, and how far round it
  for (const n of npcs) keep.push([n.x, n.z, 22]); for (const n of qnodes) keep.push([n.x, n.z, 9]); for (const m of mobs) { const h = m.home0 || [m.sx, m.sz]; keep.push([h[0], h[1], m.def.boss ? 26 : 8]); } for (const m of [...QY.mouths, ...PORTALS, ...SPAWNS.filter(s => s.r === 0)]) if (m.x != null) keep.push([m.x, m.z, 30]);
  for (const s of [...SHRINES, ...Object.values(LANTERNS || {}), BEACON]) if (s && s.x != null) keep.push([s.x, s.z, 24]); for (const q of QUESTS) for (const o of q.obj || []) if (o.x != null && o.z != null) keep.push([o.x, o.z, 12]); if (S) keep.push([S.x, S.z, 12]);
  const G = new Map(); for (const k of keep) { const key = Math.floor(k[0] / 40) + ',' + Math.floor(k[1] / 40); if (!G.has(key)) G.set(key, []); G.get(key).push(k); }
  const ok = (x, z, big) => { const r = 6.5 * big; const [da, db] = UP(x, z); if (Math.abs(da) > (db > 214 ? 212 : 200) || db < ZMIN - 12 || pathDist(x, z) < 6 + r || inOutpost(x, z, 4 + r / 2.5) || Math.hypot(x - CITY.x, z - CITY.z) < 130 || Math.hypot(x - SUN.x, z - SUN.z) < 175 || Math.hypot(x - FARM.x, z - FARM.z) < 90) return false; const i = Math.floor(x / 40), j = Math.floor(z / 40); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const k of G.get((i + a) + ',' + (j + b)) || []) if (Math.hypot(k[0] - x, k[1] - z) < k[2] + r * 0.8) return false; return true; };
  const pickC = (l, t) => l[Math.min(l.length - 1, Math.floor(t * l.length))], colour = (x, z, t) => { const [a, b] = UP(x, z); groundColor(x, z, C); const lum = C.r * 0.3 + C.g * 0.59 + C.b * 0.11, near = p => Math.hypot(a - p.x, b - p.z); return b > 200 ? pickC(near(P.canyon) < 60 || near(P.reddunes) < 60 ? [0xa8644a, 0xb87452, 0x9a5c46] : [0xb08a64, 0xc49a70, 0xa8805c], t) : near(P.quarry) < 46 ? pickC([0x9a6a48, 0x8a5a40, 0xa06e4e], t) : lum > 0.5 && C.r - C.b < 0.1 || hAt(x, z) > 30 ? pickC([0xb8c0c4, 0xb0babf, 0xc4ccd0], t) : b < -205 ? pickC([0x8a8c78, 0x7e846e, 0x92947f], t) : pickC([0x969286, 0x8a877c, 0xa09c92], t); };
  openCrags(CRAG_FILE, { Inst: LandInst, scene: LAND, hAt: hAtW, rect: [-1250, ZMIN - 20, 1250, ZE - 20], ok, colour, least: (x, z) => { const [, b] = UP(x, z); return b > 200 || b < -205 ? 0.55 : b < -98 ? 0.42 : 0.31; }, colliders, occl, done: ms => { warmG.paints(ms); for (const m of ms) if (m.parent) warmG.add(m); if (S && started) { let x = player.x, z = player.z; for (let i = 0; i < 12; i++) [x, z] = collide(x, z, 0.45); player.x = x; player.z = z; } } });
}
// Frostwatch each frame: fetch and build it, then its air, its people, and only the side of the rock you can see
const CITY_FILE = typeof __FROST_FILE__ === 'string' ? __FROST_FILE__ : 'lanternreach-frostwatch.js';
const SUN_FILE = typeof __SUN_FILE__ === 'string' ? __SUN_FILE__ : 'lanternreach-sunspan.js';
function cityTick() {
  CITY.ask(CITY_FILE); const at = selOpen && selModel ? { x: SELX, z: SELZ } : player; // on the hero screen the air is Hollowmere's
  if (CITY.tick(at, camera.position, { fog: scene.fog, background: scene.background, hemi, sun, air: HR.air })) LAND.visible = WXG.visible = CITY.land;
  if (!CITY.land) scene.userData.sky.visible = clouds.visible = false;
  const pick = selOpen && selModel; SUN.tick(at, camera, pick ? null : { fog: scene.fog, hemi, sun }, SUN_FILE, (player.cart && player.cart.to === 'Sunspan') || (S && S.home === 'Sunspan')); heroShadow.material.opacity = sun.castShadow && sun.shadow.intensity ? 0.5 : 1;
  LIFE.frost.visible = !CITY.hides(LIVES[0]); { const d = Math.hypot(player.x - LIFE.low.position.x, player.z - LIFE.low.position.z); LIFE.low.visible = d < 200; LIFE.high.visible = d < 260 && !SUN.hides({ id: 'noor' }); }
  if (!pick) { const share = S && S.opt.gfx === 2 ? 0.45 : grassW < 1 ? 0.65 : 1; FARM.tick(now, player, camera, share); const up = awake(HR.h); FOLK.tick(now, player, camera, scene, share, up); SUN.people(now, player, camera, share, up); CITY.people(now, player, camera, share); } // fewer walkers on a slow device
  CITY.life(now, at, look => { const g = humanoid(look); scene.add(g); return g; }, animHuman, shadow);
}
function loop(t) {
  raf = requestAnimationFrame(loop);
  let dt = (t - last) / 1000; last = t; if (dt > 0.1) dt = 0.1; if (dt <= 0) return;
  const see = paceStep(t);
  now += dt; treeTime.value = now; fireTime.value = now; waterTime.value = now; updateGlow(now);
  if (!S || !heroModel) { CITY.ask(CITY_FILE); CITY.build(4); cullT -= dt; if (cullT <= 0) { cullT = 0.25; cullScenery(SELX, SELZ); } if (see) renderer.render(scene, camera); return; }
  if (!paused) for (let k = 0; k < TS; k++) { updatePlayer(dt); updateMinions(dt); updateMobs(dt); updateShots(dt); }
  if (!paused && started) { markTowns(dt); checkPortals(); updatePortalRide(dt); } if (portalCd > 0) portalCd -= dt; updatePortalFx(dt); updateTempleFar();
  CV.update(dt, selOpen && selModel ? 0 : player.x, selOpen && selModel ? 0 : player.z);
  updateVisuals(dt * TS); if (started) mpUpdate(dt); if (selOpen && selModel) updateSel(dt); else { updateCamera(dt); if (started) names(dt); }
  if (shadowsOn) followSun(selOpen && selModel ? selModel.position.x : player.x, selOpen && selModel ? selModel.position.z : player.z);
  updateAmbient(dt);
  if (started && !paused) { pass(dt * TS); if ((hourT -= dt) <= 0) { hourT = 1; const s = HR.dark ? 'No hour' : clock(HR.h); if (s !== hourSaid) $('hour').textContent = hourSaid = s; if (mpOn() && NET.isHost && (hourN = (hourN + 1) % 10) === 0) NET.send({ t: 'hr', h: r2(HR.h) }); } }
  cullT -= dt; if (cullT <= 0) { cullT = 0.25; if (selOpen && selModel) cullScenery(selModel.position.x, selModel.position.z); else { const c = caveAt(player.x, player.z); if (c && c.tube) cullScenery(c.tube.mx, c.tube.mz + c.tube.Ls * 0.5); else cullScenery(player.x, player.z); } }
  swampAir(selOpen && selModel ? 0 : player.z);
  if (!(selOpen && selModel)) { WX.update(dt, camera.position.x, camera.position.z, curBiome, camera.position.y); if (WX.bolt) thunderSoon = true; } else WX.update(dt, 0, 0, 'vale', 0);
  applyWeatherAir(); cityTick(); cragTick(); setFar(natureHere(dt, selOpen && selModel ? SELX : player.x, selOpen && selModel ? SELZ : player.z, farW, grassW)); setWeatherSound(WX.state.rain * (1 - CITY.inside), WX.state.wind * (1 - CITY.inside), thunderSoon); thunderSoon = false;
  if (dbgShot) { // test hook: look from a given spot with the sky hidden and a magenta background, and count the magenta pixels (gaps in the world)
    const o = dbgShot; dbgShot = null; if (o.p) { camera.position.set(o.p[0], o.p[1], o.p[2]); camera.lookAt(o.t[0], o.t[1], o.t[2]); } camera.updateMatrixWorld();
    if (o.keep === 'real') { warmG.before(); renderer.render(scene, camera); warmG.after(); o.done({ n: 0, img: renderer.domElement.toDataURL('image/png') }); return; }
    const bg = scene.background.clone(), fog = scene.fog, sv = scene.userData.sky ? scene.userData.sky.visible : false, cv = clouds.visible; scene.background.setRGB(1, 0, 1); scene.fog = null; if (scene.userData.sky) scene.userData.sky.visible = false; clouds.visible = false;
    renderer.render(scene, camera); const gl = renderer.getContext(), Wd = gl.drawingBufferWidth, Hd = gl.drawingBufferHeight, buf = new Uint8Array(Wd * Hd * 4); gl.readPixels(0, 0, Wd, Hd, gl.RGBA, gl.UNSIGNED_BYTE, buf);
    const V3 = THREE.Vector3, cp = camera.position, d00 = new V3(-1, -1, 1).unproject(camera).sub(cp), d10 = new V3(1, -1, 1).unproject(camera).sub(cp), d01 = new V3(-1, 1, 1).unproject(camera).sub(cp);
    let n = 0, nb = 0; for (let yy = 0; yy < Hd; yy++) for (let xx = 0; xx < Wd; xx++) { const i = (yy * Wd + xx) * 4; if (buf[i] > 245 && buf[i + 1] < 12 && buf[i + 2] > 245) { n++; const u = xx / Wd, v = yy / Hd, dx = d00.x + (d10.x - d00.x) * u + (d01.x - d00.x) * v, dy = d00.y + (d10.y - d00.y) * u + (d01.y - d00.y) * v, dz = d00.z + (d10.z - d00.z) * u + (d01.z - d00.z) * v; if (dy < -0.08 * Math.hypot(dx, dz)) nb++; } }
    n = nb;
    o.done({ n, img: n > (o.keep || 40) ? renderer.domElement.toDataURL('image/png') : null });
    scene.background.copy(bg); scene.fog = fog; if (scene.userData.sky) scene.userData.sky.visible = sv; clouds.visible = cv;
  } else if (!noRender && see) { warmG.before(); renderer.render(scene, camera); warmG.after(); }
  updateFloats(dt);
  hudT -= dt; if (hudT <= 0 && started) { updateHUD(); layoutJump(); hudT = 0.08; }
  if (started && (miniT -= dt) <= 0) { miniT = Math.max(0, miniT + 1 / 40); drawMinimap(); }
  if (bigT > 0) { bigT -= dt; if (bigT <= 0) $('big').classList.remove('on'); }
  saveT += dt; if (saveT > 2) { saveT = 0; if (dirty && started) persist(); }
  if (started && !paused && Math.abs(S.x - player.x) + Math.abs(S.z - player.z) > 3 && now - lastSaveT > 15) { lastSaveT = now; dirty = true; }
}
let raf = 0;
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 66 : 56; camera.updateProjectionMatrix(); }
addEventListener('resize', () => { layT = 0; resize(); });
// iPhone can bring the game back from the background with a stale screen size or a scroll offset,
// which leaves a dark strip across the top; settle the page a few times as it comes back
// Dec 23: turning the phone could leave a black bar at the top too: iPhone keeps the old height or shifts the page by the
// status bar. So the page height is set from the real window height each time, and the viewport is re-read
/* Dec 23 (later): resize only when the height really changes, and settle a few times per turn instead of many,
   so turning the phone no longer stutters. Inside Ad killer the page around the game handles the iPhone size refresh. */
let lastAppH = -1, settleT = [];
function settleView() {
  try { if (scrollX || scrollY) scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch (e) { }
  const h = innerHeight; if (h === lastAppH) return; lastAppH = h;
  document.documentElement.style.setProperty('--apph', h + 'px');
  dispatchEvent(new Event('resize'));
}
const settlePlan = ts => { settleT.forEach(clearTimeout); settleT = ts.map(t => setTimeout(settleView, t)); };
const settleSoon = () => settlePlan([0, 300, 1000]);
const settleTurn = () => { settleView(); settlePlan([250, 700, 1400]); };
settleView();
document.addEventListener('visibilitychange', () => { if (!document.hidden) settleSoon(); });
addEventListener('pageshow', settleSoon); addEventListener('focus', settleSoon); addEventListener('orientationchange', settleTurn);
if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', settleTurn);
{ let lastW = innerWidth > innerHeight; addEventListener('resize', () => { const l = innerWidth > innerHeight; if (l !== lastW) { lastW = l; settleTurn(); } else settleView(); }); }
if (window.visualViewport) visualViewport.addEventListener('resize', () => setTimeout(settleView, 50));
function pauseGame(on) {
  if (on) { cancelAnimationFrame(raf); raf = 0; if (AC && AC.state === 'running') AC.suspend(); keys.clear(); joy.id = null; joy.x = joy.y = 0; joyEl.classList.remove('on'); looks.clear(); if (dirty) persist(); }
  else if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); if (AC && AC.state === 'suspended') AC.resume(); }
}
document.addEventListener('visibilitychange', () => pauseGame(document.hidden));
addEventListener('pagehide', () => { if (S && started) persist(); });

// ---------------- start ----------------
function showTitle() {
  $('loading').hidden = true;
  const has = roster().length > 0;
  $('bPlay').textContent = has ? 'Choose your hero' : 'Create your hero';
  $('titleNote').textContent = playerName ? `Playing as ${playerName}. Your hero saves with your Ad killer player.` : EMBED ? 'Progress saves on this device. Sign in on the Ad killer home page to keep it on GitHub too.' : 'Progress saves on this device.';
  $('title').hidden = false;
  // slow orbit behind the title
  camYaw = 2.4; camPitch = 0.3; camDist = 16;
}
$('bPlay').onclick = () => { audioInit(); openSel('title'); };
function startPlay() {
  $('title').hidden = true; pickMap(); askMap.finish(250); // the small map is there from the first picture
  $('hud').classList.remove('off'); started = true; paused = false; heroModel.visible = true;
  camYaw = player.ry + Math.PI; camPitch = 0.42; camDist = 10.5; areaName = '';
  if (!S.tut) { setTimeout(() => toast('Welcome to Hollowmere, Warden. Drag on the left side to walk, and on the right to look around.', 'q', 6500), 400); }
  else $('joyhint').hidden = true;
  if (ptsFree()) setTimeout(() => toast(`You have ${ptsFree()} talent point${ptsFree() > 1 ? 's' : ''}. Tap the <b>star</b> button by the map to pick talents.`, 'q', 5500), S.tut ? 600 : 7200);
  updateHUD(); saveSoon(); mpPill();
  if (mpJoinCode && NET.state === 'off') setTimeout(openMp, 900); // opened from an invite link
}
let booted = false;
function boot(save, name) {
  if (booted) return; booted = true;
  playerName = name || ''; S = clean(save); applyState();
  showTitle();
}
function loadLocal() { try { return JSON.parse(localStorage.getItem(LK) || 'null'); } catch (e) { return null; } }
addEventListener('message', e => {
  if (e.source !== window.parent || (e.origin !== location.origin && location.origin !== 'null')) return;
  const m = e.data; if (!m || typeof m !== 'object') return;
  if (m.type === 'lr-load') {
    parentAnswered = true;
    if (!booted) boot(m.save, m.player);
    else {
      if (typeof m.player === 'string') { playerName = m.player; $('pname').textContent = S.app ? S.app.nm : playerName || H().name; }
      if (m.force) { S = clean(m.save); applyState(); if (started) toast('Loaded your newest save.', 'g', 2500); }
      else {
        // another device played: take its newer heroes, keep ours where ours were played later
        const inc = clean(mergeSaves(JSON.parse(JSON.stringify(S)), m.save));
        if (inc.reset !== S.reset || JSON.stringify(charOf(inc)) !== JSON.stringify(charOf(S)) || inc.hero !== S.hero) { S = inc; applyState(); if (started) toast('Loaded your newest save from your other device.', 'g', 2800); }
        else { S.alts = inc.alts; S.t = Math.max(S.t, inc.t); if (selOpen) renderSel(); }
      }
    }
  } else if (m.type === 'lr-hide') pauseGame(true);
  else if (m.type === 'lr-show') pauseGame(false);
});
resize();
raf = requestAnimationFrame(loop);
if (EMBED) { try { window.parent.postMessage({ type: 'lr-ready' }, location.origin === 'null' ? '*' : location.origin); } catch (e) { } setTimeout(() => { if (!booted) boot(loadLocal(), ''); }, 1500); }
else {
  // opened on its own (not inside Ad killer): if this device is signed in to Ad killer with GitHub saves, open the game inside
  // Ad killer instead, so the hero syncs with your other devices
  let synced = false; try { const c = JSON.parse(localStorage.getItem('adkiller.cloud') || '{}'); synced = !!(c && c.token && c.owner && c.repo && localStorage.getItem('adkiller.player')); } catch (e) { }
  if (synced && !/[?&]room=/.test(location.search) && !/[?&]local=1/.test(location.search)) location.replace('./#lantern');
  else boot(loadLocal(), '');
}

initStory({ longDark: on => { if (on === HR.dark) return; HR.dark = on; HR.h = on ? 0 : 6.6; }, THREE, S: () => S, started: () => started, busy: () => !!document.querySelector('.sheet:not([hidden])'), player, npcs, qnodes, mobs, QUESTS, HEROES, scene, mouths: QY.mouths, fires: W.fires, WP, hAt, collide, esc, toast, bigText, talk, closeSheets, refresh: refreshMarkers, humanoid, castAll, animate: animHuman, sfx, burst });

// test hooks
window.lanternreach = { sounds: samplesDebug, ground, cartTo, world: W, scene, hemi, sun, mergeSaves, useHome, HOMES, get now() { return now; }, genItem, get SHOP() { return SHOP; }, mkHero(eq, h, tree, app) { const g = castAll(hero(eq, HERO(h).look, tree, app)); scene.add(g); return g; }, reach, NET, others, MOBI, get partyN() { return partyN; }, openMp, WX, CAVES, QY, travel, caveAt, biomeAt, get audio() { return { AC, master, snapBiome, setBiome, biomeAt, init: audioInit, dbg: soundDebug }; }, qnodes, useNode, refreshNodes, get liveNodes() { return liveNodes; }, get S() { return S; }, get hero() { return heroModel; }, player, mobs, npcs, W, QUESTS, talk, questView, completeQuest, useAbility, attackButton, setTarget, pick, camera, persist, applyState, drawBigMap, openBag, renderer, switchClass: switchHero, switchHero, openSel, learn, setBar, resetTalents, openTal, get ptsFree() { return ptsFree(); }, get evoFree() { return evoFree(); }, evolveSkill, FX, abName, gainXP, get minions2() { return minions; }, get mainTree() { return mainTree(); }, TALENTS, minions, shots, get AB() { return AB(); }, slotOf, useLog, get flick() { return fl; }, maxHp, get selOpen() { return selOpen; },
  selSpot(x, z, yaw) { SELX = x; SELZ = z; SELYAW = yaw; },
  startAs(c) { openSel('title'); selCls = c; renderSel(); $('selGo').click(); },
  dbg: { HR, hour(h) { HR.h = h; }, raiseMinion, CRAGS, colliders, deep, inBounds, get templeBeam() { return templeBeam; }, get TEMPLE_W() { return TEMPLE_W; }, WP, UP, pathDist, mountUp, dismount, get mounted() { return !!player.mounted; }, shot(p, t, keep) { return new Promise(done => { dbgShot = { p, t, keep, done }; }); }, hitMob, hAt, collide, tp(x, z) { player.dash = null; player.x = x; player.z = z; camT.set(x, hAt(x, z) + 1.7, z); }, xp: gainXP, yaw(v) { camYaw = v; }, pitch(v) { camPitch = v; }, dist(v) { camDist = v; }, get pr() { return pr; }, get paused() { return paused; }, interact: () => findInteract(), setJoy(x, y) { joy.x = x; joy.y = y; }, ts(v) { TS = v; }, norender(v) { noRender = !!v; }, jump, get jy() { return player.jy; }, crit, reach, swingTime, hurt: hurtPlayer, potion: drinkPotion, kill(m) { m.hp = 1; hitMob(m, 50); }, get tele() { return tele.visible; }, lvk(t) { if (t) LVK.splice(0, LVK.length, ...t); return LVK; }, minK(hp, pull) { MINK.hp = hp; MINK.pull = pull; }, diff(o) { Object.assign(DIFF, o); for (const m of mobs) { m.max = 0; m.lvl = 0; scaleMob(m); m.hp = m.max; } return DIFF; } } };

// Dec 30: market stalls, the walls of the new homes, and the people of the smaller towns and the farm (folk.js, market.js)
function townFolk() { const q = { ground: hAt, collide, wet: () => false, people: NPCS, colliders, occl, mobs }; return smallCrowds([...settleTowns(TOWNS, q, { parent: scene, cells: landCells }), FARM.crew], q); }
