// Game state and rules: scoring, combos, penalties, hints and the win check.
// Rendering and input read this state; only the functions here mutate it.
import { SCENES, sceneByIndex } from './scenes.js';

export const HINTS_PER_SCENE = 3;
export const WRONG_TIME_PENALTY = 5;
export const WRONG_SCORE_PENALTY = 40;

export function createGame() {
  return {
    sceneIndex: 0,
    found: new Set(),
    score: 0,
    combo: 0,
    bestCombo: 0,
    mistakes: 0,
    hintsLeft: HINTS_PER_SCENE,
    hintIndex: -1,
    hintUntil: 0,
    elapsed: 0,
    penaltySeconds: 0,
    paused: false,
    won: false,
    message: 'Click a difference in either picture!',
    messageUntil: 0,
    wrongMarks: [],
    popups: [],
    reticle: { panel: 0, x: 298, y: 224, visible: false },
    lens: { on: false, x: 0, y: 0 },
    completed: new Set(),
    stars: {},
    still: false,
    clock: 0,
  };
}

export function currentScene(game) {
  return sceneByIndex(game.sceneIndex);
}

export function remaining(game) {
  return currentScene(game).diffs.length - game.found.size;
}

export function startScene(game, index, keepScore = true) {
  game.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  game.found = new Set();
  game.combo = 0;
  game.mistakes = 0;
  game.hintsLeft = HINTS_PER_SCENE;
  game.hintIndex = -1;
  game.elapsed = 0;
  game.penaltySeconds = 0;
  game.paused = false;
  game.won = false;
  game.wrongMarks = [];
  game.popups = [];
  if (!keepScore) game.score = 0;
  const scene = currentScene(game);
  game.message = `${scene.title}: find ${scene.diffs.length} differences!`;
  game.messageUntil = game.clock + 4;
}

// Returns 'found' | 'wrong' | 'ignored' for a guess in panel coordinates.
export function guessAt(game, panel, x, y) {
  if (game.paused || game.won) return 'ignored';
  const scene = currentScene(game);
  let best = -1;
  let bestDist = Infinity;
  scene.diffs.forEach((diff, i) => {
    if (game.found.has(i)) return;
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist <= diff.r && dist < bestDist) {
      best = i;
      bestDist = dist;
    }
  });
  if (best >= 0) {
    game.found.add(best);
    game.combo += 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const gained = 100 + (game.combo - 1) * 25;
    game.score += gained;
    const diff = scene.diffs[best];
    game.popups.push({ panel, x: diff.x, y: diff.y - diff.r - 8, text: `+${gained}`, until: game.clock + 1.4 });
    game.message = diff.label;
    game.messageUntil = game.clock + 3.2;
    if (game.hintIndex === best) game.hintIndex = -1;
    if (remaining(game) === 0) finishScene(game);
    return 'found';
  }
  game.combo = 0;
  game.mistakes += 1;
  game.penaltySeconds += WRONG_TIME_PENALTY;
  game.score = Math.max(0, game.score - WRONG_SCORE_PENALTY);
  game.wrongMarks.push({ panel, x, y, until: game.clock + 0.9 });
  game.message = `Not there — +${WRONG_TIME_PENALTY}s penalty`;
  game.messageUntil = game.clock + 2;
  return 'wrong';
}

export function useHint(game) {
  if (game.paused || game.won || game.hintsLeft <= 0) return -1;
  const scene = currentScene(game);
  const unfound = scene.diffs.map((_, i) => i).filter((i) => !game.found.has(i));
  if (unfound.length === 0) return -1;
  // Hint the difference nearest the reticle so keyboard players get local help.
  const { x, y } = game.reticle;
  unfound.sort((a, b) =>
    Math.hypot(scene.diffs[a].x - x, scene.diffs[a].y - y) -
    Math.hypot(scene.diffs[b].x - x, scene.diffs[b].y - y));
  game.hintsLeft -= 1;
  game.hintIndex = unfound[0];
  game.hintUntil = game.clock + 2.6;
  game.score = Math.max(0, game.score - 25);
  game.message = 'Hint: watch the pulsing ring!';
  game.messageUntil = game.clock + 2.4;
  return game.hintIndex;
}

export function sceneStars(game) {
  const scene = currentScene(game);
  const total = game.elapsed + game.penaltySeconds;
  if (total <= scene.par && game.mistakes <= 2) return 3;
  if (total <= scene.par * 1.8 && game.mistakes <= 6) return 2;
  return 1;
}

function finishScene(game) {
  game.won = true;
  const scene = currentScene(game);
  const timeBonus = Math.max(0, Math.round((scene.par * 1.5 - (game.elapsed + game.penaltySeconds)) * 2));
  game.score += timeBonus;
  game.completed.add(game.sceneIndex);
  game.stars[game.sceneIndex] = Math.max(game.stars[game.sceneIndex] || 0, sceneStars(game));
  game.message = 'Scene complete!';
  game.messageUntil = game.clock + 5;
}

export function tick(game, dt) {
  game.clock += dt;
  if (!game.paused && !game.won) game.elapsed += dt;
  game.wrongMarks = game.wrongMarks.filter((mark) => mark.until > game.clock);
  game.popups = game.popups.filter((popup) => popup.until > game.clock);
  if (game.hintIndex >= 0 && game.hintUntil <= game.clock) game.hintIndex = -1;
}
