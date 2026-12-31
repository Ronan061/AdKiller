// Music and ambient sound for Lanternreach, all made in code with Web Audio (no recordings, nothing copied).
// Every biome has its own slowly wandering tune and its own background life (birds, squirrels, frogs, wind...).
// As you walk from one biome into another the old one fades out and the new one fades in over several seconds.
// Only biomes you can hear are played, and notes are scheduled a little ahead in small batches, so it costs very little.

const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

// scale steps, chord roots (as scale degrees), tempo, and the instruments for each biome's tune
const SONGS = {
  vale: { root: 55, scale: [0, 2, 4, 7, 9], full: [0, 2, 4, 5, 7, 9, 11], prog: [0, 4, 5, 3], bpm: 84, lead: 'pluck', pad: 'warm', density: 0.42, bass: true, vol: 0.9 },
  forest: { root: 62, scale: [0, 2, 4, 6, 7, 9, 11], full: [0, 2, 4, 6, 7, 9, 11], prog: [0, 1, 4, 0], bpm: 70, lead: 'bell', pad: 'glass', density: 0.3, bass: false, vol: 0.85 },
  downs: { root: 57, scale: [0, 2, 4, 7, 9, 10], full: [0, 2, 4, 5, 7, 9, 10], prog: [0, 6, 3, 0], bpm: 92, lead: 'flute', pad: 'warm', density: 0.45, bass: true, vol: 0.85 },
  fen: { root: 52, scale: [0, 2, 3, 7, 9], full: [0, 2, 3, 5, 7, 9, 10], prog: [0, 3, 6, 4], bpm: 64, lead: 'flute', pad: 'dark', density: 0.22, bass: true, vol: 0.85 },
  quarry: { root: 48, scale: [0, 3, 5, 7, 10], full: [0, 2, 3, 5, 7, 8, 10], prog: [0, 5, 6, 4], bpm: 96, lead: 'pluck', pad: 'dark', density: 0.38, bass: true, drum: true, vol: 0.8 },
  snow: { root: 59, scale: [0, 2, 3, 7, 10], full: [0, 2, 3, 5, 7, 8, 10], prog: [0, 5, 3, 6], bpm: 60, lead: 'bell', pad: 'glass', density: 0.24, bass: false, vol: 0.85 },
  desert: { root: 50, scale: [0, 1, 4, 5, 7, 8], full: [0, 1, 4, 5, 7, 8, 10], prog: [0, 1, 0, 6], bpm: 72, lead: 'flute', pad: 'drone', density: 0.3, bass: true, vol: 0.85 },
  swamp: { root: 53, scale: [0, 1, 3, 7, 8], full: [0, 1, 3, 5, 7, 8, 10], prog: [0, 1, 0, 6], bpm: 54, lead: 'flute', pad: 'drone', density: 0.18, bass: true, vol: 0.9 },
  // Dec 22: the kobold caves: low and echoing, a slow plucked tune over a dark drone
  cave: { root: 45, scale: [0, 3, 5, 6, 7, 10], full: [0, 2, 3, 5, 6, 7, 10], prog: [0, 5, 3, 6], bpm: 66, lead: 'pluck', pad: 'drone', density: 0.26, bass: true, vol: 0.85 },
};
// background life per biome: steady beds (0..1) and how many of each sound per minute
const AMB = {
  vale: { wind: 0.25, leaves: 0.35, water: 0, ev: { bird: 9, song: 4, squirrel: 3, cricket: 2 } },
  forest: { wind: 0.15, leaves: 0.5, water: 0, ev: { bird: 6, song: 5, squirrel: 5, woodpecker: 2, owl: 0.6 } },
  downs: { wind: 0.45, leaves: 0.2, water: 0, ev: { bird: 6, song: 3, cricket: 4, squirrel: 1 } },
  fen: { wind: 0.2, leaves: 0.15, water: 0.5, ev: { frog: 9, bird: 3, cricket: 3, plop: 3 } },
  quarry: { wind: 0.45, leaves: 0.05, water: 0, ev: { clink: 3, crow: 2, bird: 2 } },
  snow: { wind: 0.7, leaves: 0, water: 0, ev: { crow: 2.5, owl: 1, creak: 2, bird: 1 } },
  desert: { wind: 0.55, leaves: 0, water: 0, ev: { crow: 1.2, insect: 3, creak: 0.6 } },
  swamp: { wind: 0.25, leaves: 0.1, water: 0.6, ev: { frog: 11, bubble: 6, crow: 2, owl: 1, insect: 4 } },
  cave: { wind: 0.1, leaves: 0, water: 0.18, ev: { drip: 14, squeak: 5, clink: 1.5, plop: 2 } },
};
export const BIOMES = Object.keys(SONGS);

let AC = null, out = null, musicBus = null, ambBus = null, verb = null, noiseBuf = null;
const tracks = {}, beds = {};
let cur = 'vale', on = false, muted = false, timer = 0;
const w = {}; for (const b of BIOMES) w[b] = 0;

function makeVerb() {
  const len = Math.floor(AC.sampleRate * 2.6), buf = AC.createBuffer(2, len, AC.sampleRate);
  for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
  const cv = AC.createConvolver(); cv.buffer = buf; return cv;
}
function noiseLoop() {
  if (!noiseBuf) { noiseBuf = AC.createBuffer(1, AC.sampleRate * 3, AC.sampleRate); const d = noiseBuf.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const x = Math.random() * 2 - 1; b = 0.97 * b + 0.03 * x; d[i] = x * 0.5 + b * 3; } }
  const s = AC.createBufferSource(); s.buffer = noiseBuf; s.loop = true; return s;
}

// start once the game's audio is running (after the first tap, which iPhone needs)
export function startSound(ac, dest) {
  if (AC || !ac) return; AC = ac;
  out = AC.createGain(); out.gain.value = 1; out.connect(dest);
  verb = makeVerb(); const wet = AC.createGain(); wet.gain.value = 0.32; verb.connect(wet); wet.connect(out);
  musicBus = AC.createGain(); musicBus.gain.value = 0.16; musicBus.connect(out); musicBus.connect(verb);
  ambBus = AC.createGain(); ambBus.gain.value = 0.5; ambBus.connect(out); const as = AC.createGain(); as.gain.value = 0.35; ambBus.connect(as); as.connect(verb);
  for (const b of BIOMES) {
    const g = AC.createGain(); g.gain.value = 0; const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = SONGS[b].pad === 'dark' || SONGS[b].pad === 'drone' ? 1600 : 3200; f.connect(g); g.connect(musicBus);
    tracks[b] = { g, f, next: 0, beat: 0, mel: 7 + Math.floor(Math.random() * 3), song: SONGS[b] };
    // a soft held low note under each tune, always sounding while you can hear that biome, so the music never drops to silence
    const dg = AC.createGain(); dg.gain.value = 0.08; dg.connect(f);
    for (const [m, det, ty] of [[SONGS[b].root - 24, -4, 'sine'], [SONGS[b].root - 12, 5, 'triangle'], [SONGS[b].root - 5, 0, 'sine']]) { const o = AC.createOscillator(), og = AC.createGain(); o.type = ty; o.frequency.value = mtof(m); o.detune.value = det; og.gain.value = ty === 'triangle' ? 0.5 : 0.7; const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = rnd(0.05, 0.12); lg.gain.value = 0.25; l.connect(lg); lg.connect(og.gain); o.connect(og); og.connect(dg); o.start(); l.start(); }
  }
  // three steady beds shared by every biome: wind, rustling leaves, water and insects; their levels follow the biome mix
  const bed = (type, f, q) => { const s = noiseLoop(), fl = AC.createBiquadFilter(), g = AC.createGain(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(ambBus); s.start(); return { s, fl, g, base: f }; };
  beds.wind = bed('bandpass', 420, 0.7); beds.leaves = bed('highpass', 3200, 0.5); beds.water = bed('lowpass', 520, 0.8); beds.rain = bed('bandpass', 2600, 0.4);
  on = true; timer = setInterval(tick, 120);
}
export function setMuted(m) { muted = !!m; }
// weather: rain hiss and stronger wind, and thunder a moment after each lightning flash
let wxRain = 0, wxWind = 0;
export function setWeatherSound(rain, wind, thunder) { wxRain = rain; wxWind = wind; if (thunder && AC && on && !muted && AC.state === 'running') thunderAt(AC.currentTime + rnd(0.8, 2.5)); }
function thunderAt(t) {
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = noiseBuf; f.type = 'lowpass'; f.frequency.value = 160;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.9, t + 0.15); g.gain.linearRampToValueAtTime(0.5, t + 0.6); g.gain.linearRampToValueAtTime(0.75, t + 1.1); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.6);
  s.connect(f); f.connect(g); g.connect(ambBus); s.start(t, Math.random() * 1.5); s.stop(t + 3.7);
}
export function setBiome(b) { if (SONGS[b]) cur = b; }
export function snapBiome(b) { if (!SONGS[b]) return; cur = b; for (const k of BIOMES) w[k] = k === b ? 1 : 0; }

// ---- instruments ----
function voice(dest, t, f, dur, type, vol, att, rel, det = 0) {
  const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f; if (det) o.detune.value = det;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.setValueAtTime(vol, t + Math.max(att, dur - rel)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05); return o;
}
function lead(tr, t, m, dur, kind, v) {
  const f = mtof(m), d = tr.f;
  // every voice swells in gently and rings on into the next note, so the line sounds joined up rather than plucked
  if (kind === 'pluck') { voice(d, t, f, dur + 0.8, 'triangle', 0.16 * v, 0.06, dur * 0.6 + 0.6); voice(d, t, f * 2, dur + 0.4, 'sine', 0.03 * v, 0.05, 0.4); }
  else if (kind === 'bell') { voice(d, t, f, dur + 1.6, 'sine', 0.14 * v, 0.04, dur + 1.2); voice(d, t, f * 2.76, 1.0, 'sine', 0.03 * v, 0.02, 0.8); }
  else { const o = voice(d, t, f, dur + 0.5, 'sine', 0.14 * v, 0.18, 0.6); const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = 5; lg.gain.value = 4; l.connect(lg); lg.connect(o.detune); l.start(t); l.stop(t + dur + 0.55); }
}
function pad(tr, t, notes, dur, kind, v) {
  const type = kind === 'glass' ? 'sine' : kind === 'drone' ? 'sawtooth' : 'triangle', vol = (kind === 'drone' ? 0.035 : 0.06) * v;
  // chords swell in over half their length and fade over the rest, overlapping the next chord, so they blend with no dip
  for (const m of notes) { voice(tr.f, t, mtof(m), dur, type, vol, dur * 0.45, dur * 0.5, -6); voice(tr.f, t, mtof(m), dur, type, vol * 0.8, dur * 0.45, dur * 0.5, 7); }
}
function drum(tr, t, v) {
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = noiseBuf; f.type = 'lowpass'; f.frequency.value = 180;
  g.gain.setValueAtTime(0.5 * v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25); s.connect(f); f.connect(g); g.connect(tr.g); s.start(t, Math.random() * 2); s.stop(t + 0.3);
  voice(tr.g, t, 70, 0.22, 'sine', 0.25 * v, 0.004, 0.2);
}

// schedule the next bit of one biome's tune; the melody is a gentle random walk over the biome's scale, so it never repeats exactly
function scheduleTrack(tr, until) {
  const S = tr.song, spb = 60 / S.bpm, sc = S.scale, full = S.full;
  if (tr.next < AC.currentTime) tr.next = AC.currentTime + 0.05;
  while (tr.next < until) {
    const t = tr.next, beat = tr.beat, bar = Math.floor(beat / 4), inBar = beat % 4, deg = S.prog[bar % S.prog.length];
    const chordRoot = S.root + full[deg % 7] + (deg >= 7 ? 12 : 0);
    const third = S.root + full[(deg + 2) % 7] + ((deg + 2) >= 7 ? 12 : 0), fifth = S.root + full[(deg + 4) % 7] + ((deg + 4) >= 7 ? 12 : 0);
    if (inBar === 0) pad(tr, Math.max(AC.currentTime + 0.01, t - spb), [chordRoot - 12, third - 12, fifth - 12], spb * 7, S.pad, 1);
    if (S.bass && inBar === 0) voice(tr.f, t, mtof(chordRoot - 24), spb * 4.6, 'sine', 0.18, spb * 0.5, spb * 1.5);
    if (S.drum && inBar === 0) drum(tr, t, 0.5);
    // melody: one held note most beats, now and then two, each ringing into the next, so the tune flows without gaps
    for (let h = 0; h < 2; h++) {
      if (h ? Math.random() > S.density * 0.35 : Math.random() > Math.max(0.75, S.density + 0.4)) continue;
      tr.mel += pick([-2, -1, -1, 0, 1, 1, 2]); if (tr.mel < 3) tr.mel = 4; if (tr.mel > sc.length * 2 + 2) tr.mel = sc.length * 2;
      const m = S.root + 12 + sc[tr.mel % sc.length] + 12 * Math.floor(tr.mel / sc.length) - 12;
      lead(tr, t + h * spb / 2, m, spb * (h ? 0.9 : Math.random() < 0.4 ? 2 : 1.2), S.lead, 1);
    }
    tr.beat++; tr.next += spb;
  }
}

// ---- background life ----
// a few fixed left-to-right positions, shared, so sounds come from around you without making new nodes each time
const pans = [];
function chirp() { if (!pans.length) for (const v of [-0.8, -0.4, 0, 0.4, 0.8]) { if (AC.createStereoPanner) { const p = AC.createStereoPanner(); p.pan.value = v; p.connect(ambBus); pans.push(p); } else pans.push(ambBus); } return pick(pans); }
const EV = {
  // water dripping from the cave roof, and the kobolds squeaking somewhere in the dark
  drip(t, d) { const o = AC.createOscillator(), g = AC.createGain(), f = rnd(900, 1700); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2.2, t + 0.05); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.07, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); o.connect(g); g.connect(d); o.start(t); o.stop(t + 0.22); },
  squeak(t, d) { const n = 1 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) { const s = t + i * rnd(0.12, 0.22), o = AC.createOscillator(), g = AC.createGain(), f = rnd(2400, 3600); o.type = 'triangle'; o.frequency.setValueAtTime(f, s); o.frequency.linearRampToValueAtTime(f * rnd(1.15, 1.4), s + 0.05); o.frequency.linearRampToValueAtTime(f * 0.9, s + 0.11); g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(0.035, s + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.13); o.connect(g); g.connect(d); o.start(s); o.stop(s + 0.15); } },
  bird(t, d) { const f = rnd(2600, 4600), n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) { const o = AC.createOscillator(), g = AC.createGain(), s = t + i * rnd(0.09, 0.16); o.type = 'sine'; o.frequency.setValueAtTime(f, s); o.frequency.exponentialRampToValueAtTime(f * rnd(1.2, 1.6), s + 0.06); g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(0.07, s + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.08); o.connect(g); g.connect(d); o.start(s); o.stop(s + 0.1); } },
  song(t, d) { const base = rnd(1800, 2800), n = 5 + Math.floor(Math.random() * 6); let s = t; for (let i = 0; i < n; i++) { const o = AC.createOscillator(), g = AC.createGain(), f = base * pick([1, 1.12, 1.25, 1.5, 1.33]), len = rnd(0.05, 0.12); o.type = 'sine'; o.frequency.setValueAtTime(f, s); o.frequency.linearRampToValueAtTime(f * rnd(0.9, 1.15), s + len); g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(0.06, s + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, s + len); o.connect(g); g.connect(d); o.start(s); o.stop(s + len + 0.02); s += len + rnd(0.02, 0.06); } },
  // a squirrel's quick scolding chatter
  squirrel(t, d) { const n = 8 + Math.floor(Math.random() * 10), f = rnd(1500, 2600); for (let i = 0; i < n; i++) { const s = t + i * rnd(0.045, 0.07), o = AC.createOscillator(), fl = AC.createBiquadFilter(), g = AC.createGain(); o.type = 'square'; o.frequency.setValueAtTime(f * rnd(0.9, 1.2), s); o.frequency.exponentialRampToValueAtTime(f * 0.6, s + 0.03); fl.type = 'bandpass'; fl.frequency.value = f * 1.5; fl.Q.value = 3; g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(0.05, s + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.035); o.connect(fl); fl.connect(g); g.connect(d); o.start(s); o.stop(s + 0.05); } },
  cricket(t, d) { const f = rnd(4200, 5200), n = 3 + Math.floor(Math.random() * 4); for (let k = 0; k < n; k++) { const s = t + k * 0.32, o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.0001, s); for (let i = 0; i < 4; i++) { g.gain.linearRampToValueAtTime(0.025, s + i * 0.03 + 0.008); g.gain.linearRampToValueAtTime(0.0001, s + i * 0.03 + 0.02); } o.connect(g); g.connect(d); o.start(s); o.stop(s + 0.15); } },
  woodpecker(t, d) { const n = 10 + Math.floor(Math.random() * 8); for (let i = 0; i < n; i++) { const s = t + i * 0.065, b = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); b.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 4; g.gain.setValueAtTime(0.12, s); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.03); b.connect(f); f.connect(g); g.connect(d); b.start(s, Math.random() * 2); b.stop(s + 0.04); } },
  owl(t, d) { for (let i = 0; i < 2; i++) { const s = t + i * 0.55, o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(390, s); o.frequency.linearRampToValueAtTime(350, s + 0.35); g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(0.06, s + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.4); o.connect(g); g.connect(d); o.start(s); o.stop(s + 0.45); } },
  frog(t, d) { const n = 2 + Math.floor(Math.random() * 3), f = rnd(110, 190); for (let i = 0; i < n; i++) { const s = t + i * rnd(0.25, 0.4), o = AC.createOscillator(), fl = AC.createBiquadFilter(), g = AC.createGain(), am = AC.createOscillator(), ag = AC.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, s); o.frequency.linearRampToValueAtTime(f * 0.85, s + 0.18); fl.type = 'lowpass'; fl.frequency.value = 900; am.frequency.value = 28; ag.gain.value = 0.04; am.connect(ag); ag.connect(g.gain); g.gain.setValueAtTime(0.05, s); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.2); o.connect(fl); fl.connect(g); g.connect(d); o.start(s); o.stop(s + 0.22); am.start(s); am.stop(s + 0.22); } },
  plop(t, d) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(400, t); o.frequency.exponentialRampToValueAtTime(1100, t + 0.06); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.06, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08); o.connect(g); g.connect(d); o.start(t); o.stop(t + 0.1); },
  bubble(t, d) { const n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) { const s = t + i * rnd(0.07, 0.2), o = AC.createOscillator(), g = AC.createGain(), f = rnd(180, 380); o.frequency.setValueAtTime(f, s); o.frequency.exponentialRampToValueAtTime(f * 2.2, s + 0.07); g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(0.05, s + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.09); o.connect(g); g.connect(d); o.start(s); o.stop(s + 0.1); } },
  crow(t, d) { const n = 2 + Math.floor(Math.random() * 2); for (let i = 0; i < n; i++) { const s = t + i * 0.42, o = AC.createOscillator(), fl = AC.createBiquadFilter(), g = AC.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(620, s); o.frequency.linearRampToValueAtTime(430, s + 0.28); fl.type = 'bandpass'; fl.frequency.value = 1300; fl.Q.value = 2; g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(0.05, s + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.3); o.connect(fl); fl.connect(g); g.connect(d); o.start(s); o.stop(s + 0.32); } },
  clink(t, d) { const n = 1 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) { const s = t + i * 0.7, o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = rnd(1900, 2400); g.gain.setValueAtTime(0.05, s); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.25); o.connect(g); g.connect(d); o.start(s); o.stop(s + 0.3); } },
  creak(t, d) { const o = AC.createOscillator(), fl = AC.createBiquadFilter(), g = AC.createGain(), f = rnd(70, 120); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * 1.6, t + 0.8); fl.type = 'bandpass'; fl.frequency.value = 600; fl.Q.value = 6; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.04, t + 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9); o.connect(fl); fl.connect(g); g.connect(d); o.start(t); o.stop(t + 0.95); },
  insect(t, d) { const o = AC.createOscillator(), g = AC.createGain(), am = AC.createOscillator(), ag = AC.createGain(), len = rnd(0.8, 1.6); o.frequency.value = rnd(280, 420); o.type = 'sawtooth'; am.frequency.value = rnd(30, 60); ag.gain.value = 0.012; am.connect(ag); ag.connect(g.gain); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.014, t + 0.2); g.gain.linearRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(d); o.start(t); o.stop(t + len); am.start(t); am.stop(t + len); },
};

let lastT = 0, duckK = 1, duckEnd = 0;
// the music steps back for a moment under something great, and comes back slowly
export function duckMusic(k, s) { if (!on || !AC) return; duckK = AC.currentTime < duckEnd ? Math.min(duckK, k) : k; duckEnd = Math.max(duckEnd, AC.currentTime + s); if (!muted) out.gain.setTargetAtTime(3 * duckK, AC.currentTime, 0.04); }
function tick() {
  if (!on || !AC || AC.state !== 'running') return;
  const now = AC.currentTime, dt = Math.min(0.5, lastT ? now - lastT : 0.12); lastT = now;
  // slow crossfade: about eight seconds from one biome to the next
  for (const b of BIOMES) { const target = b === cur ? 1 : 0; w[b] += Math.sign(target - w[b]) * Math.min(Math.abs(target - w[b]), dt / 8); }
  const mix = muted ? 0 : now < duckEnd ? 3 * duckK : 3; // about a third as loud as the game's own sounds at their peaks
  out.gain.setTargetAtTime(mix, now, 0.3);
  // beds follow the mix of biomes you are between, with a slow wobble so the wind gusts
  beds.rain.g.gain.setTargetAtTime(wxRain * 0.09, now, 1.5);
  for (const k of ['wind', 'leaves', 'water']) { let v = 0; for (const b of BIOMES) v += w[b] * AMB[b][k]; if (k === 'wind') v = v * (1 + wxWind * 1.2); const gust = k === 'wind' ? 0.7 + 0.3 * Math.sin(now * 0.31) * Math.sin(now * 0.13 + 1) : 1; beds[k].g.gain.setTargetAtTime(v * gust * (k === 'leaves' ? 0.05 : k === 'water' ? 0.12 : 0.1), now, 0.5); if (k === 'wind') beds.wind.fl.frequency.setTargetAtTime(beds.wind.base * (0.8 + 0.5 * Math.sin(now * 0.17)), now, 1); }
  if (muted) return;
  for (const b of BIOMES) {
    const tr = tracks[b], v = w[b] * tr.song.vol;
    tr.g.gain.setTargetAtTime(v, now, 0.4);
    if (w[b] > 0.02) scheduleTrack(tr, now + 0.35); else tr.next = 0;
    // background life: each sound comes along at random, as often as the biome mix says
    if (w[b] > 0.05) for (const [k, perMin] of Object.entries(AMB[b].ev)) if (Math.random() < perMin / 60 * dt * w[b]) EV[k](now + rnd(0.05, 0.3), chirp());
  }
}
export const soundDebug = () => ({ musicBus, ambBus });
