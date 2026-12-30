// does a second test browser start after the first is closed?
import { open } from './harness.mjs'; const t0 = Date.now(), say = s => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's ' + s);
for (let i = 0; i < 3; i++) { const h = await open({ width: 640, height: 360 }, 1, 'builds/start'); say('open ' + i); await h.p.goto('about:blank'); await h.close(); say('closed ' + i); } process.exit(0);
