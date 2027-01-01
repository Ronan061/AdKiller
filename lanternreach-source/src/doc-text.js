// Jan 1: the words of the quests are edited in a Google Doc. work/questdoc.mjs reads it and writes what was changed to quest-text.js; here it is laid over the quests, last of all.
// Only words: what a quest asks for, pays and waits for stays as the code has it.
import { QUEST_TEXT } from './quest-text.js';
import { PROLOGUE, CHAPTERS, WHISPERS, BOSS_LINES, FINALE, END_LINES, ENDINGS } from './story.js';
const SCENES = { PROLOGUE, CHAPTERS, WHISPERS, BOSS_LINES, FINALE, END_LINES, ENDINGS };
// where a text lives: [the thing that holds it, its key]. Fields: name, offer, prog, done, ask1, answer1, goal1 · scenes: line1, name, sub, recap, wake, fall, text
export function place(by, id, field) {
  const m = field.match(/^(ask|answer|goal|line)(\d+)$/), i = m && m[2] - 1;
  if (by[id]) { const q = by[id]; return !m ? [q, field] : m[1] === 'goal' ? [q.obj[i], 'label'] : [q.asks[i], m[1] === 'ask' ? 0 : 1]; }
  const [set, key] = id.split('.'), all = SCENES[set];
  if (set === 'PROLOGUE') return [all, i];
  if (set === 'CHAPTERS') return [all.find(c => c.n === +key), field];
  return field === 'text' ? [all, key] : m ? [all[key], i] : [all[key], field];
}
export function applyDoc(QUESTS) {
  if (globalThis.__LR_NO_DOC) return; // the tool wants to see the words of the code itself
  const by = Object.fromEntries(QUESTS.map(q => [q.id, q]));
  for (const [id, fields] of Object.entries(QUEST_TEXT)) for (const [f, v] of Object.entries(fields)) { const [o, k] = place(by, id, f); o[k] = v.now; }
}
