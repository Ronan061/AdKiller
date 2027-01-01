// On the PC: the installed Chrome, headless, with a throwaway profile. GPU=1 uses the graphics card; otherwise drawing is done in software,
// as on the old cloud machine. HARNESS_ARGS adds switches, CPU=4 slows the processor four times.
import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
export const sleep = ms => new Promise(r => setTimeout(r, ms));
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
export async function open(vp = { width: 390, height: 844 }, dsf = 2, root = process.env.ROOT || 'dist') {
  const srv = http.createServer((q, s) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith(path.sep)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); } const ext = path.extname(f); s.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.ttf': 'font/ttf', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' }[ext] || 'application/octet-stream' }); s.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1');
  await new Promise(r => srv.once('listening', r)); const port = srv.address().port;
  const soft = process.env.GPU ? ['--use-angle=d3d11'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
  const b = await puppeteer.launch({ protocolTimeout: 1800000, executablePath: CHROME, args: ['--no-first-run', '--mute-audio', '--ignore-gpu-blocklist', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', ...soft, ...(process.env.HARNESS_ARGS ? process.env.HARNESS_ARGS.split(' ') : [])], headless: true });
  const p = await b.newPage(); const errs = [];
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  p.on('pageerror', e => errs.push('PAGEERROR ' + e.message + ' ' + (e.stack || '').split('\n').slice(1, 4).join(' / ')));
  if (process.env.CPU) await p.emulateCPUThrottling(+process.env.CPU);
  await p.setViewport({ ...vp, deviceScaleFactor: dsf, isMobile: !process.env.DESK, hasTouch: !process.env.DESK }); // DESK=1: a computer with a mouse
  return { b, p, errs, port, url: f => `http://localhost:${port}/${f}`, close: async () => { await b.close(); srv.close(); } };
}
