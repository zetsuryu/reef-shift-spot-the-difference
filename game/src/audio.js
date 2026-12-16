// Tiny WebAudio synth: every sound is generated, no audio files ship.
// The context is created lazily on the first user gesture (browser policy).

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16, slideTo = null) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A find chimes higher as the combo grows, like bubbles rising.
export function playFind(combo) {
  const base = 660 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.26, 'sine', 0.15);
  tone(base * 2, 0.14, 0.3, 'triangle', 0.1);
}

export function playWrong() {
  tone(160, 0, 0.28, 'sawtooth', 0.1, 92);
  tone(84, 0, 0.28, 'square', 0.05, 60);
}

export function playHint() {
  tone(1180, 0, 0.16, 'sine', 0.12);
  tone(1180, 0.2, 0.16, 'sine', 0.12);
  tone(1560, 0.4, 0.24, 'sine', 0.1);
}

export function playClick() {
  tone(880, 0, 0.07, 'triangle', 0.08);
}

export function playWin() {
  const notes = [523, 659, 784, 1046, 784, 1046, 1318];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.34, 'triangle', 0.16));
  tone(261, 0, 1.1, 'sine', 0.07);
  tone(392, 0.26, 0.9, 'sine', 0.06);
}
