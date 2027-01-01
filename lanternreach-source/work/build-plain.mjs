// Builds dist-plain/lanternreach.html, plus dist-plain/lanternreach-assets.js beside it.
// Dec 29: the pictures and packed models (src/*-assets.js) go in their own file, because the page grew past what one upload can carry.
// The page loads that file first; the game code reads them from window.__LRA. Nothing in the game itself changes.
import * as esbuild from 'esbuild';
import fs from 'fs'; import crypto from 'crypto'; import { buildTales } from './tales.mjs'; console.log('tales', buildTales(), 'quests');
const ASSETS = fs.readdirSync('src').filter(f => f.endsWith('-assets.js')).map(f => f.replace('.js', ''));
const target = ['safari15', 'chrome100'];
let assetsJs = '';
if (ASSETS.length) {
  const entry = ASSETS.map((n, i) => `import * as a${i} from './src/${n}.js';`).join('\n') + `\nwindow.__LRA = { ${ASSETS.map((n, i) => `'${n}': a${i}`).join(', ')} };`;
  const a = await esbuild.build({ stdin: { contents: entry, resolveDir: '.', loader: 'js' }, bundle: true, minify: false, format: 'iife', target, write: false, legalComments: 'none' });
  assetsJs = a.outputFiles[0].text;
}
const fromAssets = { name: 'assets', setup(b) {
  b.onResolve({ filter: /-assets\.js$/ }, r => ({ path: r.path.replace(/^.*\//, '').replace('.js', ''), namespace: 'lra' }));
  b.onLoad({ filter: /.*/, namespace: 'lra' }, r => ({ contents: `module.exports = window.__LRA[${JSON.stringify(r.path)}];`, loader: 'js' }));
} };
// Dec 29: Frostwatch is drawn from a file of its own. Three.js comes from the game (window.__LRT), so it is not packed twice.
const threeFromGame = { name: 'three', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: 'three', namespace: 'lrt' })); b.onLoad({ filter: /.*/, namespace: 'lrt' }, () => ({ contents: 'module.exports = window.__LRT;', loader: 'js' })); } };
const frostJs = (await esbuild.build({ entryPoints: ['src/frostwatch-art.js'], bundle: true, minify: false, format: 'iife', globalName: '__LRF', footer: { js: 'window.__LRF=__LRF;' }, target, write: false, legalComments: 'none', plugins: [threeFromGame] })).outputFiles[0].text;
const FROST_FILE = 'lanternreach-frostwatch.js?v=' + crypto.createHash('sha1').update(frostJs).digest('hex').slice(0, 10);
// Dec 30: and so is Sunspan. The game asks for it only when you come within 700 m
const sunJs = (await esbuild.build({ entryPoints: ['src/sunspan-art.js'], bundle: true, minify: false, format: 'iife', globalName: '__LRS', footer: { js: 'window.__LRS=__LRS;' }, target, write: false, legalComments: 'none', plugins: [threeFromGame] })).outputFiles[0].text;
const SUN_FILE = 'lanternreach-sunspan.js?v=' + crypto.createHash('sha1').update(sunJs).digest('hex').slice(0, 10);
// Dec 30: the sounds, in a file of their own, fetched once the game has started. src/sound-pack.json is made by work/sounds/pack.mjs
const soundJs = 'window.__LRV=' + fs.readFileSync('src/sound-pack.json', 'utf8') + ';', SOUND_FILE = 'lanternreach-sounds.js?v=' + crypto.createHash('sha1').update(soundJs).digest('hex').slice(0, 10);
// Dec 30: the cliffs, also fetched once the game is on its way. src/crag-pack.json is made by work/blender/crags-pack.mjs
const cragJs = 'window.__LRC=' + fs.readFileSync('src/crag-pack.json', 'utf8') + ';', CRAG_FILE = 'lanternreach-crags.js?v=' + crypto.createHash('sha1').update(cragJs).digest('hex').slice(0, 10);
const r = await esbuild.build({ define: { __CRAG_FILE__: JSON.stringify(CRAG_FILE), __SOUND_FILE__: JSON.stringify(SOUND_FILE), __FROST_FILE__: JSON.stringify(FROST_FILE), __SUN_FILE__: JSON.stringify(SUN_FILE) }, entryPoints: ['src/main.js'], bundle: true, minify: false, format: 'iife', target, write: false, legalComments: 'none', plugins: ASSETS.length ? [fromAssets] : [] });
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const page = fs.readFileSync('src/page.html', 'utf8');
const v = crypto.createHash('sha1').update(assetsJs).digest('hex').slice(0, 10);
const tag = ASSETS.length ? `<script src="lanternreach-assets.js?v=${v}"></script>\n` : '';
const out = page.split('<script>%%JS%%</script>').join(tag + '<script>' + js + '</script>');
fs.mkdirSync('dist-plain', { recursive: true });
fs.writeFileSync('dist-plain/lanternreach.html', out);
if (ASSETS.length) fs.writeFileSync('dist-plain/lanternreach-assets.js', assetsJs);
fs.writeFileSync('dist-plain/lanternreach-frostwatch.js', frostJs); console.log('frostwatch', (frostJs.length / 1024).toFixed(0) + ' KB');
fs.writeFileSync('dist-plain/lanternreach-sunspan.js', sunJs); console.log('sunspan', (sunJs.length / 1024).toFixed(0) + ' KB');
fs.writeFileSync('dist-plain/lanternreach-crags.js', cragJs); fs.writeFileSync('dist-plain/lanternreach-sounds.js', soundJs); console.log('sounds', (soundJs.length / 1024).toFixed(0) + ' KB'); console.log('built', (out.length / 1024).toFixed(0) + ' KB', 'js', (js.length / 1024).toFixed(0) + ' KB', ASSETS.length ? 'assets ' + (assetsJs.length / 1024).toFixed(0) + ' KB' : '');
