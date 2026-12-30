import fs from 'fs'; let t = fs.readFileSync('work/patch5.mjs', 'utf8'); const r = (a, b) => { if (t.split(a).length !== 2) throw new Error(a); t = t.replace(a, () => b); };
r("const a = player.anim; a.side", "const a = player.anim; if (how === 0 && a.big && a.atk > 0.1) return; a.big = how > 0; a.side"); // the plain blow that falls together with an ability is felt, but the ability keeps the arm
fs.writeFileSync('work/patch5.mjs', t);
