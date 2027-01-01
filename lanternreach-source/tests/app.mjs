// the phone app's version: node tests/app.mjs builds/new (with fonts/ beside the game). No internet at all; window.__LRAPP and the app's message port are stood in for.
// Checks: starts offline with its own lettering, heroes go to the app's file and come back from it, heroes move from the website by text, a start-over does not wipe them
import { open, sleep } from './harness.mjs'; const root = process.argv[2], ok = [], say = (n, v, x = '') => { ok.push(!!v); console.log(v ? 'ok  ' : 'BAD ', n, x); };
const begin = async (h, app) => { await h.p.goto(h.url('lanternreach.html' + (app ? '' : '?local=1')), { waitUntil: 'load', timeout: 90000 }); await h.p.waitForFunction(() => window.lanternreach && !document.getElementById('title').hidden, { timeout: 60000 }); };
const play = (h) => h.p.evaluate(async () => { lanternreach.startAs('bram'); await new Promise(r => setTimeout(r, 1500)); });
const phone = async (save) => { const h = await open({ width: 844, height: 390 }, 2, root), out = []; await h.p.setRequestInterception(true); h.p.on('request', r => { const u = r.url(); if (/^(http:\/\/localhost|data:|blob:)/.test(u)) r.continue(); else { out.push(u); r.abort(); } });
  await h.p.evaluateOnNewDocument(s => { window.__LRAPP = { version: '1.0', save: s }; window.__said = []; window.webkit = { messageHandlers: { lr: { postMessage: m => window.__said.push(m) } } }; }, save || ''); h.out = out; return h; };
// a hero on the website
const w = await open({ width: 844, height: 390 }, 1, root); await begin(w); await play(w);
const text = await w.p.evaluate(async () => { const S = lanternreach.S; S.lvl = 9; S.gold = 4321; lanternreach.persist(); document.getElementById('bMove').click(); document.getElementById('mvOut').click(); await new Promise(r => setTimeout(r, 600)); return document.getElementById('mvText').value; });
say('website: text made', text.startsWith('LR1-'), text.length + ' letters'); say('website: way back still there', await w.p.evaluate(() => !document.getElementById('bBack').hidden)); await w.close();
// a new app
const a = await phone(''); await begin(a, true); say('app: starts with no internet, asks for nothing outside', !a.out.length, a.out.join(' '));
const f = await a.p.evaluate(async () => { await document.fonts.ready; await Promise.all([document.fonts.load('700 20px Cinzel'), document.fonts.load('400 15px Outfit'), document.fonts.load('700 15px Outfit')]); return [...document.fonts].map(f => f.family + ' ' + f.weight + ' ' + f.status).join(', '); }); say('app: own lettering', f.split('loaded').length === 4, f);
say('app: note', /kept on this phone/.test(await a.p.evaluate(() => document.getElementById('titleNote').textContent))); await sleep(600); if (process.argv[3]) await a.p.screenshot({ path: process.argv[3] + '-title.png' });
await play(a); say('app: no way back to a website', await a.p.evaluate(() => document.getElementById('bBack').hidden));
const bad = await a.p.evaluate(async t => { lanternreach.S.lvl = 3; lanternreach.S.reset = 5; document.getElementById('bMove').click(); document.getElementById('mvText').value = t.slice(0, -40); document.getElementById('mvIn').click(); await new Promise(r => setTimeout(r, 400)); return [lanternreach.S.lvl, document.getElementById('mvSay').textContent]; }, text); say('app: a cut-off text is refused', bad[0] === 3 && /not a whole/.test(bad[1]), bad[1]);
if (process.argv[3]) await a.p.screenshot({ path: process.argv[3] + '-move.png' });
const got = await a.p.evaluate(async t => { lanternreach.persist(); const S = lanternreach.S; S.at = 1; S.hat = 1; const real = Date.now; Date.now = () => 2; document.getElementById('mvText').value = t; document.getElementById('mvIn').click(); await new Promise(r => setTimeout(r, 600)); Date.now = real; return [lanternreach.S.lvl, lanternreach.S.gold, document.getElementById('mv').hidden]; }, text);
say('app: website hero arrives although the app was started over', got[0] === 9 && got[1] === 4321 && got[2], JSON.stringify(got));
const file = await a.p.evaluate(() => { lanternreach.persist(); return window.__said.filter(m => m.save).pop().save; }); say('app: heroes sent to the phone\'s file', JSON.parse(file).lvl === 9, file.length + ' letters');
if (process.argv[3]) { await sleep(3000); await a.p.screenshot({ path: process.argv[3] + '-play.png' }); } const e1 = a.errs.filter(e => !/GPU|WebGL|GL Driver|404/i.test(e)); say('app: no errors', !e1.length, e1.slice(0, 3).join(' | ')); await a.close();
// the phone cleared the browser's own storage: the file brings the heroes back
const c = await phone(file); await begin(c, true); await play(c); const back = await c.p.evaluate(() => [lanternreach.S.lvl, lanternreach.S.gold]); say('app: heroes come back from the file alone', back[0] === 9 && back[1] === 4321, JSON.stringify(back)); await c.close();
console.log('APP', ok.every(Boolean) ? 'all ' + ok.length + ' good' : 'NOT GOOD'); process.exit(ok.every(Boolean) ? 0 : 1);
