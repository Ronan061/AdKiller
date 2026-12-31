// ---------------- desktop mode ----------------
// Dec 25: a PC screen layout with mouse and keyboard controls. Phones and tablets keep the touch layout.
// "Auto" picks the PC layout on a device with a mouse, and switches to touch the moment you touch the screen.
// The choice is kept per device (it isn't part of the hero save, so your phone and PC can each keep their own).
//
// Mouse: left click picks a target, left drag turns the camera, the wheel zooms.
//        Hold the right button to look around freely; a quick right click on a creature attacks it,
//        and on a villager talks to them.
// Keys:  WASD or arrows walk, Space jumps, R or Enter attacks, Tab targets the nearest creature, E or F talks,
//        Q drinks a potion, G rides the frog, B bag, L quest log, M map, T talents, H how to play, Esc menu.
// Abilities: the 20 ability slots (4 buttons x tap + 4 swipes) sit on the keys below.
//        Slots 1-12 are the number row 1 2 3 4 5 6 7 8 9 0 - =, slots 13-20 are Shift + 1 to 8.
//        The four buttons' taps are 1-4; button 1's swipes are 5-8, button 2's are 9 0 - =,
//        button 3's are Shift 1-4 and button 4's are Shift 5-8. The talents screen shows each slot's key.

const LS = 'adkiller.lantern.controls';
const MODES = ['auto', 'pc', 'touch'];
const MODE_NAME = { auto: 'Auto', pc: 'Mouse & keyboard', touch: 'Touch' };
const ROW = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='];
const CODES = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal'];
const NSLOT = 20;
// which sheet each key opens, so pressing it again closes it
const SHEET_KEY = { KeyB: 'bag', KeyI: 'bag', KeyL: 'log', KeyM: 'map', KeyT: 'tal', KeyH: 'how' };

export const desk = { pc: false };
export const keyLabel = i => i < 12 ? ROW[i] : '⇧' + ROW[i - 12];
function slotOfKey(e) {
  const i = CODES.indexOf(e.code); if (i < 0) return -1;
  if (e.shiftKey) return i < 8 ? 12 + i : -1;
  return i;
}

const CSS = `
#pcbar{display:none}
html.pc #acts,html.pc #joy,html.pc #joyhint,html.pc #jump,html.pc #mountB,html.pc #flick{display:none!important}
html.pc #pcbar{display:flex;position:absolute;left:50%;bottom:calc(var(--sb) + 12px);transform:translateX(-50%);flex-direction:column;align-items:center;gap:6px;pointer-events:none}
#pcbar .pcrow{display:flex;align-items:flex-end;gap:6px;padding:6px;border-radius:14px;background:var(--glass);border:1px solid var(--line);box-shadow:0 6px 22px rgba(0,0,0,.35);pointer-events:auto}
#pcbar .pcrow[hidden]{display:none}
#pcbar .sep{width:1px;align-self:stretch;background:var(--line);margin:4px 2px}
.pcs{position:relative;width:52px;height:52px;border-radius:11px;background:radial-gradient(circle at 50% 35%,#3a4a34,#141c12);border:2px solid rgba(242,195,91,.75);display:grid;place-items:center;overflow:hidden;box-shadow:0 3px 8px rgba(0,0,0,.4);transition:transform .06s,border-color .1s}
.pcs:hover{border-color:#fff3c9}
.pcs.press{transform:scale(.92)}
.pcs svg{width:60%;height:60%;position:relative;z-index:1}
.pcs::after{content:'';position:absolute;inset:0;background:conic-gradient(rgba(0,0,0,.68) calc(var(--cd,0)*360deg),transparent 0);z-index:2;pointer-events:none}
.pcs kbd{position:absolute;left:4px;top:2px;z-index:3;font:700 11px/1.1 Outfit,sans-serif;color:#ffe3a3;text-shadow:0 1px 2px #000,0 0 4px #000}
.pcs em{position:absolute;z-index:3;font:700 15px/1 Outfit,sans-serif;font-style:normal;text-shadow:0 1px 3px #000}
.pcs .n{position:absolute;right:4px;bottom:3px;z-index:3;font:700 11px/1 Outfit,sans-serif;text-shadow:0 1px 2px #000}
.pcs.big{width:62px;height:62px;border-width:3px}
.pcs.empty svg{opacity:.5}
.pcs.on{box-shadow:0 0 0 3px rgba(255,210,110,.55),0 3px 8px rgba(0,0,0,.4)}
.pcs.pot{border-color:#e9a0a0}
#pcx .pcs{width:42px;height:42px;border-width:1.5px}
#pcx .pcs kbd{font-size:10px}
html.pc #act{left:50%;transform:translateX(-50%);bottom:calc(var(--sb) + 148px);width:auto;min-width:140px;padding:0 16px}
html.pc #act::before{content:'E';display:inline-block;margin-right:8px;padding:0 6px;border-radius:5px;background:rgba(42,26,4,.22);font:700 12px/20px Outfit,sans-serif;vertical-align:1px}
html.pc #pf{width:290px;padding:8px 12px 8px 8px}
html.pc .port{width:52px;height:52px}
html.pc #tf{width:300px}
html.pc #mm{width:150px;height:150px}
html.pc #zone{width:150px;font-size:12px}
html.pc #qt{top:calc(var(--st) + 240px);width:270px}
html.pc #qt .q,html.pc #qt .q b{font-size:13px}
html.pc .ib{width:44px;height:44px}
html.pc .ib[data-k]::after{content:attr(data-k);position:absolute;right:-4px;bottom:-5px;min-width:16px;padding:0 3px;border-radius:5px;background:#1b170e;border:1px solid var(--line);font:700 10px/14px Outfit,sans-serif;color:#ffe3a3;text-align:center}
html.pc #toasts{top:36%;width:min(480px,86vw)}
html.pc .card{width:min(580px,100%)}
html.pc .tslot{position:relative}
.tslot .pck{display:none}
html.pc .tslot .pck{display:block;position:absolute;left:4px;top:3px;font:700 10px/1 Outfit,sans-serif;color:#ffe3a3}
.howto.pconly{display:none}
html.pc .howto.pconly{display:block}
html.pc .howto:not(.pconly){display:none}
html.pc canvas#gl{cursor:default}
html.pc.looking canvas#gl{cursor:none}
html.pc #hud button{cursor:pointer}
`;

const HOWTO = `
<li><b>Walk:</b> W A S D or the arrow keys. Space jumps.</li>
<li><b>Look around:</b> hold the right mouse button and move the mouse, or drag with the left button. Scroll to zoom.</li>
<li><b>Target:</b> left click a creature or a villager, or press Tab for the nearest creature.</li>
<li><b>Fight:</b> R or Enter attacks, and walks you over if you're too far. A quick right click on a creature targets it and attacks.</li>
<li><b>Talk:</b> E or F when you're next to someone, or right click them.</li>
<li><b>Abilities:</b> 1 to 4 cast your four main abilities. The swipe abilities are on 5 to 0, minus and equals, then Shift with 1 to 8. The bar at the bottom shows each key, and you can click it too. In the talents screen, click a learned ability and then a slot to move it.</li>
<li><b>Potion:</b> Q drinks a health potion. <b>Frog:</b> G rides it once you have one.</li>
<li><b>Screens:</b> B bag, L quest log, M map, T talents, H this help, Esc menu. Press a key again to close its screen.</li>
<li><b>Heroes, talents and quests</b> work the same as on a phone. Each hero keeps their own level, gear, talents and quests.</li>
<li><b>Watch out:</b> when the screen edges glow red, a big attack is coming. Step out of the red ring.</li>
<li><b>Controls:</b> the menu has a Controls button to switch between mouse and keyboard and touch.</li>`;

let H = null, mode = 'auto', autoPc = false, rd = null, welcomed = false, shownSig = '', lastTick = 0;
const $ = id => document.getElementById(id);

function loadMode() { try { const m = localStorage.getItem(LS); if (MODES.includes(m)) mode = m; } catch (e) { } }
function saveMode() { try { localStorage.setItem(LS, mode); } catch (e) { } }
const typing = t => t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);

function apply() {
  const pc = mode === 'pc' || (mode === 'auto' && autoPc);
  const changed = pc !== desk.pc; desk.pc = pc;
  document.documentElement.classList.toggle('pc', pc);
  const b = $('bCtl'); if (b) b.textContent = 'Controls: ' + MODE_NAME[mode] + (mode === 'auto' ? (pc ? ' (mouse & keyboard)' : ' (touch)') : '');
  const tbl = document.querySelector('#tal .tbl'); if (tbl) tbl.textContent = pc ? 'Your ability keys: click a learned ability, then a slot to move it' : 'Your ability buttons: tap the middle, or hold and swipe';
  if (!pc) endLook();
  if (changed) { shownSig = ''; if (H.refresh) H.refresh(); }
}

// ---- the hotbar ----
function slotBtn(i, cls = '') { return `<button class="pcs${cls}" data-s="${i}" tabindex="-1"><kbd>${keyLabel(i)}</kbd><em></em></button>`; }
function buildBar() {
  const bar = document.createElement('div'); bar.id = 'pcbar';
  bar.innerHTML = `<div class="pcrow" id="pcx" hidden>${Array.from({ length: NSLOT - 4 }, (_, k) => slotBtn(k + 4)).join('')}</div>`
    + `<div class="pcrow" id="pcm"><button class="pcs big" data-a="attack" tabindex="-1"><kbd>R</kbd><em></em></button><i class="sep"></i>`
    + [0, 1, 2, 3].map(i => slotBtn(i)).join('')
    + `<i class="sep"></i><button class="pcs pot" data-a="potion" tabindex="-1"><kbd>Q</kbd><em></em><b class="n"></b></button>`
    + `<button class="pcs" data-a="mount" tabindex="-1" hidden><kbd>G</kbd><em></em></button></div>`;
  $('hud').appendChild(bar);
  bar.addEventListener('pointerdown', e => {
    const b = e.target.closest('.pcs'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); if (H.audio) H.audio();
    b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 120);
    if (H.busy()) return;
    if (b.dataset.s != null) H.cast(+b.dataset.s);
    else if (b.dataset.a === 'attack') H.attack();
    else if (b.dataset.a === 'potion') H.potion();
    else if (b.dataset.a === 'mount') H.toggleMount();
  });
  bar.addEventListener('contextmenu', e => e.preventDefault());
}
function syncBar() {
  const A = H.slots(), a0 = $('a0'), sig = A.map(a => a ? a.id : '').join(',') + '|' + (a0 ? a0.getAttribute('aria-label') + a0.querySelector('svg').outerHTML.length : '');
  if (sig !== shownSig) {
    shownSig = sig;
    const atk = document.querySelector('#pcbar [data-a="attack"]'), asvg = a0 && a0.querySelector('svg');
    if (atk && asvg) { const o = atk.querySelector('svg'); if (o) o.remove(); atk.insertAdjacentHTML('afterbegin', asvg.outerHTML); atk.title = (a0.getAttribute('aria-label') || 'Attack') + ' (R)'; }
    const pot = document.querySelector('#pcbar [data-a="potion"]'), psvg = $('pot') && $('pot').querySelector('svg');
    if (pot && psvg && !pot.querySelector('svg')) pot.insertAdjacentHTML('afterbegin', psvg.outerHTML), pot.title = 'Drink a health potion (Q)';
    const mnt = document.querySelector('#pcbar [data-a="mount"]'), msvg = $('mountB') && $('mountB').querySelector('svg');
    if (mnt && msvg && !mnt.querySelector('svg')) mnt.insertAdjacentHTML('afterbegin', msvg.outerHTML);
    let extra = 0;
    document.querySelectorAll('#pcbar [data-s]').forEach(b => {
      const i = +b.dataset.s, ab = A[i], o = b.querySelector('svg'); if (o) o.remove();
      b.insertAdjacentHTML('afterbegin', ab ? H.icon(ab.id) : H.emptyIcon());
      b.classList.toggle('empty', !ab); b.title = (ab ? ab.name : 'Empty') + ' (' + keyLabel(i).replace('⇧', 'Shift+') + ')';
      if (i >= 4) { b.hidden = !ab; if (ab) extra++; }
    });
    $('pcx').hidden = !extra;
  }
  // cooldowns, potions and the frog every tick
  document.querySelectorAll('#pcbar [data-s]').forEach(b => {
    const ab = A[+b.dataset.s]; if (!ab) { b.style.setProperty('--cd', 0); return; }
    const cd = H.cooldown(ab.id), em = b.querySelector('em'), tx = cd > 0 ? String(Math.ceil(cd)) : '';
    b.style.setProperty('--cd', ab.cd ? Math.min(1, cd / ab.cd) : 0); if (em.textContent !== tx) em.textContent = tx;
  });
  const pn = document.querySelector('#pcbar [data-a="potion"] .n'), pv = $('potn') ? $('potn').textContent : ''; if (pn && pn.textContent !== pv) pn.textContent = pv;
  const potB = $('pot'), pot = document.querySelector('#pcbar [data-a="potion"]'); if (potB && pot) pot.style.setProperty('--cd', getComputedStyle(potB).getPropertyValue('--cd') || 0);
  const mb = $('mountB'), mnt = document.querySelector('#pcbar [data-a="mount"]');
  if (mb && mnt) { if (mnt.hidden !== mb.hidden) mnt.hidden = mb.hidden; mnt.classList.toggle('on', mb.classList.contains('on')); mnt.title = (mb.getAttribute('aria-label') || 'Ride your frog') + ' (G)'; }
}
function tick() {
  requestAnimationFrame(tick);
  const now = performance.now(); if (now - lastTick < 100) return; lastTick = now;
  const hud = $('hud'); if (!desk.pc || !hud || hud.classList.contains('off')) return;
  syncBar();
  if (!welcomed && !H.busy()) {
    welcomed = true; let seen = false; try { seen = localStorage.getItem(LS + '.hi') === '1'; localStorage.setItem(LS + '.hi', '1'); } catch (e) { }
    if (!seen) H.toast('Mouse and keyboard: W A S D to walk, hold the right mouse button to look, 1 to 4 for abilities. Press H for every key.', 'q', 7000);
  }
}

// ---- mouse look: hold the right button ----
function endLook() {
  if (!rd) return; rd = null; document.documentElement.classList.remove('looking');
  if (document.pointerLockElement) try { document.exitPointerLock(); } catch (e) { }
}
function bindMouse() {
  const cv = H.canvas;
  addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' && mode === 'auto' && autoPc) { autoPc = false; apply(); return; }
    if (e.pointerType === 'mouse' && mode === 'auto' && !autoPc && e.target === cv) { autoPc = true; apply(); }
    if (!desk.pc || e.pointerType !== 'mouse' || e.button !== 2 || e.target !== cv) return;
    e.stopImmediatePropagation(); e.preventDefault(); if (H.audio) H.audio();
    if (H.busy()) return;
    rd = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0, locked: false };
    document.documentElement.classList.add('looking');
  }, true);
  addEventListener('pointermove', e => {
    if (!rd) return;
    if (!(e.buttons & 2)) { endLook(); return; }
    let dx = e.movementX || 0, dy = e.movementY || 0;
    dx = Math.max(-150, Math.min(150, dx)); dy = Math.max(-150, Math.min(150, dy));
    rd.moved += Math.abs(dx) + Math.abs(dy);
    if (!rd.locked && rd.moved > 5) { rd.locked = true; try { const p = cv.requestPointerLock(); if (p && p.catch) p.catch(() => { }); } catch (er) { } }
    if (rd.moved > 5) H.look(dx, dy);
    e.stopImmediatePropagation();
  }, true);
  addEventListener('pointerup', e => {
    if (!rd || e.button !== 2) return;
    const r = rd; endLook(); e.stopImmediatePropagation();
    if (r.moved <= 5 && performance.now() - r.t < 450 && !H.busy()) H.rightClick(r.x, r.y);
  }, true);
  addEventListener('blur', endLook);
  document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && rd && rd.locked) endLook(); });
  cv.addEventListener('contextmenu', e => e.preventDefault());
}

// ---- keys ----
function bindKeys() {
  addEventListener('keydown', e => {
    if (typing(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (!desk.pc) {
      if (mode === 'auto' && /^(Key[WASD]|Arrow)/.test(e.code)) { autoPc = true; apply(); }
      if (!desk.pc) return;
    }
    const busy = H.busy(), open = H.panel();
    // a key that opens a screen closes it again
    if (open && SHEET_KEY[e.code] === open) { e.preventDefault(); e.stopImmediatePropagation(); H.close(); return; }
    if (busy) return;
    const i = slotOfKey(e);
    if (i >= 0) { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) H.cast(i); return; }
    if (e.repeat) return;
    let done = true;
    if (e.code === 'KeyT') H.openTalents();
    else if (e.code === 'KeyH') H.openHelp();
    else if (e.code === 'KeyG') H.toggleMount();
    else if (e.code === 'Escape') H.openMenu();
    else done = false;
    if (done) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  // a clicked HUD button keeps the keyboard focus; let it go so Space and Enter stay game keys
  addEventListener('pointerup', e => { if (desk.pc && e.pointerType === 'mouse') setTimeout(() => { const a = document.activeElement; if (a && a.tagName === 'BUTTON' && a.closest('#hud')) a.blur(); }, 0); });
}

// ---- menu, how to play and the talents screen ----
function bindUi() {
  const q = $('bQual');
  if (q && !$('bCtl')) {
    q.insertAdjacentHTML('afterend', '<button class="btn alt" id="bCtl"></button>');
    $('bCtl').onclick = () => { mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length]; if (mode === 'auto') autoPc = matchMedia('(hover: hover) and (pointer: fine)').matches; saveMode(); apply(); };
  }
  const how = document.querySelector('#how .howto');
  if (how && !document.querySelector('.howto.pconly')) how.insertAdjacentHTML('afterend', `<ul class="howto pconly">${HOWTO}</ul>`);
  for (const [id, k] of [['bTal', 'T'], ['bBag', 'B'], ['bLog', 'L'], ['bMenu', 'Esc']]) { const b = $(id); if (b) { b.dataset.k = k; b.title = (b.getAttribute('aria-label') || '') + ' (' + k + ')'; } }
  const tb = $('talBar');
  if (tb) new MutationObserver(() => {
    tb.querySelectorAll('[data-s]').forEach(s => { if (!s.querySelector('.pck')) s.insertAdjacentHTML('beforeend', `<kbd class="pck">${keyLabel(+s.dataset.s)}</kbd>`); });
  }).observe(tb, { childList: true, subtree: true });
}

// hooks: functions from main.js that let this file move the camera, cast, attack and open screens
export function initDesktop(hooks) {
  H = hooks;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  loadMode();
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  autoPc = fine.matches;
  if (fine.addEventListener) fine.addEventListener('change', () => { if (mode === 'auto') { autoPc = fine.matches; apply(); } });
  buildBar(); bindUi(); bindMouse(); bindKeys();
  apply();
  requestAnimationFrame(tick);
}
