import * as e from 'esbuild'; await e.build({ entryPoints: ['work/kinds.mjs'], bundle: true, format: 'esm', platform: 'node', outfile: 'work/kinds.out.mjs', logLevel: 'error' });
