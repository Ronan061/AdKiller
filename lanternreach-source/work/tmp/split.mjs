import fs from 'fs'; let s=fs.readFileSync('work/fullcheck.mjs','utf8');
s=s.replace('node work/fullcheck.mjs <build>','node work/fullcheck.mjs <build> [switch|steps|others]; run the three at the same time').replace("const root = process.argv[2];","const root = process.argv[2], part = process.argv[3] || 'all', on = n => part === 'all' || part === n;");
fs.writeFileSync('work/fullcheck.mjs',s);
