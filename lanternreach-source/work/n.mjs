import fs from 'fs'; let t = fs.readFileSync('NOTES.md', 'utf8'); const a = '\n## TO DO (in this order'; if (t.split(a).length !== 2) throw 1;
t = t.replace(a, () => `
## (51) Dec 30: stories 2 to 8 live (gw, qz, gj, ec, tg, np, bb); cv and wl built
- A story: bash work/add-tale.sh NN id file (copies it from Unreal), places/models/rewards in tales.mjs, node build.mjs, tests/tales.mjs + tests/talemap.mjs, tests/all.sh, work/publish-tale.sh (refuses unless all 8 tests pass and 11 old saves are the same).
- Unreal's SPOT metres are used as they are (M()). Exceptions: fen_lamp (under water here), pass (Sunspan's gorge: EACH gives every lamp its own place).
- Bugs found on the way: a lit post never glowed (the flame sat inside a solid box); two kinds of things in one quest shared their numbers, so using one hid the other (only tales get their own numbers, old saves keep theirs).
- & = also waits for that quest. Alder Quenn (quenn_gate) is a STORY_NPC with stops; still to come: quenn (an_5 to ls_6) and quenn_home (after ls_6), see Unreal's people.json.
- Way back per story: src-before-<id>/ (src, tales, tales.mjs), and every published page is in builds/.
` + a).replace(/1\. Unreal's stories, one at a time:.*/, "1. Unreal's stories, one at a time, in its files' order (NOTES 51 says how far).");
fs.writeFileSync('NOTES.md', t);
