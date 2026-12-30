// The bag, the sheets and the zone map (Dec 30): every item gets a picture in its own square, names never run under a picture, and the map says less at once.
// Nothing here is a picture file: the items are drawn as small shapes, the weapons are the game's own models (armory.js), and the map marks are drawn as the map opens.

/* ---------- the look of the sheets ---------- */
const CSS = `
.panelish{-webkit-backdrop-filter:none;backdrop-filter:none;background:linear-gradient(180deg,rgba(30,36,28,.86),rgba(14,18,14,.86));border-color:rgba(242,195,91,.42)}
.card,#sel .selp{border:1px solid #b08a3e;box-shadow:0 0 0 3px #1a130a,0 0 0 4px #6b4e22,0 16px 44px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,226,150,.09),inset 0 26px 60px rgba(255,200,110,.05)}
.card{background:radial-gradient(120% 60% at 50% 0,#3a2e1a,rgba(58,46,26,0) 70%),linear-gradient(180deg,#2a2114,#17120b);scrollbar-width:thin;scrollbar-color:#8a6a2c transparent}
.card>h2{letter-spacing:.01em;text-shadow:0 2px 0 #1a1006}
.card h3{display:flex;align-items:center;gap:10px;margin:16px 0 8px;color:#e3c988}
.card h3::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,rgba(242,195,91,.45),rgba(242,195,91,0))}
.btn{box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 2px 5px rgba(0,0,0,.35)}
.btn.alt{box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
.btn:active{transform:translateY(1px)}
.it{background:linear-gradient(180deg,rgba(0,0,0,.2),rgba(0,0,0,.34));border-color:rgba(242,195,91,.13)}
.it .nm2{line-height:1.25}
.it .nm2>span[class^=c]{overflow-wrap:anywhere}
.it .st{margin-top:2px;font-weight:500;line-height:1.3}
.nm2 .c0,.slot .c0{color:#a8a8a8}.nm2 .c1,.slot .c1{color:#f3f3f3}.nm2 .c2,.slot .c2{color:#5fd068}.nm2 .c3,.slot .c3{color:#5aa8ff}.nm2 .c4,.slot .c4{color:#c08fff}
.ipic{--rc:150,150,150;flex:none;position:relative;display:grid;place-items:center;width:46px;height:46px;border-radius:9px;border:1px solid rgba(var(--rc),.75);background:radial-gradient(circle at 50% 42%,rgba(var(--rc),.34),rgba(var(--rc),.08) 62%,rgba(0,0,0,.25)),#17130c;box-shadow:inset 0 0 0 1px rgba(0,0,0,.6)}
.ipic.q1{--rc:196,184,150}.ipic.q2{--rc:95,208,104}.ipic.q3{--rc:90,168,255}.ipic.q4{--rc:183,124,255}
.ipic svg,.ipic .wic{display:block;width:38px!important;height:38px!important;margin:0!important}
.ipic.no{opacity:.42}
.slots{gap:7px}
.slot{display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px;padding:8px 6px 9px;line-height:1.25}
.slot .ipic{width:58px;height:58px;margin:2px 0 3px}.slot .ipic svg,.slot .ipic .wic{width:49px!important;height:49px!important}
.slot .nme{font-weight:600;overflow-wrap:anywhere}
.slot .st{color:#d8cba6}
.bagst{display:flex;flex-wrap:wrap;gap:3px 12px;margin-top:3px}
#map .card{width:min(620px,100%)}
#bigmap{border:0;border-radius:8px;box-shadow:0 0 0 1px #6b4e22,0 0 0 3px #1a130a}
@media (max-height:500px){#map .card{width:auto;padding:12px 14px}#map .card{display:grid;grid-template-columns:auto minmax(150px,230px);grid-template-rows:auto auto auto 1fr;column-gap:14px;align-items:start}#map .x{grid-column:2;grid-row:1;justify-self:end;float:none;margin:-4px -4px 0 0}#map h2{grid-column:2;grid-row:1;padding-right:40px;font-size:18px}#map .who{grid-column:2;grid-row:2}#bigmap{grid-column:1;grid-row:1/5;margin-top:0!important;width:calc(var(--apph,100dvh) - 56px - var(--st) - var(--sb))}#map .bmbar{grid-column:2;grid-row:3;justify-content:flex-start}#map .bmhint{grid-column:2;grid-row:4;text-align:left}}
.howto{list-style:none}.howto li{margin:0;padding:8px 0;border-bottom:1px solid rgba(242,195,91,.12);line-height:1.38}.howto li:last-child{border:0}.howto li>b:first-child{color:var(--gold2)}
#qt{transition:opacity .35s}body:has(#stwh.on) #qt,body:has(#stsay.on) #qt{opacity:.12}
@media (max-width:560px) and (min-height:501px){#toasts{top:max(calc(50% + 36px),calc(var(--jb,0px) + 11px))}#stwh{top:calc(var(--st) + 196px)}body:has(#stwh.on) #qt,body:has(#stsay.on) #qt{opacity:0}#map .bmbar{gap:6px;flex-wrap:nowrap}#map .bmbar .btn{min-width:42px;padding:0 9px;font-size:13px;white-space:nowrap}}
@media (max-width:560px) and (min-height:501px) and (max-height:760px){#toasts{left:calc(var(--sl) + 12px);transform:none;align-items:flex-start;width:min(420px,calc(100vw - 130px))}.toast{text-align:left}}
`;
const DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="mnS" x1=".1" y1="0" x2=".75" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient><radialGradient id="mnG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient></defs></svg>';
export function dressMenus() { if (typeof document === 'undefined' || document.getElementById('mnCss')) return; const e = document.createElement('style'); e.id = 'mnCss'; e.textContent = CSS; document.head.appendChild(e); document.body.insertAdjacentHTML('beforeend', DEFS); }

/* ---------- the items' pictures ---------- */
const INK = '#140d05', P = (d, c, x = '') => `<path d="${d}" fill="${c}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"${x}/><path d="${d}" fill="url(#mnS)"/>`;
const B = (cx, cy, r, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" stroke="${INK}" stroke-width="1.3"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#mnG)"/>`;
const L = (d, c, w = 1.4, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const GOLD = '#dcae4e';
const ART = {
  plate: (c) => P('M4 14l9-6 5 4-1 9-9 2z', c) + P('M44 14l-9-6-5 4 1 9 9 2z', c) + P('M14 10q10 7 20 0l3 9-3 10 2 9q-12 7-24 0l2-9-3-10z', c) + L('M24 14v27M15 29q9 5 18 0M14 35q10 5 20 0', INK, 1.2, 0.65) + L('M25.4 15v13', '#fff', 1, 0.45) + L('M14.5 10.5q9.500 6.500 19 0', GOLD, 2) + [16.5, 31.5].map((x) => B(x, 18, 1.2, GOLD)).join(''),
  scale: (c) => P('M5 13l9-5 3 5-1 9-9 2z', c) + P('M43 13l-9-5-3 5 1 9 9 2z', c) + P('M14 8l5 3h10l5-3 2 10-2 22H14l-2-22z', c) + [15, 20, 25, 30, 35].map((y, j) => L([0, 1, 2, 3, 4].map((i) => `M${13.5 + i * 4.2 + (j % 2) * 1.4} ${y}q2.100 4 4.200 0`).join(''), INK, 1.1, 0.6)).join('') + P('M13 26h22v4H13z', '#6b4422') + P('M21.500 25h5v6h-5z', GOLD),
  tunic: (c) => P('M16 7l5 3h6l5-3 11 8-5 9-5-3v20H15V21l-5 3-5-9z', c) + P('M20 8.500l4 8 4-8q-4 2.500-8 0z', '#e8d8b0') + L('M24 17v8M18 31l-1 9M30 31l1 9', INK, 1.1, 0.5) + P('M14.500 25.500h19v4.500h-19z', '#5a3a1c') + P('M21.500 24.500h5v6.500h-5z', GOLD) + L('M16 38.500h16', GOLD, 1.3, 0.8),
  robe: (c) => P('M17 6l4 3h6l4-3 8 10-5 7-2-2 6 21H10l6-21-2 2-5-7z', c) + P('M21 9h6l1.500 33h-9z', '#d9c188') + L('M24 11v30M16 36l-2 5M32 36l2 5', INK, 1, 0.45) + P('M15.500 23h17l.8 4H14.700z', '#4a2f1a') + B(24, 25, 2.2, '#7ad0ff'),
  ring: (c, g) => L('M24 18a11.500 11.500 0 1 0 .01 0', INK, 7.4) + L('M24 18a11.500 11.500 0 1 0 .01 0', c, 4.8) + L('M15.500 23a11 11 0 0 0 0 12', '#fff', 1.4, 0.6) + P('M17 13l3.500-6h7L31 13l-7 8z', g) + L('M17 13h14M20.500 7l3.500 6 3.500-6M24 13v8', '#fff', 0.9, 0.6),
  amulet: (c, g) => L('M10 5q2 17 14 20Q36 22 38 5', INK, 3.6) + L('M10 5q2 17 14 20Q36 22 38 5', c, 1.900) + P('M24 21l9 9-9 14-9-14z', c) + P('M24 25l5.500 5.500L24 39l-5.500-8.500z', g) + L('M24 25v14M18.500 30.500h11', '#fff', 0.9, 0.5),
  charm: (c, g) => L('M24 16C14 12 16 3 24 3s10 9 0 13', INK, 3.4) + L('M24 16C14 12 16 3 24 3s10 9 0 13', '#a8783c', 1.8) + B(24, 27, 12, c) + P('M24 18.500l2.500 5.300 5.800.7-4.300 4 1.100 5.700-5.100-2.800-5.100 2.800 1.100-5.700-4.300-4 5.800-.7z', g) + L('M18 39l-2 7M24 40v7M30 39l2 7', '#a8783c', 1.8),
  potion: () => P('M19 6h10v9l8 15q3 13-13 13T11 30l8-15z', '#cfe4ea') + P('M16 24h16l4 7q2 10-12 10T12 31z', '#d63a4c') + P('M18 3.500h12v5H18z', '#a8783c') + L('M16 30q-1 5 3 8', '#fff', 2, 0.7) + B(27, 31, 1.6, '#ff9aa4') + B(23, 35, 1.1, '#ff9aa4'),
  lamp: () => L('M16 13q8-13 16 0', INK, 3.6) + L('M16 13q8-13 16 0', GOLD, 1.900) + '<circle cx="24" cy="27" r="17" fill="#ffc45a" opacity=".22"/>' + P('M14 17l10-6 10 6z', GOLD) + P('M15.500 17h17l1.500 20H14z', '#ffd98a') + P('M24 20q6 7 0 14-6-7 0-14z', '#ff9a3a') + L('M19 17.500l-.7 19M29 17.500l.7 19', '#6b4a1a', 1.8) + P('M12 37h24v5H12z', GOLD),
  tooth: (c) => P('M13 7q9-4 17 2 1 20-18 34 6-17-2-28z', c) + L('M17 11q6 10-1 22', INK, 1, 0.4) + P('M11.500 13q6-9 20-4l-1 5q-10-4-17 3z', '#8a6238'),
  pelt: (c) => P('M24 4l5 5 9-2-2 8 7 3-7 6 3 10-8-1-3 9-4-4-4 4-3-9-8 1 3-10-7-6 7-3-2-8 9 2z', c) + L('M24 11v24M18 15l3 3M30 15l-3 3M17 24l4 1M31 24l-4 1M19 32l3-2M29 32l-3-2', INK, 1.3, 0.45),
  feather: (c) => P('M39 5Q15 6 11 31l5 5Q41 33 39 5z', c) + L('M39 5Q24 18 8 43', INK, 2.6) + L('M39 5Q24 18 8 43', '#f3e7c8', 1.2) + L('M20 14l3 7M28 9l1 6M14 24l5 2M35 21l-7-1M30 28l-8-2', INK, 1, 0.4),
  shell: (c) => P('M24 6Q43 9 42 27 34 41 24 42 14 41 6 27 5 9 24 6z', c) + L('M24 7v34M23 8q-13 8-10 30M25 8q13 8 10 30', INK, 1.2, 0.5) + L('M12 17q4-6 9-7', '#fff', 1.6, 0.55),
  gem: (c) => P('M15 8h18l9 12-18 22L6 20z', c) + L('M6 20h36M15 8l3 12 6 22 6-22 3-12M18 20l6-12 6 12', '#fff', 1, 0.5),
  pouch: (c) => P('M17 13q-13 12-10 24 17 9 34 0 3-12-10-24z', c) + P('M15 6l5 3 4-4 4 4 5-3-2 8H17z', c) + L('M16 13.500h16', GOLD, 2.6) + L('M32 14l4 7', GOLD, 1.6) + L('M14 25q-3 6-1 11', '#fff', 1.3, 0.35),
  cloth: (c) => P('M7 15l27-7 7 9-26 9z', c) + P('M7 15l8 11v14L7 30z', c) + P('M15 26l26-9v14l-26 9z', c) + L('M15 31l26-9M15 35l26-9', INK, 1, 0.35) + L('M17 27l22-7.600', '#fff', 1, 0.35),
  page: () => P('M11 6l22-1q-3 7 2 14t1 22l-23 1q4-9 0-17T11 6z', '#e6d3a0') + L('M17 13l12-1M17 18l13-1M19 23l12-1M20 28l11-1M20 33l7-1', '#5a4020', 1.4, 0.75),
  crown: (c) => P('M7 15l9 8 8-14 8 14 9-8-4 24H11z', c) + P('M10.500 34h27l-.7 6H11.200z', c) + B(24, 33, 2.8, '#e0485a') + B(15, 34, 1.8, '#5aa8ff') + B(33, 34, 1.8, '#5aa8ff') + B(24, 9, 2, c),
  coin: (c) => B(24, 24, 16, c) + L('M24 11.500a12.500 12.500 0 1 0 .01 0', INK, 1.1, 0.5) + P('M24 14l3 6.500 7 .8-5.200 4.800 1.400 7-6.200-3.500-6.200 3.500 1.400-7-5.200-4.800 7-.8z', c),
  twig: (c) => L('M10 42Q20 28 37 7', INK, 5) + L('M10 42Q20 28 37 7', '#7a5230', 3) + P('M22 26Q8 25 7 13q13 1 15 13z', c) + P('M26 21q1-13 14-15 1 13-14 15z', c) + P('M20 30q12-5 19 4-11 6-19-4z', c),
  eye: (c) => B(24, 24, 16, '#e8dcc0') + B(24, 24, 9, c) + P('M24 16q4 8 0 16-4-8 0-16z', '#140d05') + '<circle cx="20" cy="19" r="2.400" fill="#fff"/>',
  jar: (c) => P('M13 14h22l3 6v19q-14 6-28 0V20z', '#b8d0cc') + P('M12 24h24v14q-12 5-24 0z', c) + P('M14 7h20v7H14z', '#8a6238') + L('M15 21v14', '#fff', 1.8, 0.6),
  candle: () => '<circle cx="25" cy="12" r="11" fill="#ffc45a" opacity=".25"/>' + P('M17 20q8-4 15 0v18H17z', '#efe0b8') + P('M25 5q6 6 0 12-6-6 0-12z', '#ffb03a') + L('M24.500 16v5', INK, 1.4) + P('M11 37q13-4 27 0-3 7-13 7t-14-7z', GOLD),
};
const JUNK = [[/bottled|jelly|wart|tongue|gullet|slime|leg\b/i, 'jar'], [/\bwick|candle/i, 'candle'], [/page|poster|ledger/i, 'page'], [/\beye\b/i, 'eye'], [/crown|mitre|crest|helm|mask/i, 'crown'], [/amulet|charm|talisman|fetish|beads|collar/i, 'amulet'], [/\bring\b|earring|signet/i, 'ring'], [/fang|tooth|tusk|claw|talon|antler|\bhorn|tine|stinger|barb|ivory|\bbone\b/i, 'tooth'], [/feather|plume|pinion|antenna|kite|leathery wing/i, 'feather'], [/shell|carapace|chitin|scale|wing case/i, 'shell'], [/pelt|hide|\bfur\b|hair|wool|mane|tuft|bristle/i, 'pelt'], [/silk|ribbon|scarf|scrap|strip|livery|wrapping|rope|sinew/i, 'cloth'], [/weed|twig|bark|root|leaf|reed|fibre/i, 'twig'], [/seal|medal|token|coin|button|buckle|link|spoon|dice|snuffer/i, 'coin'], [/shard|pebble|pearl|gem|spark|mote|stone|bead|core|ember|splinter|sap|chip/i, 'gem']];
const TINT = [[/moon|star|pearl|glass|prism/i, '#cfe0ff'], [/lantern|light|dawn|beacon/i, '#ffd060'], [/frost|\bice\b|icy|ice-|frozen|rime|hoar|cloud|snow|white|salt|clear/i, '#a9d4e8'], [/ember|cinder|molten|\bred\b|crimson|scarlet|flare|heat|garnet|blood|ruddy|spark/i, '#d8583a'], [/gold|gilded|sun|royal|amber|ochre|sap|brass|copper/i, '#dca040'], [/moss|bog|green|pond|jade|toad|weed|slime|leaf|bramble|thorn/i, '#6f9a48'], [/purple|vampire|dusk|shadow|wisp|storm|lightning|night/i, '#8a68c8'], [/grey|ash|iron|steel|silver|obsidian|grave|gargoyle|cold/i, '#8c949c'], [/sand|dune|mesa|dust|jackal|linen|reed/i, '#c8a468'], [/sea|deep|brine|water|murky|blue/i, '#4a90a8']];
const BASE = { plate: '#aab4bc', scale: '#8e9aa0', tunic: '#5f7f4a', robe: '#5a5a9a', ring: GOLD, amulet: GOLD, charm: '#c8b48a', tooth: '#e6dab8', pelt: '#9a6e44', feather: '#b8a488', shell: '#8a6a4a', gem: '#8ab0c8', pouch: '#94683c', cloth: '#b8a890', crown: GOLD, coin: '#c8a050', twig: '#7a9a4a', eye: '#d8a020', jar: '#8aa05a' };
const CLOTH = ['#5f7f4a', '#4a6a8c', '#8c4a3a', '#7a5f9a', '#a87a3a', '#4a807a'], GEMS = ['#58c8e8', '#e0586a', '#78d068', '#b080f0', '#f0b848', '#f0f0ff'];
const done = new Map(), hash = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
export function itemArt(it) { // which shape and which colours a thing has, from its name: the same name always looks the same
  const n = it.n || '', tint = (TINT.find(([r]) => r.test(n)) || [])[1], h = hash(n); if (it.k === 'p') return ['potion']; if (it.k === 'home') return ['lamp'];
  if (it.k === 'a') { const k = /plate|cuirass|guard|bulwark/i.test(n) ? 'plate' : /mail|scale|hauberk|chain|ring/i.test(n) ? 'scale' : /robe|shroud|vestment|coat|cloak|mantle|habit|wrap/i.test(n) ? 'robe' : 'tunic'; return [k, tint || (k === 'plate' || k === 'scale' ? BASE[k] : CLOTH[h % 6])]; }
  if (it.k === 'c') { const k = /ring|band|signet|loop/i.test(n) ? 'ring' : /amulet|locket|pendant|necklace|medallion|talisman/i.test(n) ? 'amulet' : 'charm'; return [k, k === 'charm' ? BASE.charm : h % 3 ? GOLD : '#c0c8d0', tint || GEMS[h % 6]]; }
  const k = (JUNK.find(([r]) => r.test(n)) || [0, 'pouch'])[1]; return [k, tint || BASE[k], GEMS[h % 6]];
}
export function itemSquare(it, weapon) { // a square of its own for any item; `weapon` is the small portrait that armory.js paints
  if (weapon) return `<span class="ipic q${it.r || 0}">${weapon}</span>`; const a = itemArt(it), k = a.join(); let s = done.get(k); if (!s) done.set(k, s = `<svg viewBox="0 0 48 48" aria-hidden="true">${ART[a[0]](a[1], a[2])}</svg>`);
  return `<span class="ipic q${it.r || 0}">${s}</span>`;
}
const EMPTY = { w: L('M10 38L34 10M30 8l8-2-2 8M14 30l6 6', '#d8cba6', 2.4), a: L('M16 8l5 3h6l5-3 10 8-5 8-4-2v18H15V22l-4 2-5-8z', '#d8cba6', 2), c: L('M12 6q2 15 12 18Q34 21 36 6M24 24l7 8-7 10-7-10z', '#d8cba6', 2) };
export const emptySquare = (k) => `<span class="ipic no"><svg viewBox="0 0 48 48" aria-hidden="true">${EMPTY[k]}</svg></span>`;

/* ---------- the zone map ---------- */
const TOWNS = new Set(['Hollowmere', 'Wayrest', 'Northgate', 'Kettlehearth', 'Murkholm', 'Dunehold', 'Palmwell', 'Haybarrow Farm']), CAPITALS = new Set(['Frostwatch', 'Sunspan']);
let grain = null;
const paper = (g) => { if (grain) return grain; const c = document.createElement('canvas'); c.width = c.height = 128; const d = c.getContext('2d'), im = d.createImageData(128, 128); let r = 9; for (let i = 0; i < im.data.length; i += 4) { r = (r * 16807) % 2147483647; const v = (r % 256); im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 15; } d.putImageData(im, 0, 0); return grain = g.createPattern(c, 'repeat'); };
/* the known world: the vale with the snow above it, the marsh past the mountains and the desert, as [x0, z0, x1, z1]; outside it the map is bare paper with inked mountains */
const KNOWN = [[-1050, -110, 1050, 2030], [-196, -606, 196, -60], [-880, 1960, 880, 3530]];
export const WORLD = [-660, 3590]; // how far north and south the map goes
let veil = null, peaks = null;
function beyond(g, { s, toXY, k, u }) {
  const cv = g.canvas, n = cv.width, q = n / s; if (!veil) veil = document.createElement('canvas'); if (veil.width !== n) veil.width = veil.height = n;
  const d = veil.getContext('2d'); d.setTransform(1, 0, 0, 1, 0, 0); d.globalCompositeOperation = 'source-over'; d.shadowBlur = 0; d.shadowColor = 'transparent'; d.fillStyle = '#d9c092'; d.fillRect(0, 0, n, n); d.setTransform(q, 0, 0, q, 0, 0);
  if (!peaks) { peaks = []; let r = 5; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 520; i++) { const x = (rnd() - 0.5) * 6400, z = -1500 + rnd() * 6000; if (KNOWN.some(([a, b, c, e]) => x > a - 110 && x < c + 110 && z > b - 30 && z < e + 190) || peaks.some((p) => Math.hypot(p[0] - x, p[1] - z) < 150)) continue; peaks.push([x, z, 60 + rnd() * 70, rnd()]); } peaks.sort((a, b) => a[1] - b[1]); }
  d.lineJoin = d.lineCap = 'round'; for (const [x, z, h, w] of peaks) { const [a, b] = toXY(x, z), m = h * k; if (a < -m * 2 || b < -m * 2 || a > s + m * 2 || b > s + m * 2) continue; const l = m * (0.75 + w * 0.3); d.fillStyle = '#cdb283'; d.strokeStyle = 'rgba(84,56,24,.75)'; d.lineWidth = Math.max(0.7 * u, m * 0.05); d.beginPath(); d.moveTo(a - l, b); d.quadraticCurveTo(a - l * 0.4, b - m * 0.5, a - l * 0.05, b - m); d.quadraticCurveTo(a + l * 0.3, b - m * 0.55, a + l, b); d.fill(); d.stroke(); d.lineWidth *= 0.7; d.beginPath(); for (const t of [0.12, 0.3, 0.5]) { d.moveTo(a + l * t * 0.7, b - m * (0.86 - t * 0.9)); d.lineTo(a + l * (t * 0.7 - 0.06), b - m * 0.06); } d.stroke(); }
  d.globalCompositeOperation = 'destination-out'; d.fillStyle = '#000'; d.shadowColor = '#000'; d.shadowBlur = Math.min(60, 90 * k * q); d.shadowOffsetX = n * 4; for (const [a, b, c, e] of KNOWN) { const [x, y] = toXY(a, b), w = (c - a) * k, h = (e - b) * k; d.beginPath(); d.roundRect(x - s * 4, y, w, h, Math.min(w, h, 160 * k) * 0.5); d.fill(); } d.shadowOffsetX = 0; d.shadowBlur = 0; d.shadowColor = 'transparent';
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(veil, 0, 0); g.restore();
}
/* make the map's canvas as fine as the screen it is on */
export function sharpMap(cv) { const w = cv.clientWidth || 600, n = Math.round(Math.min(1500, Math.max(600, w * Math.min(3, window.devicePixelRatio || 1)))); if (cv.width !== n) cv.width = cv.height = n; return 600 / w; }
/* everything on the map above the land itself. u: how many of the drawing's 600 steps make one step on the screen, so words and marks keep one size on a phone and a desk */
export function drawChart(g, o) {
  const { s, toXY, k, u } = o, z = k / u, far = z < 0.1, near = z > 0.9, inside = (x, y, m = 0) => x > -m && y > -m && x < s + m && y < s + m && !(x > s - 54 * u && y > s - 62 * u), /* the compass keeps its corner */ boxes = [], soft = [], box = (x, y, r, list = boxes) => list.push([x - r, y - r, x + r, y + r]);
  if (!o.cave) beyond(g, o);
  // the land, printed on old paper
  g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,.3)'; g.fillRect(0, 0, s, s); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(236,205,150,.55)'; g.fillRect(0, 0, s, s); g.globalCompositeOperation = 'overlay'; g.fillStyle = paper(g); g.fillRect(0, 0, s, s); g.restore();
  const vg = g.createRadialGradient(s / 2, s / 2, s * 0.34, s / 2, s / 2, s * 0.74); vg.addColorStop(0, 'rgba(46,30,12,0)'); vg.addColorStop(1, 'rgba(46,30,12,.62)'); g.fillStyle = vg; g.fillRect(0, 0, s, s); g.lineJoin = g.lineCap = 'round';
  // where the hero's quests are
  for (const a of o.rings) { const [x, y] = toXY(a.x, a.z), r = Math.max(a.r * k, 7 * u); if (!inside(x, y, r)) continue; const f = g.createRadialGradient(x, y, r * 0.2, x, y, r); f.addColorStop(0, 'rgba(255,206,92,.1)'); f.addColorStop(1, 'rgba(255,206,92,.22)'); g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = 'rgba(40,24,4,.55)'; g.lineWidth = 3.2 * u; g.stroke(); g.strokeStyle = '#ffd36a'; g.lineWidth = 1.7 * u; g.stroke(); }
  // creatures: close by each one is a dot, from farther off a pack shares one claw mark, and on the whole world only the great ones show
  const tone = (l) => l - o.lvl >= 4 ? '#ff6a4e' : l - o.lvl >= -5 ? '#ffc061' : '#b9b39a', live = o.mobs.filter((m) => !m.dead);
  if (near) for (const m of live) { if (m.def.boss) continue; const [x, y] = toXY(m.x, m.z); if (!inside(x, y)) continue; g.fillStyle = tone(m.lvl); g.strokeStyle = 'rgba(24,14,4,.85)'; g.lineWidth = 1.2 * u; g.beginPath(); g.arc(x, y, 2.6 * u, 0, 7); g.fill(); g.stroke(); }
  else if (!far) { const packs = [], R = 25 * u; for (const m of live) { if (m.def.boss) continue; const [x, y] = toXY(m.x, m.z); if (!inside(x, y, 10)) continue; const p = packs.find((p) => Math.hypot(p.x / p.n - x, p.y / p.n - y) < R); if (p) { p.x += x; p.y += y; p.n++; p.l += m.lvl; } else packs.push({ x, y, n: 1, l: m.lvl }); }
    for (const p of packs) { const x = p.x / p.n, y = p.y / p.n, r = (p.n > 5 ? 7.2 : p.n > 2 ? 6.2 : 5.2) * u, c = tone(p.l / p.n); box(x, y, r, soft); g.fillStyle = 'rgba(30,18,8,.72)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = c; g.lineWidth = 0.9 * u; g.stroke(); g.lineWidth = 1.35 * u; g.beginPath(); for (const i of [-1, 0, 1]) { g.moveTo(x + (i * 0.36 + 0.16) * r, y - r * 0.5); g.quadraticCurveTo(x + (i * 0.36 + 0.12) * r, y, x + (i * 0.36 - 0.16) * r, y + r * 0.5); } g.stroke(); } }
  for (const m of live) { if (!m.def.boss) continue; const [x, y] = toXY(m.x, m.z); if (!inside(x, y)) continue; const r = (far ? 5 : 7.5) * u; if (soft.some((b) => b.boss && Math.hypot(b.boss[0] - x, b.boss[1] - y) < r * 1.7)) continue; box(x, y, r, soft); soft[soft.length - 1].boss = [x, y]; g.fillStyle = '#7e1d14'; g.strokeStyle = '#ffd9a0'; g.lineWidth = 1.1 * u; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ffeed0'; g.beginPath(); g.arc(x, y - r * 0.12, r * 0.52, 0, 7); g.rect(x - r * 0.3, y + r * 0.2, r * 0.6, r * 0.42); g.fill(); g.fillStyle = '#5a120c'; g.beginPath(); g.arc(x - r * 0.22, y - r * 0.08, r * 0.15, 0, 7); g.arc(x + r * 0.22, y - r * 0.08, r * 0.15, 0, 7); g.fill(); }
  if (!far) for (const l of o.lights) { const [x, y] = toXY(l.x, l.z); if (!inside(x, y)) continue; g.fillStyle = 'rgba(255,226,130,.35)'; g.beginPath(); g.arc(x, y, 4.4 * u, 0, 7); g.fill(); g.fillStyle = '#fff3b0'; g.strokeStyle = '#4a3410'; g.lineWidth = 0.9 * u; g.beginPath(); g.arc(x, y, 2 * u, 0, 7); g.fill(); g.stroke(); }
  // people: plain dots close by, and one scroll or seal for all the quests of a place
  if (near) for (const n of o.npcs) { if (n.state) continue; const [x, y] = toXY(n.x, n.z); if (!inside(x, y)) continue; g.fillStyle = '#dfe8f4'; g.strokeStyle = '#1a1208'; g.lineWidth = 1.2 * u; g.beginPath(); g.arc(x, y, 2.8 * u, 0, 7); g.fill(); g.stroke(); }
  const pins = []; for (const want of ['ready', 'offer']) for (const n of o.npcs) { if (n.state !== want) continue; const [x, y] = toXY(n.x, n.z); if (!inside(x, y)) continue; const p = pins.find((p) => Math.hypot(p.x - x, p.y - y) < 15 * u); if (p) p.n++; else pins.push({ x, y, st: want, n: 1 }); }
  for (const p of pins) box(p.x, p.y, 8.5 * u);
  const [hx, hy] = toXY(o.hero.x, o.hero.z); box(hx, hy, 9 * u); boxes.push([s - 50 * u, s - 50 * u, s, s]);
  // names: the great places first, each where there is room for it, and none on top of another
  const names = []; for (const p of o.places) { const cap = CAPITALS.has(p.name), town = TOWNS.has(p.name), rank = cap ? 0 : p.name === 'Hollowmere' ? 0.5 : town ? 1 : p.r >= 45 ? 1.5 : p.shrine ? 2 : p.r >= 25 ? 2.5 : 3; if ((far && rank > 1.5) || (z < 0.24 && rank > 2)) continue; if (names.some((q) => q.name === p.name)) continue; const [x, y] = toXY(p.x, p.z); if (!inside(x, y, -6 * u)) continue; names.push({ ...p, x, y, rank, cap, town: cap || town }); }
  names.sort((a, b) => a.rank - b.rank || b.r - a.r);
  for (const n of names) if (n.shrine || n.town) { const r = (n.cap ? 5.5 : n.town ? 4.4 : 3.2) * u, { x, y } = n; g.fillStyle = n.cap ? '#ffd36a' : '#f6e4b4'; g.strokeStyle = '#2a1806'; g.lineWidth = 1.4 * u; g.beginPath(); if (n.town) { g.moveTo(x - r, y + r * 0.8); g.lineTo(x - r, y - r * 0.2); g.lineTo(x, y - r); g.lineTo(x + r, y - r * 0.2); g.lineTo(x + r, y + r * 0.8); } else { g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); } g.closePath(); g.stroke(); g.fill(); n.gap = r + 2 * u; box(x, y, r, soft); }
  const hit = (list, b) => { let a = 0; for (const c of list) { const w = Math.min(b[2], c[2]) - Math.max(b[0], c[0]), h = Math.min(b[3], c[3]) - Math.max(b[1], c[1]); if (w > 0 && h > 0) a += w * h; } return a; };
  g.textBaseline = 'middle'; g.textAlign = 'center';
  for (const n of names) {
    const px = (n.cap ? 14 : n.town ? 12.500 : n.rank < 2 ? 12 : n.shrine ? 10.500 : 11) * u, serif = n.town || !n.shrine; g.font = serif ? `${n.rank > 2 ? 600 : 700} ${px}px Cinzel, Georgia, serif` : `italic 600 ${px}px Georgia, serif`;
    const words = n.name.split(' '), whole = g.measureText(n.name).width, half = words.length > 2 && whole > 84 * u ? Math.ceil(words.length / 2) : words.length === 2 && whole > 96 * u ? 1 : 0, lines = half ? [words.slice(0, half).join(' '), words.slice(half).join(' ')] : [n.name], w = Math.max(...lines.map((t) => g.measureText(t).width)), lh = px * 1.08, h = lh * lines.length, d = n.gap || 0;
    let best = null, bs = 1e9; const tries = d ? [[0, d + h / 2], [0, -d - h / 2], [d + w / 2 + 2 * u, 0], [-d - w / 2 - 2 * u, 0], [0, d + h / 2 + 11 * u], [0, -d - h / 2 - 11 * u], [d + w / 2 + 12 * u, 0], [-d - w / 2 - 12 * u, 0]] : [[0, 0], [0, -h * 0.8], [0, h * 0.8], [0, -h * 1.6], [0, h * 1.6], [w * 0.4, 0], [-w * 0.4, 0]];
    tries.forEach(([dx, dy], i) => { const x = Math.min(s - 12 * u - w / 2, Math.max(12 * u + w / 2, n.x + dx)), y = Math.min(s - 12 * u - h / 2, Math.max(12 * u + h / 2, n.y + dy)), b = [x - w / 2 - 2 * u, y - h / 2 - u, x + w / 2 + 2 * u, y + h / 2 + u]; if (hit(boxes, b) > 0) return; const c = i * 0.12 + hit(soft, b) / (w * h); if (c < bs) { bs = c; best = [x, y, b]; } });
    if (!best) continue; boxes.push(best[2]); g.lineWidth = 3 * u; g.strokeStyle = 'rgba(28,16,4,.82)'; g.fillStyle = n.cap ? '#ffe08a' : n.town ? '#fff0c8' : n.shrine ? '#f3e2bd' : '#ffe3a6'; lines.forEach((t, i) => { const y = best[1] + (i - (lines.length - 1) / 2) * lh; g.strokeText(t, best[0], y); g.fillText(t, best[0], y); });
  }
  for (const p of pins) { const { x, y } = p, r = 7.5 * u; if (p.st === 'ready') { g.fillStyle = '#2f9a48'; g.strokeStyle = '#eaffd8'; g.lineWidth = 1.3 * u; g.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, q = r * (i % 2 ? 0.88 : 1.04); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); g.stroke(); g.lineWidth = 2 * u; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(x - r * 0.42, y); g.lineTo(x - r * 0.08, y + r * 0.36); g.lineTo(x + r * 0.46, y - r * 0.36); g.stroke(); }
    else { g.fillStyle = '#ffd76e'; g.strokeStyle = '#3a2406'; g.lineWidth = 1.3 * u; g.beginPath(); g.roundRect(x - r * 0.72, y - r * 0.82, r * 1.44, r * 1.64, r * 0.2); g.fill(); g.stroke(); g.fillStyle = '#c98f2c'; for (const q of [-0.82, 0.82]) { g.beginPath(); g.roundRect(x - r, y + q * r - r * 0.2, r * 2, r * 0.4, r * 0.2); g.fill(); g.stroke(); } g.lineWidth = u; g.beginPath(); for (const q of [-0.3, 0, 0.3]) { g.moveTo(x - r * 0.42, y + q * r); g.lineTo(x + r * 0.42, y + q * r); } g.stroke(); }
    if (p.n > 1) { const q = 4.6 * u, X = x + r, Y = y - r * 0.9; g.fillStyle = '#2a1806'; g.strokeStyle = '#ffe9b0'; g.lineWidth = u; g.beginPath(); g.arc(X, Y, q, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ffe9b0'; g.font = `700 ${6.8 * u}px Outfit, sans-serif`; g.fillText(p.n, X, Y + 0.4 * u); } }
  // compass, frame, friends, hero
  g.save(); g.translate(s - 29 * u, s - 29 * u); g.scale(u * 0.82, u * 0.82); g.fillStyle = 'rgba(38,24,8,.72)'; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.fill(); g.strokeStyle = '#d8b468'; g.lineWidth = 1.4; g.stroke(); g.beginPath(); g.arc(0, 0, 18.500, 0, 7); g.lineWidth = 0.6; g.stroke();
  for (let i = 0; i < 8; i++) { const l = i % 2 ? 10 : 18; g.save(); g.rotate(i * Math.PI / 4); g.fillStyle = i === 0 ? '#ffd36a' : '#cdb07a'; g.beginPath(); g.moveTo(0, -l); g.lineTo(3.4, -3.400); g.lineTo(0, 0); g.closePath(); g.fill(); g.fillStyle = i === 0 ? '#c8902c' : '#7e6438'; g.beginPath(); g.moveTo(0, -l); g.lineTo(-3.4, -3.400); g.lineTo(0, 0); g.closePath(); g.fill(); g.restore(); } g.restore(); g.font = `700 ${9.500 * u}px Cinzel, Georgia, serif`; g.fillStyle = '#ffe9b0'; g.strokeStyle = 'rgba(28,16,4,.85)'; g.lineWidth = 2.6 * u; g.strokeText('N', s - 29 * u, s - 52 * u); g.fillText('N', s - 29 * u, s - 52 * u);
  const fr = 3 * u; g.strokeStyle = '#4a3216'; g.lineWidth = fr * 2; g.strokeRect(fr, fr, s - fr * 2, s - fr * 2); g.strokeStyle = '#d8b468'; g.lineWidth = 1.1 * u; g.strokeRect(fr * 2.1, fr * 2.1, s - fr * 4.2, s - fr * 4.2);
  g.textBaseline = 'alphabetic'; const cl = (v, a, b) => Math.min(b, Math.max(a, v));
  for (const f of o.friends) { const [x, y] = toXY(f.x, f.z), cx = cl(x, 40 * u, s - 40 * u), cy = cl(y, 50 * u, s - 10 * u), r = 9 * u; g.save(); g.shadowColor = 'rgba(80,200,255,.9)'; g.shadowBlur = 8 * u; g.fillStyle = f.dead ? '#9aa4ad' : '#3fb8ff'; g.strokeStyle = '#fff'; g.lineWidth = 2 * u; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy - r * 1.5, r, Math.PI * 0.75, Math.PI * 0.25); g.closePath(); g.fill(); g.stroke(); g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy - r * 1.5, r * 0.38, 0, 7); g.fill();
    g.font = `800 ${11.500 * u}px Outfit, sans-serif`; const w = g.measureText(f.name).width + 12 * u, ly = cy - r * 3.9; g.fillStyle = 'rgba(8,30,48,.9)'; g.strokeStyle = '#3fb8ff'; g.lineWidth = 1.5 * u; g.beginPath(); g.roundRect(cx - w / 2, ly - 8.5 * u, w, 17 * u, 8 * u); g.fill(); g.stroke(); g.fillStyle = '#e8f7ff'; g.fillText(f.name, cx, ly + 4 * u); }
  g.textAlign = 'left'; g.font = `700 ${11 * u}px Outfit, sans-serif`; o.away.slice(0, 5).forEach((t, i) => { const y = (12 + i * 18) * u; g.fillStyle = 'rgba(8,30,48,.85)'; g.fillRect(12 * u, y, g.measureText(t).width + 12 * u, 16 * u); g.fillStyle = '#9fdcff'; g.fillText(t, 18 * u, y + 11.800 * u); }); g.textAlign = 'center';
  g.save(); g.translate(hx, hy); g.rotate(-o.hero.ry + Math.PI); g.scale(u * 0.82, u * 0.82); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 5; g.fillStyle = '#fff'; g.strokeStyle = '#1a1208'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(0, -13); g.lineTo(9, 10); g.lineTo(0, 5); g.lineTo(-9, 10); g.closePath(); g.stroke(); g.shadowBlur = 0; g.fill(); g.restore();
}
