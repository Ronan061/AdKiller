// is the test browser working? prints each step
const t0 = Date.now(), say = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's', ...a);
const { open, sleep } = await import('./harness.mjs'); say('harness loaded');
const h = await open({ width: 844, height: 390 }, 1, process.argv[2] || 'builds/live'); say('browser open', await h.b.version());
h.p.goto(h.url('lanternreach.html'), { waitUntil: 'load', timeout: 60000 }).then(() => say('load event'), e => say('goto', e.message));
for (let i = 0; i < 25; i++) { await sleep(1000); const s = await Promise.race([h.p.evaluate(() => ({ lr: !!window.lanternreach, loading: document.getElementById('loading') && document.getElementById('loading').hidden, err: document.getElementById('err') && document.getElementById('err').textContent })).catch(e => 'ERR ' + e.message), sleep(4000).then(() => 'busy')]); say(JSON.stringify(s)); if (s && s.loading) break; }
say('errs', JSON.stringify(h.errs.slice(0, 5)));
say('gpu', await Promise.race([h.p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'), x = g && g.getExtension('WEBGL_debug_renderer_info'); return g ? g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER) : 'none'; }), sleep(4000).then(() => 'busy')]));
await Promise.race([h.close(), sleep(3000)]); process.exit(0);
