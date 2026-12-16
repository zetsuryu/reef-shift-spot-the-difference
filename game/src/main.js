// Reef Shift boot: builds the game, applies any deep-link demo parameters
// (?scene=2&found=4&still=1&hint=1&lens=1&win=1), and runs the frame loop.
import { createGame, startScene, tick, currentScene } from './state.js';
import { render, PANEL_X, PANEL_Y } from './render.js';
import { attachInput } from './input.js';
import { SCENES } from './scenes.js';

const canvas = document.getElementById('game');
const g = canvas.getContext('2d');
const game = createGame();

function applyDeepLink() {
  const params = new URLSearchParams(window.location.search);
  const sceneParam = Number(params.get('scene'));
  startScene(game, Number.isFinite(sceneParam) && sceneParam >= 1 ? sceneParam - 1 : 0, false);

  const scene = currentScene(game);
  const foundParam = Number(params.get('found'));
  if (Number.isFinite(foundParam) && foundParam > 0) {
    for (let i = 0; i < Math.min(foundParam, scene.diffs.length); i++) {
      game.found.add(i);
    }
    game.score = game.found.size * 125;
    game.combo = Math.min(game.found.size, 4);
    game.bestCombo = game.combo;
    const last = scene.diffs[game.found.size - 1];
    if (last) {
      game.message = last.label;
      game.messageUntil = Number.POSITIVE_INFINITY;
    }
  }
  const timeParam = Number(params.get('time'));
  game.elapsed = Number.isFinite(timeParam) && timeParam > 0 ? timeParam : 47;
  if (params.get('still') === '1') game.still = true;
  if (params.get('hint') === '1') {
    const next = scene.diffs.findIndex((_, i) => !game.found.has(i));
    if (next >= 0) {
      game.hintIndex = next;
      game.hintUntil = Number.POSITIVE_INFINITY;
      game.hintsLeft = 2;
    }
  }
  if (params.get('lens') === '1') {
    const target = scene.diffs.find((_, i) => !game.found.has(i)) || scene.diffs[0];
    game.lens.on = true;
    game.lens.x = PANEL_X[1] + target.x;
    game.lens.y = PANEL_Y + target.y;
  }
  if (params.get('reticle') === '1') {
    game.reticle.visible = true;
    game.reticle.panel = 1;
    const target = scene.diffs.find((_, i) => !game.found.has(i)) || scene.diffs[0];
    game.reticle.x = target.x;
    game.reticle.y = target.y;
  }
  if (params.get('win') === '1') {
    scene.diffs.forEach((_, i) => game.found.add(i));
    game.won = true;
    game.completed.add(game.sceneIndex);
    game.score = 1450;
    game.bestCombo = 6;
    game.mistakes = 1;
    game.elapsed = Math.round(scene.par * 0.72);
  }
  if (params.get('paused') === '1') game.paused = true;
  document.title = `Reef Shift — ${scene.title} (${SCENES.length} scenes)`;
}

applyDeepLink();
attachInput(canvas, game);
canvas.focus();

let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  if (!game.still) tick(game, dt);
  render(g, game);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
