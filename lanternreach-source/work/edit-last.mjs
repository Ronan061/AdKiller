import fs from 'fs'; let s = fs.readFileSync('src/storyplay.js', 'utf8'); const cut = (a, b, t) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw a; s = s.slice(0, i) + t + s.slice(j); }, r = (a, b) => { if (s.split(a).length !== 2) throw a; s = s.replace(a, b); };
cut('  const T = C.THREE, iron = new', '  door.position.set(mouth.x', '  door = ironDoor(); // last-things.js\n');
cut('  const T = C.THREE, g = new T.Group(), brass', '  g.position.set(CAVE_OX', '  const T = C.THREE, { g, pane, low, high } = firstLantern(); // last-things.js\n');
r('first = { g, pane, core, flame, halo, open: null };', 'first = { g, pane, low, high, halo, open: null };');
r("const open = ready('nl_end'); first.flame.scale.setScalar((open ? 1.7 : 0.75) * (1 + Math.sin(now * 9) * 0.05)); first.flame.scale.y *= 1.5;", "const open = ready('nl_end');");
r('first.pane.color.set(open ? 0xffe6a0 : 0x5a4fae); first.core.color.set(open ? 0xfffbe6 : 0xffc860);', 'first.pane.color.set(open ? 0xffc870 : 0x5a4fae); first.low.visible = !open; first.high.visible = open;');
if (!/\bbox\(/.test(s.replace(/^function box.*$/m, ''))) s = s.replace(/^function box.*\n/m, ''); const i = s.indexOf('import '); s = s.slice(0, i) + "import { firstLantern, ironDoor } from './last-things.js';\n" + s.slice(i); fs.writeFileSync('src/storyplay.js', s);
