// Deterministic helpers: both panels must render pixel-identical scenery,
// so every scatter in the painters draws from a seeded generator, never Math.random.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => a + (b - a) * t;

// A fresh generator per painter call keeps left and right panels in lockstep.
export function scatter(seed) {
  const rand = mulberry32(seed);
  return {
    range: (lo, hi) => lo + rand() * (hi - lo),
    pick: (list) => list[Math.floor(rand() * list.length)],
    chance: (p) => rand() < p,
  };
}

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}
