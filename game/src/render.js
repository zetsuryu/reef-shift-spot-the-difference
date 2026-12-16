// Canvas rendering: header HUD with the big remaining counter, the twin
// panels with found markers, footer controls, and pause / win overlays.
import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { currentScene, remaining, sceneStars } from './state.js';
import { formatClock } from './rng.js';
import { isMuted } from './audio.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_Y = 106;
export const PANEL_X = [16, 668];

const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';

export function layoutButtons(game) {
  const buttons = [];
  // scene tabs along the footer
  SCENES.forEach((scene, i) => {
    buttons.push({
      id: `scene-${i}`, x: 16 + i * 196, y: 640, w: 184, h: 44,
      label: `${i + 1}. ${scene.title}`,
      active: game.sceneIndex === i,
      done: game.completed.has(i),
    });
  });
  const actions = [
    ['hint', `Hint (${game.hintsLeft})`],
    ['pause', game.paused ? 'Resume' : 'Pause'],
    ['mute', isMuted() ? 'Sound: Off' : 'Sound: On'],
    ['restart', 'Restart'],
  ];
  actions.forEach(([id, label], i) => {
    buttons.push({ id, x: 812 + i * 116, y: 640, w: 106, h: 44, label, active: false });
  });
  if (game.won) {
    buttons.push({ id: 'next', x: 500, y: 452, w: 280, h: 56, label: 'Next Scene  ▶', active: true });
    buttons.push({ id: 'replay', x: 500, y: 520, w: 280, h: 44, label: 'Replay this scene', active: false });
  }
  if (game.paused && !game.won) {
    buttons.push({ id: 'resume', x: 520, y: 380, w: 240, h: 54, label: 'Resume  ▶', active: true });
  }
  return buttons;
}

function rounded(g, x, y, w, h, r) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

function drawBackdrop(g) {
  const grad = g.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, '#0a3d57');
  grad.addColorStop(0.5, '#07304a');
  grad.addColorStop(1, '#04202f');
  g.fillStyle = grad;
  g.fillRect(0, 0, VIEW_W, VIEW_H);
  // faint rising bubbles in the frame itself
  g.strokeStyle = 'rgba(160, 225, 255, 0.18)';
  g.lineWidth = 1.6;
  for (let i = 0; i < 26; i++) {
    const bx = (i * 173) % VIEW_W;
    const by = (i * 97) % VIEW_H;
    g.beginPath();
    g.arc(bx, by, 3 + (i % 4) * 2, 0, Math.PI * 2);
    g.stroke();
  }
}

function drawHeader(g, game) {
  const scene = currentScene(game);
  g.textBaseline = 'middle';

  // title block, top-left
  g.textAlign = 'left';
  g.font = `900 40px ${FONT}`;
  g.fillStyle = '#ffffff';
  g.fillText('REEF SHIFT', 20, 34);
  g.font = `700 18px ${FONT}`;
  g.fillStyle = '#8fe3ff';
  g.fillText(`${scene.title} — ${scene.subtitle}`, 22, 72);

  // the big remaining counter, dead centre so it reads at thumbnail size
  const left = remaining(game);
  const total = scene.diffs.length;
  rounded(g, 472, 8, 336, 84, 20);
  const pill = g.createLinearGradient(0, 8, 0, 92);
  pill.addColorStop(0, left === 0 ? '#1d9e6c' : '#ff8a3d');
  pill.addColorStop(1, left === 0 ? '#127a52' : '#e85d04');
  g.fillStyle = pill;
  g.fill();
  g.lineWidth = 3;
  g.strokeStyle = 'rgba(255,255,255,0.85)';
  g.stroke();
  g.textAlign = 'center';
  g.font = `900 52px ${FONT}`;
  g.fillStyle = '#ffffff';
  g.shadowColor = 'rgba(0,0,0,0.35)';
  g.shadowBlur = 0;
  g.shadowOffsetY = 3;
  g.fillText(left === 0 ? 'ALL FOUND!' : `${left} LEFT`, 640, 40);
  g.shadowOffsetY = 0;
  // progress dots: filled = found
  const dotGap = 26;
  const startX = 640 - ((total - 1) * dotGap) / 2;
  for (let i = 0; i < total; i++) {
    g.beginPath();
    g.arc(startX + i * dotGap, 76, 8, 0, Math.PI * 2);
    g.fillStyle = i < game.found.size ? '#7CFC9A' : 'rgba(255,255,255,0.35)';
    g.fill();
    g.lineWidth = 2;
    g.strokeStyle = 'rgba(255,255,255,0.9)';
    g.stroke();
    if (i < game.found.size) {
      g.font = `900 11px ${FONT}`;
      g.fillStyle = '#0a4a2c';
      g.fillText('✓', startX + i * dotGap, 77);
    }
  }

  // score / timer / combo, top-right
  g.textAlign = 'right';
  g.font = `900 30px ${FONT}`;
  g.fillStyle = '#ffd94d';
  g.fillText(`★ ${game.score}`, 1260, 30);
  g.font = `800 22px ${FONT}`;
  g.fillStyle = '#dff6ff';
  const clock = formatClock(game.elapsed + game.penaltySeconds);
  g.fillText(`⏱ ${clock}   par ${formatClock(scene.par)}`, 1260, 64);
  if (game.combo >= 2) {
    g.font = `900 20px ${FONT}`;
    g.fillStyle = '#7CFC9A';
    g.fillText(`COMBO ×${game.combo}`, 1260, 90);
  }
}

function drawFoundMarker(g, game, diff) {
  const r = Math.max(22, diff.r * 0.82);
  const pulse = game.still ? 0 : Math.sin(game.clock * 3.2) * 1.6;
  g.save();
  g.translate(diff.x, diff.y);
  g.beginPath();
  g.arc(0, 0, r + pulse, 0, Math.PI * 2);
  g.lineWidth = 7;
  g.strokeStyle = '#ffffff';
  g.stroke();
  g.beginPath();
  g.arc(0, 0, r + pulse, 0, Math.PI * 2);
  g.lineWidth = 4;
  g.strokeStyle = '#19c37d';
  g.stroke();
  // check badge
  g.beginPath();
  g.arc(r * 0.72, -r * 0.72, 12, 0, Math.PI * 2);
  g.fillStyle = '#19c37d';
  g.fill();
  g.lineWidth = 2.6;
  g.strokeStyle = '#ffffff';
  g.stroke();
  g.font = `900 15px ${FONT}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#ffffff';
  g.fillText('✓', r * 0.72, -r * 0.72 + 1);
  g.restore();
}

function drawPanel(g, game, panel, t) {
  const scene = currentScene(game);
  const x0 = PANEL_X[panel];
  g.save();
  rounded(g, x0 - 4, PANEL_Y - 4, PANEL_W + 8, PANEL_H + 8, 16);
  g.fillStyle = '#eaf9ff';
  g.fill();
  g.lineWidth = 3;
  g.strokeStyle = 'rgba(120, 220, 255, 0.65)';
  g.stroke();
  rounded(g, x0, PANEL_Y, PANEL_W, PANEL_H, 12);
  g.clip();
  g.translate(x0, PANEL_Y);
  scene.paint(g, panel === 1, t);

  // hint ring pulses on both panels
  if (game.hintIndex >= 0) {
    const diff = scene.diffs[game.hintIndex];
    const phase = game.still ? 0.5 : (game.clock * 1.6) % 1;
    g.beginPath();
    g.arc(diff.x, diff.y, diff.r * (0.55 + phase * 0.75), 0, Math.PI * 2);
    g.lineWidth = 5;
    g.strokeStyle = `rgba(255, 217, 77, ${1 - phase})`;
    g.stroke();
    g.beginPath();
    g.arc(diff.x, diff.y, diff.r * 0.55, 0, Math.PI * 2);
    g.lineWidth = 3.4;
    g.setLineDash([8, 7]);
    g.strokeStyle = '#ffd94d';
    g.stroke();
    g.setLineDash([]);
  }

  for (const i of game.found) drawFoundMarker(g, game, scene.diffs[i]);

  // wrong-click crosses
  for (const mark of game.wrongMarks) {
    if (mark.panel !== panel) continue;
    g.strokeStyle = '#ff3355';
    g.lineWidth = 6;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(mark.x - 14, mark.y - 14); g.lineTo(mark.x + 14, mark.y + 14);
    g.moveTo(mark.x + 14, mark.y - 14); g.lineTo(mark.x - 14, mark.y + 14);
    g.stroke();
  }

  // keyboard reticle
  if (game.reticle.visible && game.reticle.panel === panel && !game.won) {
    const { x, y } = game.reticle;
    g.strokeStyle = '#ffd94d';
    g.lineWidth = 3.4;
    g.beginPath();
    g.arc(x, y, 20, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.moveTo(x - 30, y); g.lineTo(x - 10, y);
    g.moveTo(x + 10, y); g.lineTo(x + 30, y);
    g.moveTo(x, y - 30); g.lineTo(x, y - 10);
    g.moveTo(x, y + 10); g.lineTo(x, y + 30);
    g.stroke();
    g.beginPath();
    g.arc(x, y, 3, 0, Math.PI * 2);
    g.fillStyle = '#ffd94d';
    g.fill();
  }

  // score popups float up from the find
  for (const popup of game.popups) {
    if (popup.panel !== panel) continue;
    const age = 1.4 - (popup.until - game.clock);
    g.font = `900 26px ${FONT}`;
    g.textAlign = 'center';
    g.lineWidth = 5;
    g.strokeStyle = 'rgba(4, 40, 26, 0.85)';
    const py = popup.y - age * 26;
    g.strokeText(popup.text, popup.x, py);
    g.fillStyle = '#7CFC9A';
    g.fillText(popup.text, popup.x, py);
  }
  g.restore();

  // panel caption
  g.font = `800 15px ${FONT}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = 'rgba(223, 246, 255, 0.85)';
  g.fillText(panel === 0 ? 'ORIGINAL' : 'CHANGED — spot every shift', x0 + PANEL_W / 2, PANEL_Y + PANEL_H + 18);
}

const lensCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
if (lensCanvas) { lensCanvas.width = PANEL_W; lensCanvas.height = PANEL_H; }

function drawLens(g, game, t) {
  if (!game.lens.on || !lensCanvas) return;
  const { x, y } = game.lens;
  const panel = x >= PANEL_X[1] ? 1 : 0;
  const localX = x - PANEL_X[panel];
  const localY = y - PANEL_Y;
  if (localX < 0 || localX > PANEL_W || localY < 0 || localY > PANEL_H) return;
  const lg = lensCanvas.getContext('2d');
  currentScene(game).paint(lg, panel === 1, t);
  const R = 92;
  const zoom = 2.1;
  g.save();
  g.beginPath();
  g.arc(x, y, R, 0, Math.PI * 2);
  g.clip();
  g.drawImage(
    lensCanvas,
    localX - R / zoom, localY - R / zoom, (R * 2) / zoom, (R * 2) / zoom,
    x - R, y - R, R * 2, R * 2,
  );
  g.restore();
  g.beginPath();
  g.arc(x, y, R, 0, Math.PI * 2);
  g.lineWidth = 7;
  g.strokeStyle = '#ffd94d';
  g.stroke();
  g.lineWidth = 2.4;
  g.strokeStyle = '#7a5200';
  g.stroke();
  // handle
  g.strokeStyle = '#ffd94d';
  g.lineWidth = 13;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x + R * 0.72, y + R * 0.72);
  g.lineTo(x + R * 1.25, y + R * 1.25);
  g.stroke();
}

function drawFooter(g, game) {
  // message line above the buttons
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  if (game.message && game.clock <= game.messageUntil) {
    g.font = `800 23px ${FONT}`;
    g.lineWidth = 5;
    g.strokeStyle = 'rgba(3, 24, 36, 0.9)';
    g.strokeText(game.message, VIEW_W / 2, 606);
    g.fillStyle = '#ffffff';
    g.fillText(game.message, VIEW_W / 2, 606);
  }
  for (const button of layoutButtons(game)) {
    if (button.id === 'next' || button.id === 'replay' || button.id === 'resume') continue;
    rounded(g, button.x, button.y, button.w, button.h, 12);
    g.fillStyle = button.active ? '#ffb703' : 'rgba(16, 84, 116, 0.92)';
    g.fill();
    g.lineWidth = 2.4;
    g.strokeStyle = button.active ? '#ffffff' : 'rgba(143, 227, 255, 0.55)';
    g.stroke();
    g.font = `800 ${button.w > 150 ? 17 : 16}px ${FONT}`;
    g.fillStyle = button.active ? '#4a2f00' : '#dff6ff';
    const label = button.done ? `✓ ${button.label}` : button.label;
    g.fillText(label, button.x + button.w / 2, button.y + button.h / 2 + 1);
  }
  g.font = `600 14.5px ${FONT}`;
  g.fillStyle = 'rgba(190, 230, 245, 0.75)';
  g.fillText(
    'Click either picture  •  Arrows + Enter: keyboard hunt  •  Hold right mouse / Z: magnifier  •  H hint  •  P pause  •  R restart  •  1–4 scenes',
    VIEW_W / 2, 704,
  );
}

function drawOverlayCard(g, title, lines) {
  g.fillStyle = 'rgba(2, 18, 28, 0.62)';
  g.fillRect(0, 0, VIEW_W, VIEW_H);
  rounded(g, 400, 168, 480, 420, 26);
  const grad = g.createLinearGradient(0, 168, 0, 588);
  grad.addColorStop(0, '#0d5a7d');
  grad.addColorStop(1, '#073a54');
  g.fillStyle = grad;
  g.fill();
  g.lineWidth = 4;
  g.strokeStyle = '#8fe3ff';
  g.stroke();
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `900 44px ${FONT}`;
  g.fillStyle = '#ffffff';
  g.fillText(title, VIEW_W / 2, 226);
  lines.forEach((line, i) => {
    g.font = line.big ? `900 30px ${FONT}` : `700 21px ${FONT}`;
    g.fillStyle = line.color || '#dff6ff';
    g.fillText(line.text, VIEW_W / 2, 286 + i * 40);
  });
}

function drawOverlays(g, game) {
  if (game.won) {
    const scene = currentScene(game);
    const stars = sceneStars(game);
    const starRow = '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
    drawOverlayCard(g, 'SCENE COMPLETE!', [
      { text: starRow, big: true, color: '#ffd94d' },
      { text: `${scene.title} — all ${scene.diffs.length} differences found` },
      { text: `Time ${formatClock(game.elapsed + game.penaltySeconds)}  •  Mistakes ${game.mistakes}  •  Best combo ×${Math.max(1, game.bestCombo)}` },
      { text: `Score ★ ${game.score}`, big: true, color: '#7CFC9A' },
    ]);
  } else if (game.paused) {
    drawOverlayCard(g, 'PAUSED', [
      { text: 'The reef holds its breath…' },
      { text: `${remaining(game)} differences still hiding` },
    ]);
  }
  // overlay buttons sit on top of the card
  for (const button of layoutButtons(game)) {
    if (!['next', 'replay', 'resume'].includes(button.id)) continue;
    rounded(g, button.x, button.y, button.w, button.h, 14);
    g.fillStyle = button.active ? '#ffb703' : 'rgba(16, 84, 116, 0.95)';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#ffffff';
    g.stroke();
    g.font = `900 22px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = button.active ? '#4a2f00' : '#dff6ff';
    g.fillText(button.label, button.x + button.w / 2, button.y + button.h / 2 + 1);
  }
}

export function render(g, game) {
  const t = game.still ? 2.4 : game.clock;
  drawBackdrop(g);
  drawHeader(g, game);
  drawPanel(g, game, 0, t);
  drawPanel(g, game, 1, t);
  // centre divider badge
  g.beginPath();
  g.arc(VIEW_W / 2, PANEL_Y + PANEL_H / 2, 25, 0, Math.PI * 2);
  g.fillStyle = '#ffb703';
  g.fill();
  g.lineWidth = 3.4;
  g.strokeStyle = '#ffffff';
  g.stroke();
  g.font = `900 19px ${FONT}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#4a2f00';
  g.fillText('VS', VIEW_W / 2, PANEL_Y + PANEL_H / 2 + 1);
  drawLens(g, game, t);
  drawFooter(g, game);
  drawOverlays(g, game);
}
