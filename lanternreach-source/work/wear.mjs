// the wardrobe's pictures and piece sizes, for looking at: node work/wear.mjs -> work/blender/out/wear_c.webp, wear_n.webp
import fs from 'fs'; const W = await import('../src/people-assets.js'); for (const [n, v] of [['c', W.WEAR_C], ['n', W.WEAR_N]]) if (v) fs.writeFileSync(`work/blender/out/wear_${n}.webp`, Buffer.from(v.split(',')[1], 'base64'));
console.log(Object.entries(W.WEAR.parts).map(([k, m]) => `${k}:${m.nv}v/${m.ni / 3}t`).join(' '));
