// desktop mode: PC layout with mouse and keyboard, and the phone layout unchanged
import { open, sleep } from './harness.mjs';
const out = {};
{ // PC
  const h = await open({ width: 1440, height: 900 }, 1); const { p, errs } = h;
  await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false });
  await p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 }); await sleep(1500);
  out.pcAuto = await p.evaluate(() => matchMedia('(hover: hover) and (pointer: fine)').matches);
  await p.evaluate(() => { localStorage.setItem('adkiller.lantern.controls', 'pc'); });
  await p.reload({ waitUntil: 'load', timeout: 300000 }); await sleep(1500);
  await p.evaluate(async () => { const L = lanternreach; L.startAs('bram'); L.S.tut = 9; });
  await sleep(3000);
  out.pcClass = await p.evaluate(() => document.documentElement.classList.contains('pc'));
  out.vis = await p.evaluate(() => ({ pcbar: getComputedStyle(document.getElementById('pcbar')).display, acts: getComputedStyle(document.getElementById('acts')).display, joyhint: getComputedStyle(document.getElementById('joyhint')).display }));
  const x0 = await p.evaluate(() => lanternreach.player.z);
  await p.keyboard.down('w'); await sleep(1500); await p.keyboard.up('w');
  out.walked = Math.round(Math.abs((await p.evaluate(() => lanternreach.player.z)) - x0) * 10) / 10;
  await p.keyboard.press('t'); await sleep(300); out.tOpen = await p.evaluate(() => !document.getElementById('tal').hidden);
  await p.screenshot({ path: (process.env.SHOTS || 'shots') + '/desk_tal.png' });
  await p.keyboard.press('t'); await sleep(300); out.tClosed = await p.evaluate(() => document.getElementById('tal').hidden);
  await p.keyboard.press('h'); await sleep(300); out.how = await p.evaluate(() => !document.getElementById('how').hidden && getComputedStyle(document.querySelector('.howto.pconly')).display);
  await p.keyboard.press('Escape'); await sleep(300); out.howEsc = await p.evaluate(() => document.getElementById('how').hidden);
  await p.keyboard.press('Escape'); await sleep(300); out.menu = await p.evaluate(() => !document.getElementById('menu').hidden && document.getElementById('bCtl').textContent);
  await p.keyboard.press('Escape'); await sleep(300);
  await p.keyboard.press('1'); await p.keyboard.press('5'); await sleep(300);
  out.cast = await p.evaluate(() => lanternreach.useLog ? lanternreach.useLog.slice(-2) : 'no useLog export');
  out.bar = await p.evaluate(() => [...document.querySelectorAll('#pcm .pcs kbd')].map(k => k.textContent).join(' '));
  await p.mouse.move(720, 450); await p.mouse.down({ button: 'right' });
  for (let i = 0; i < 10; i++) { await p.mouse.move(720 + i * 20, 450); await sleep(30); }
  await p.mouse.up({ button: 'right' }); await sleep(300);
  out.errs = errs.filter(e => !/WebGL|GPU|swiftshader|GL Driver/i.test(e)).slice(0, 4);
  await p.screenshot({ path: (process.env.SHOTS || 'shots') + '/desk_pc.png' });
  await h.close();
}
{ // phone
  const h = await open({ width: 844, height: 390 }, 2); const { p, errs } = h;
  await p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 300000 }); await sleep(1500);
  await p.evaluate(async () => { const L = lanternreach; L.startAs('bram'); L.S.tut = 9; });
  await sleep(3000);
  out.phone = await p.evaluate(() => ({ pc: document.documentElement.classList.contains('pc'), pcbar: getComputedStyle(document.getElementById('pcbar')).display, acts: getComputedStyle(document.getElementById('acts')).display, jump: getComputedStyle(document.getElementById('jump')).display }));
  await p.touchscreen.tap(780, 330); await sleep(300);
  out.phoneAfterTap = await p.evaluate(() => document.documentElement.classList.contains('pc'));
  out.phoneErrs = errs.filter(e => !/WebGL|GPU|swiftshader|GL Driver/i.test(e)).slice(0, 4);
  await p.screenshot({ path: (process.env.SHOTS || 'shots') + '/desk_phone.png' });
  await h.close();
}
console.log(JSON.stringify(out, null, 1));
