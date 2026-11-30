/*
 * All sound effects are synthesised with the Web Audio API — no audio files to download,
 * so they work offline and add zero bytes to the PWA cache.
 */
let ctx: AudioContext | null = null;
let enabled = true;

export function setSoundEnabled(on: boolean) {
  enabled = on;
}

function ac(): AudioContext | null {
  if (!enabled) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

/** Unlock audio on iOS — call from a user gesture. */
export function primeAudio() {
  ac();
}

function tone(freq: number, start: number, dur: number, gain = 0.15, type: OscillatorType = 'sine') {
  const c = ac();
  if (!c) return;
  const t = c.currentTime + start;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

function noise(start: number, dur: number, gain = 0.2, from = 800, to = 3000) {
  const c = ac();
  if (!c) return;
  const t = c.currentTime + start;
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 0.8;
  bp.frequency.setValueAtTime(from, t);
  bp.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(bp).connect(g).connect(c.destination);
  src.start(t);
}

export const sfx = {
  /** Card slides off the deck. */
  draw() {
    noise(0, 0.22, 0.18, 600, 2400);
  },
  /** Paper flip + soft wind chime at the 90° point of the flip. */
  flip() {
    noise(0, 0.12, 0.22, 1500, 4000);
    const chimes = [1318.5, 1760, 2093, 2637];
    chimes.forEach((f, i) => tone(f * (0.98 + Math.random() * 0.04), 0.05 + i * 0.07, 1.4, 0.05));
  },
  /** Mystical bell for receiving an Artifact / Shield. */
  equip() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.08, 0.9, 0.08, 'triangle'));
    tone(2093, 0.35, 1.6, 0.04);
  },
  /** Glass clink for drink cards. */
  clink() {
    tone(2637, 0, 0.5, 0.08);
    tone(3520, 0.005, 0.4, 0.05);
    tone(2793.8, 0.11, 0.45, 0.06);
  },
  /** Low cosmic swell for global events. */
  cosmic() {
    tone(110, 0, 1.6, 0.12, 'sine');
    tone(164.8, 0.1, 1.5, 0.08, 'sine');
    tone(220, 0.2, 1.4, 0.06, 'triangle');
  },
  /** Activating an item. */
  activate() {
    [880, 1174.7, 1568].forEach((f, i) => tone(f, i * 0.06, 0.7, 0.07, 'triangle'));
  },
  tick() {
    tone(1200, 0, 0.06, 0.05, 'square');
  },
  alarm() {
    [0, 0.18, 0.36].forEach((s) => tone(880, s, 0.15, 0.1, 'square'));
  },
  tap() {
    tone(660, 0, 0.08, 0.05, 'triangle');
  },
};

export function vibrate(pattern: number | number[]) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* unsupported */
  }
}
