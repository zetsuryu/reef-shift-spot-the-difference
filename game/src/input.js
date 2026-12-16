// Mouse and keyboard input: panel guesses, footer buttons, the keyboard
// reticle hunt, and the hold-to-zoom magnifier lens.
import { PANEL_W, PANEL_H } from './scenes.js';
import { PANEL_X, PANEL_Y, VIEW_W, VIEW_H, layoutButtons } from './render.js';
import { guessAt, useHint, startScene } from './state.js';
import { playFind, playWrong, playHint, playClick, playWin, setMuted, isMuted } from './audio.js';
import { clamp } from './rng.js';

export function panelAt(x, y) {
  for (let panel = 0; panel < 2; panel++) {
    const lx = x - PANEL_X[panel];
    const ly = y - PANEL_Y;
    if (lx >= 0 && lx <= PANEL_W && ly >= 0 && ly <= PANEL_H) {
      return { panel, x: lx, y: ly };
    }
  }
  return null;
}

function buttonAt(game, x, y) {
  // Overlay buttons are listed last and must win over footer buttons.
  const buttons = layoutButtons(game);
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b.id;
  }
  return null;
}

export function activateButton(game, id) {
  if (!id) return;
  playClick();
  if (id.startsWith('scene-')) {
    startScene(game, Number(id.slice(6)));
  } else if (id === 'hint') {
    if (useHint(game) >= 0) playHint();
  } else if (id === 'pause' || id === 'resume') {
    game.paused = !game.paused;
  } else if (id === 'mute') {
    setMuted(!isMuted());
  } else if (id === 'restart' || id === 'replay') {
    startScene(game, game.sceneIndex);
  } else if (id === 'next') {
    startScene(game, game.sceneIndex + 1);
  }
}

function guess(game, panel, x, y) {
  const result = guessAt(game, panel, x, y);
  if (result === 'found') {
    if (game.won) playWin();
    else playFind(game.combo);
  } else if (result === 'wrong') {
    playWrong();
  }
  return result;
}

export function attachInput(canvas, game) {
  const toView = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
      y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
    };
  };

  canvas.addEventListener('contextmenu', (event) => event.preventDefault());

  canvas.addEventListener('pointerdown', (event) => {
    canvas.focus();
    const { x, y } = toView(event);
    if (event.button === 2) {
      game.lens.on = true;
      game.lens.x = x;
      game.lens.y = y;
      return;
    }
    const id = buttonAt(game, x, y);
    if (id) {
      activateButton(game, id);
      return;
    }
    const hit = panelAt(x, y);
    if (hit) guess(game, hit.panel, hit.x, hit.y);
  });

  canvas.addEventListener('pointermove', (event) => {
    const { x, y } = toView(event);
    if (game.lens.on) {
      game.lens.x = x;
      game.lens.y = y;
    }
    const hit = panelAt(x, y);
    if (hit) {
      game.reticle.panel = hit.panel;
      game.reticle.x = hit.x;
      game.reticle.y = hit.y;
    }
  });

  const releaseLens = () => { game.lens.on = false; };
  canvas.addEventListener('pointerup', releaseLens);
  canvas.addEventListener('pointerleave', releaseLens);

  canvas.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 42 : 16;
    const reticle = game.reticle;
    const move = (dx, dy) => {
      reticle.visible = true;
      reticle.x = clamp(reticle.x + dx, 8, PANEL_W - 8);
      reticle.y = clamp(reticle.y + dy, 8, PANEL_H - 8);
      event.preventDefault();
    };
    switch (event.key) {
      case 'ArrowLeft': move(-step, 0); break;
      case 'ArrowRight': move(step, 0); break;
      case 'ArrowUp': move(0, -step); break;
      case 'ArrowDown': move(0, step); break;
      case 'q': case 'Q': case 'e': case 'E':
        reticle.visible = true;
        reticle.panel = 1 - reticle.panel;
        break;
      case 'Enter': case ' ':
        reticle.visible = true;
        guess(game, reticle.panel, reticle.x, reticle.y);
        event.preventDefault();
        break;
      case 'h': case 'H': activateButton(game, 'hint'); break;
      case 'p': case 'P': activateButton(game, 'pause'); break;
      case 'm': case 'M': activateButton(game, 'mute'); break;
      case 'r': case 'R': activateButton(game, 'restart'); break;
      case 'n': case 'N': if (game.won) activateButton(game, 'next'); break;
      case 'z': case 'Z':
        game.lens.on = true;
        game.lens.x = PANEL_X[reticle.panel] + reticle.x;
        game.lens.y = PANEL_Y + reticle.y;
        break;
      case '1': case '2': case '3': case '4':
        activateButton(game, `scene-${Number(event.key) - 1}`);
        break;
      default: break;
    }
  });

  canvas.addEventListener('keyup', (event) => {
    if (event.key === 'z' || event.key === 'Z') game.lens.on = false;
  });
}
