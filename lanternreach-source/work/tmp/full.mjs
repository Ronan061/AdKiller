import fs from 'fs'; let s=fs.readFileSync('src/main.js','utf8');
const r=(a,b,n=1)=>{const c=s.split(a).length-1; if(c!==n) throw Error(c+' x '+a.slice(0,60)); s=s.split(a).join(b);};
r(`let pr = DPR;
renderer.setPixelRatio(pr);`,`// Dec 31: a phone's screen can be finer than the 2x the game draws at. "Full sharpness" (off unless chosen, kept on this device only, not in the save) draws every point of it.
const FULL_DPR = Math.min(window.devicePixelRatio || 1, 4), FULL_KEY = 'adkiller.lantern.full', canFull = FULL_DPR > DPR + 0.05;
let fullOn = false; try { fullOn = canFull && localStorage.getItem(FULL_KEY) === '1'; } catch (e) { }
const topPr = () => fullOn ? FULL_DPR : DPR;
// what share r of the sharpness comes to; at the lowest looks full sharpness ends where the normal picture does, so a slow phone is never worse off
const prFor = r => { const v = DPR * r + (fullOn ? (FULL_DPR - DPR) * Math.max(0, (r - 0.5) * 2) : 0); return Math.max(DPR > 1 ? 1 : 0.7, v); };
let pr = topPr();
renderer.setPixelRatio(pr);`);
r(`pr = S.opt.gfx === 2 ? 1 : DPR;`,`pr = S.opt.gfx === 2 ? 1 : topPr();`,2);
r(`const r = DPR > 1 ? Math.max(1, DPR * l.r) : Math.max(0.7, DPR * l.r); if`,`const r = prFor(l.r); if`);
r(`Math.round(100 * pr / DPR)`,`Math.round(100 * pr / topPr())`);
r(`$('bFps').onclick = () => { fpsG.toggle(); lab(); }; lab();`,`$('bFps').onclick = () => { fpsG.toggle(); lab(); }; lab();
  if (canFull) { $('bQual').insertAdjacentHTML('afterend', '<button class="btn alt" id="bFull"></button>'); const say = () => { $('bFull').textContent = 'Full sharpness: ' + (fullOn ? 'on' : 'off'); }; say();
    $('bFull').onclick = () => { fullOn = !fullOn; try { localStorage.setItem(FULL_KEY, fullOn ? '1' : '0'); } catch (e) { } say(); if (S.opt.gfx === 2) { if (fullOn) toast('Full sharpness shows with graphics on auto or sharp.', 'q', 2600); return; } pr = topPr(); renderer.setPixelRatio(pr); resize(); applyGfx(); if (fullOn) toast('Sharper picture, more work for your phone. If it stutters, turn this off.', 'q', 3200); }; }`);
fs.writeFileSync('src/main.js',s);
