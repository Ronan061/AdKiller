// puts pictures side by side: node tests/sheet.mjs out.png columns width file...   (a name is written under each)
import puppeteer from 'puppeteer-core'; import fs from 'fs'; import path from 'path';
const [out, cols, w, ...files] = process.argv.slice(2); const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true }); const p = await b.newPage();
await p.setContent(`<body style="margin:0;background:#222;color:#eee;font:13px sans-serif"><div id=s style="display:inline-grid;gap:6px;padding:6px;grid-template-columns:repeat(${cols},${w}px)">${files.map(f => `<div><img style="width:100%;display:block" src="data:image/${/png$/.test(f) ? 'png' : 'jpeg'};base64,${fs.readFileSync(f).toString('base64')}">${path.basename(f).replace(/\.\w+$/, '')}</div>`).join('')}</div>`);
await (await p.$('#s')).screenshot({ path: out }); await b.close();
