import fs from 'fs'; let t = fs.readFileSync('tests/tales.mjs', 'utf8'); const r = (a, b) => { if (t.split(a).length !== 2) throw new Error(a); t = t.replace(a, () => b); };
r('o[k].k || []]', 'o[k].s === 1 ? o[k].k || [] : 0]');
r("  const r2 = await p.evaluate(async qid =>", `  const pic = await p.evaluate(async qid => { const L = lanternreach, q = T.q(qid), n = (L.qnodes || L.QY.nodes).find(n => n.q === q); if (!n) return 0; document.getElementById('qAccept').click(); window.ACC = 1; L.dbg.tp(n.x + 1.4, n.z + 1.4); L.WX.force('clear'); L.dbg.yaw(0.785 + 2.2); L.dbg.pitch(0.35); L.dbg.dist(4); await T.w(1500); return 1; }, qid); if (pic) await shot(id + '-thing' + (k + 1));
  const r2 = await p.evaluate(async qid =>`);
r("document.getElementById('qAccept').click(); await T.w(60); const c = ()", "if (!window.ACC) document.getElementById('qAccept').click(); window.ACC = 0; await T.w(60); const c = ()");
fs.writeFileSync('tests/tales.mjs', t);
