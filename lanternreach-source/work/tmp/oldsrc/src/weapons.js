// Dec 23: every class has its own kind of weapon, and every weapon looks like what its name says.
// Knight: swords, axes and spears. Lantern Paladin: maces and hammers. Ranger: bows. Gravecaller: staves and wands.
import { LOOT_NAMES, TREES } from './data.js';
import { portrait } from './armory.js';

export const WTYPE = { valor: 'sword', grave: 'staff', thorn: 'bow', ember: 'mace' };
export const TYPE_TREE = { sword: 'valor', staff: 'grave', bow: 'thorn', mace: 'ember' };
export const TYPES = ['sword', 'staff', 'bow', 'mace'];
export const TYPE_NAME = { sword: 'blade', staff: 'staff', bow: 'bow', mace: 'mace' };

// random loot, by rarity tier (common, uncommon, rare), in the same order as the old shared names
export const LOOTW = {
  sword: [['Rusty Shortsword', "Woodcutter's Hatchet", 'Militia Blade'], ['Ironbark Axe', 'Hollowmere Saber', 'Ridgewatch Sword'], ['Glimmering Edge', 'Moonlit Falchion', 'Emberline Greatsword']],
  mace: [['Thornwood Cudgel', 'Iron-Bound Club', 'Militia Mace'], ['Flanged Mace', 'Hollowmere Morningstar', 'Ridgewatch Warhammer'], ['Glimmering Morningstar', 'Moonlit Warhammer', 'Emberline Mace']],
  bow: TREES.thorn.wnames, staff: TREES.grave.wnames,
};
const OLD = LOOT_NAMES.w;
const RENAME = {
  mace: { "Tobbin's Tempered Blade": "Tobbin's Tempered Mace", Rootbane: 'Rootbane Maul', 'Iron Longsword': 'Iron Mace', 'Worn Shortsword': 'Worn Cudgel' },
  bow: TREES.thorn.rename, staff: TREES.grave.rename, sword: {},
};
// the last word of a name says what the weapon is; each has a size so a big sword turns into a big hammer or a longbow
const NOUNS = [
  ['Great Hammer', 'mace', 2], ['Greatsword', 'sword', 2], ['Greataxe', 'sword', 2], ['Warhammer', 'mace', 2], ['Warblade', 'sword', 1], ['Longsword', 'sword', 1], ['Shortsword', 'sword', 0],
  ['Longbow', 'bow', 2], ['Shortbow', 'bow', 0], ['Recurve', 'bow', 1], ['Bow', 'bow', 1], ['Morningstar', 'mace', 1], ['Cudgel', 'mace', 0], ['Club', 'mace', 0], ['Hammer', 'mace', 2], ['Maul', 'mace', 2], ['Mace', 'mace', 1],
  ['Greatstaff', 'staff', 2], ['Staff', 'staff', 1], ['Scepter', 'staff', 1], ['Wand', 'staff', 0], ['Rod', 'staff', 0],
  ['Sword', 'sword', 1], ['Blade', 'sword', 1], ['Edge', 'sword', 1], ['Saber', 'sword', 1], ['Falchion', 'sword', 1], ['Rapier', 'sword', 1], ['Cleaver', 'sword', 1], ['Knife', 'sword', 0], ['Dagger', 'sword', 0],
  ['Hatchet', 'sword', 0], ['Axe', 'sword', 1], ['Spear', 'sword', 2], ['Harpoon', 'sword', 2], ['Eelhook', 'sword', 1],
];
const TARGET = { sword: ['Shortsword', 'Longsword', 'Greatsword'], mace: ['Cudgel', 'Mace', 'Warhammer'], bow: ['Shortbow', 'Recurve Bow', 'Longbow'], staff: ['Wand', 'Staff', 'Greatstaff'] };

export function nativeType(n) {
  const s = String(n || '').toLowerCase();
  if (/\bbow\b|longbow|shortbow|recurve/.test(s)) return 'bow';
  if (/staff|wand|\brod\b|scepter/.test(s)) return 'staff';
  if (/mace|hammer|maul|cudgel|club|morningstar|flail|gatebreaker/.test(s)) return 'mace';
  if (/sword|blade|saber|rapier|falchion|edge|knife|dagger|cleaver|brand|fang|hatchet|axe|spear|harpoon|eelhook/.test(s)) return 'sword';
  return null;
}
// the same weapon, made as another class's kind: Rimeheart Greataxe becomes Rimeheart Warhammer for a paladin
export function convertName(n, t) {
  if ((nativeType(n) || 'sword') === t) return n;
  if (RENAME[t][n]) return RENAME[t][n];
  for (let i = 0; i < 3; i++) { const j = OLD[i].indexOf(n); if (j >= 0) return LOOTW[t][i][j]; }
  let head = n, tail = ''; const of = n.indexOf(' of '); if (of > 0) { head = n.slice(0, of); tail = n.slice(of); }
  for (const [w, , size] of NOUNS) {
    const re = new RegExp('(\\s|^)' + w + '$', 'i');
    if (re.test(head)) { const base = head.replace(re, '').trim(); return (base ? base + ' ' : '') + TARGET[t][size] + tail; }
  }
  return head + ' ' + TARGET[t][1] + tail;
}

const RAR = { sword: [0xdde4ea, 0xdde4ea, 0xc8f0d0, 0xa8d0ff, 0xd8b0ff], mace: [0x7a7f86, 0x8a9098, 0xa0aab2, 0xb8c8e0, 0xd8c27a], bow: [0x6b4a2b, 0x6b4a2b, 0x5a6a3a, 0x4a5a7a, 0x7a4a9a], staff: [0x4a3a2e, 0x4a3a2e, 0x3a4a34, 0x34405a, 0x4a3060] };
const GLOW = { staff: [0x7dff9a, 0x7dff9a, 0x7dff9a, 0x8ad8ff, 0xc89aff] };
// colour from the name: frost, fire, bone, bog, gold, shadow, moonlight
const TINTS = [
  [/rime|hoar|frost|shiver|ice|snow|winter|north/, 0xbfe6ff, 0x8ad8ff],
  [/ember|lantern|kettle|flame|fire|ash|forge|sun/, 0xffc07a, 0xffa040],
  [/bone|tusk|antler|whitehart|whisker|tooth|skull|grave/, 0xeee4c8, 0x7dff9a],
  [/mire|bog|drowned|reed|eel|marsh|silk/, 0x8aa87a, 0x9fe07a],
  [/king|crown|gild|gold|abbey|queen|tobbin/, 0xe8c46a, 0xffe08a],
  [/night|wail|soul|barrow|crypt|hollow|shadow|gloom/, 0x9a86c8, 0xb08aff],
  [/moon|star|glimmer|glass|silver/, 0xd8e6ff, 0xc8dcff],
];
export function weaponArt(it, tFallback) {
  const n = String((it && it.n) || ''), s = n.toLowerCase(), r = Math.max(0, Math.min(4, (it && it.r) | 0));
  const t = (it && it.t) || nativeType(n) || tFallback || 'sword';
  let v;
  if (t === 'sword') v = /rapier|needle/.test(s) ? 'rapier' : /great/.test(s) && !/greataxe/.test(s) ? 'great' : /saber|falchion|scimitar/.test(s) ? 'saber' : /cleaver|tooth blade/.test(s) ? 'cleaver' : /axe|hatchet/.test(s) ? 'axe' : /spear|harpoon|eelhook|pike/.test(s) ? 'spear' : /short|knife|dagger/.test(s) ? 'short' : 'long';
  else if (t === 'mace') v = /hammer|maul|gatebreaker|mallet/.test(s) ? 'hammer' : /morningstar|star|flail/.test(s) ? 'star' : /cudgel|club|oak|branch/.test(s) ? 'club' : 'mace';
  else if (t === 'bow') v = /longbow|long/.test(s) ? 'long' : /recurve|horn/.test(s) ? 'recurve' : /short|hunting|bent/.test(s) ? 'short' : r >= 3 ? 'long' : 'recurve';
  else v = /skull|bone|grave|barrow|crypt/.test(s) ? 'skull' : /wand|rod|scepter/.test(s) ? 'wand' : /glass|crystal|moon|star|rime|frost|shiver|night|soul/.test(s) ? 'crystal' : /root|gnarl|ash|oak|yew|wood|thorn|bog|mire|drowned|iron/.test(s) ? 'gnarl' : 'skull';
  let c = RAR[t][r], g = GLOW.staff[r];
  const k = TINTS.find(([re]) => re.test(s)), tinted = !!k;
  if (k) {
    g = k[2];
    if (t === 'sword' || t === 'mace') c = k[1]; // the metal takes the colour
    else if (t === 'bow') c = mix(c, k[1], 0.45); // the wood only leans toward it
    else if (/bone|tusk|antler|skull/.test(s)) c = 0x6a5a48;
  }
  return { t, v, c, g, glow: r >= 3 || (tinted && r >= 2), r, s, tint: tinted };
}
function mix(a, b, k) { const ch = (x, s) => (x >> s) & 255, m = s => Math.round(ch(a, s) * (1 - k) + ch(b, s) * k); return (m(16) << 16) | (m(8) << 8) | m(0); }

// small pictures for the bag: the very weapon in the hero's hand, painted once
export const weaponIcon = a => `<img class="wic" style="width:26px;height:26px;vertical-align:-7px;margin:-3px 2px 1px -5px" src="${portrait(a)}" alt="">`;
