// a small matchmaking server for the two-player tests, speaking what peerjs speaks (only on this computer, port 9000)
import http from 'http'; import { WebSocketServer } from 'ws'; const on = new Map(), port = 9000;
const srv = http.createServer((q, s) => { s.setHeader('Access-Control-Allow-Origin', '*'); s.end(/\/id/.test(q.url) ? 'p' + Math.random().toString(36).slice(2, 12) : '{"name":"test"}'); });
new WebSocketServer({ server: srv }).on('connection', (ws, q) => { const u = new URL(q.url, 'http://x'), id = u.searchParams.get('id'); if (on.has(id)) { ws.send(JSON.stringify({ type: 'ID-TAKEN', payload: { msg: 'taken' } })); return ws.close(); } on.set(id, ws); ws.send(JSON.stringify({ type: 'OPEN' }));
  ws.on('message', d => { let m; try { m = JSON.parse(d); } catch (e) { return; } if (m.type === 'HEARTBEAT') return; const to = on.get(m.dst); if (to) to.send(JSON.stringify({ ...m, src: id })); else if (m.dst) ws.send(JSON.stringify({ type: 'EXPIRE', src: m.dst, dst: id })); }); ws.on('close', () => on.delete(id)); });
srv.listen(port, '127.0.0.1', () => console.log('matchmaking on ' + port)); export { srv };
