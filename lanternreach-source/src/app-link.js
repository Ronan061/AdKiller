// app-link.js: what differs when the game runs as the phone app (app/), and the text that carries heroes from one place to another.
// The app puts window.__LRAPP = { version, save } there before the page starts, and listens on webkit.messageHandlers.lr
const A = typeof window !== 'undefined' ? window.__LRAPP : null, port = () => window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.lr;
export const APP = A && typeof A === 'object' ? A : null, SITE = 'https://ronan061.github.io/AdKiller/lanternreach.html';
export const tellApp = (m) => { try { port().postMessage(m); return true; } catch (e) { return false; } };
export const appSave = () => { try { return APP && APP.save ? JSON.parse(APP.save) : null; } catch (e) { return null; } };
export const copyText = (t) => (APP ? (tellApp({ copy: t }) ? Promise.resolve() : Promise.reject(new Error('no app'))) : navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject(new Error('no clipboard')));
// heroes as one line of text: LR1- and the packed save
const HEAD = 'LR1-', MOST = 4e6;
const through = async (bytes, S) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(S)).arrayBuffer());
export async function heroCode(save) { const b = await through(new TextEncoder().encode(JSON.stringify(save)), new CompressionStream('deflate-raw')); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return HEAD + btoa(s); }
export async function readCode(text) {
  const t = String(text).replace(/\s+/g, ''); if (!t.startsWith(HEAD) || t.length > MOST) return null;
  try { const b = Uint8Array.from(atob(t.slice(HEAD.length)), (c) => c.charCodeAt(0)), out = JSON.parse(new TextDecoder().decode(await through(b, new DecompressionStream('deflate-raw')))); return out && typeof out === 'object' && !Array.isArray(out) && typeof out.hero === 'string' ? out : null; } catch (e) { return null; }
}
