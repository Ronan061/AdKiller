import fs from 'fs'; let s = fs.readFileSync('src/main.js', 'utf8'); const r = (a, b) => { if (s.split(a).length !== 2) throw 'not once: ' + a; s = s.replace(a, () => b); };
r("import { nameRoom } from './names.js';", "import { nameRoom } from './names.js';\nimport { sizeOf, spread } from './floats.js';");
r("floats.push({ el, x: x + rnd(-0.3, 0.3), y, z: z + rnd(-0.3, 0.3), t: 0,", "const [w, h] = sizeOf(txt, cls); floats.push({ el, w, h, sx: 0, sy: 0, dx: 0, dy: 0, on: false, placed: false, x: x + rnd(-0.3, 0.3), y, z: z + rnd(-0.3, 0.3), t: 0,");
const i = s.indexOf('function updateFloats(dt) {'), j = s.indexOf('\nconst hpI', i); if (i < 0 || j < 0) throw 'floats';
s = s.slice(0, i) + `// what the numbers keep clear of: the frame of the one aimed at, and the messages; looked up four times a second
const taken = []; let takenT = 0;
function updateFloats(dt) {
  if (!floats.length) { takenT = 0; return; }
  if ((takenT -= dt) <= 0) { takenT = 0.25; taken.length = 0; for (const id of ['tf', 'toasts']) { const b = $(id).getBoundingClientRect(); if (b.width && b.height) taken.push([b.left, b.top, b.right, b.bottom]); } }
  for (let i = floats.length - 1; i >= 0; i--) {
    const o = floats[i]; o.t += dt; if (o.t > o.life) { o.el.remove(); floats.splice(i, 1); continue; }
    v3.set(o.x, o.y + o.t * 1.3, o.z).project(camera); o.on = v3.z <= 1; o.sx = (v3.x + 1) / 2 * innerWidth; o.sy = (1 - v3.y) / 2 * innerHeight;
  }
  spread(floats, taken, dt, innerWidth, innerHeight);
  for (const o of floats) {
    if (!o.on) { o.el.style.opacity = 0; continue; } const k = o.t / o.life;
    o.el.style.transform = \`translate(\${o.sx + o.dx}px,\${o.sy + o.dy}px) translate(-50%,-50%) scale(\${k < 0.12 ? 0.6 + k * 4 : 1})\`; o.el.style.opacity = k > 0.7 ? (1 - k) / 0.3 : 1;
  }
}` + s.slice(j);
r("heroModel.rotation.y = p.ry; heroModel.visible = true;", "heroModel.rotation.y = p.ry; heroModel.visible = !pressed;");
r("placeCamera(dt, cx, cy, cz); camera.lookAt(camT);", "placeCamera(dt, cx, cy, cz); camera.lookAt(camT);\n  pressed = !p.mounted && !p.dead && !p.cart && camera.position.distanceTo(camT) < (pressed ? 1.9 : 1.6); // with a wall close behind, the camera looks past the hero (Unreal's TickClose)");
r("function updateCamera(dt) {", "let pressed = false;\nfunction updateCamera(dt) {");
r("dbg: { nodeModel,", "dbg: { floatText, floats, get pressed() { return pressed; }, get camDist() { return camera.position.distanceTo(camT); }, heroShown: () => heroModel.visible, pitch(v) { camPitch = v; }, nodeModel,"); fs.writeFileSync('src/main.js', s);
