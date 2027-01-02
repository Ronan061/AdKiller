import { Kit } from '../src/village-kit.js'; import * as G from '../src/growths.js'; let s = 1; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, cols = [[1, 1, 1], [1, 1, 1]];
for (const w of ['coral', 'caps', 'clam', 'eggs']) { const k = new Kit(3); G[w](k, { r, cols }); console.log(w, (k.idx.length + k.gidx.length) / 3); }
