// The two sunlit scenes. Each painter draws the same reef twice; `alt` flips
// exactly the listed differences in the right-hand panel and nothing else.
import {
  blob, fish, starfish, coralBranch, anemone, shell, clam, crab, turtle,
  seahorse, jellyfish, urchin, kelpFrond, bubbleTrail, woodenSign, rock,
  godRays, plankton,
} from './art-kit.js';
import { scatter } from './rng.js';

export const PANEL_W = 596;
export const PANEL_H = 448;

function waterGradient(g, top, mid, low) {
  const grad = g.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, top);
  grad.addColorStop(0.55, mid);
  grad.addColorStop(1, low);
  g.fillStyle = grad;
  g.fillRect(0, 0, PANEL_W, PANEL_H);
}

function sandFloor(g, fill, speckleSeed) {
  g.beginPath();
  g.moveTo(0, PANEL_H);
  g.lineTo(0, 404);
  g.bezierCurveTo(150, 388, 300, 416, 430, 400);
  g.bezierCurveTo(510, 390, 560, 402, PANEL_W, 396);
  g.lineTo(PANEL_W, PANEL_H);
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  const s = scatter(speckleSeed);
  g.fillStyle = 'rgba(146, 104, 52, 0.35)';
  for (let i = 0; i < 90; i++) {
    g.beginPath();
    g.arc(s.range(4, PANEL_W - 4), s.range(402, PANEL_H - 4), s.range(1, 2.6), 0, Math.PI * 2);
    g.fill();
  }
}

function distantReef(g, fill, seed) {
  const s = scatter(seed);
  g.fillStyle = fill;
  g.beginPath();
  g.moveTo(0, PANEL_H);
  let x = 0;
  while (x < PANEL_W) {
    const w = s.range(46, 96);
    const h = s.range(70, 170);
    g.quadraticCurveTo(x + w / 2, PANEL_H - h - 46, x + w, PANEL_H - h * 0.55);
    x += w;
  }
  g.lineTo(PANEL_W, PANEL_H);
  g.closePath();
  g.fill();
}

function fishSchool(g, seed, count, cx, cy, body, stripe, skipIndex = -1) {
  const s = scatter(seed);
  for (let i = 0; i < count; i++) {
    const ox = s.range(-120, 120);
    const oy = s.range(-34, 34) + Math.abs(ox) * 0.12;
    const size = s.range(0.5, 0.78);
    if (i === skipIndex) continue;
    fish(g, cx + ox, cy + oy, size, body, stripe, 1);
  }
}

// ---------------------------------------------------------------- Coral Garden
function paintCoralGarden(g, alt, t) {
  waterGradient(g, '#37b6d9', '#1283b8', '#0a5d8f');
  godRays(g, PANEL_W, PANEL_H, 'rgba(255, 246, 190, 0.20)', 5, 3);
  distantReef(g, 'rgba(10, 84, 120, 0.55)', 41);
  plankton(g, PANEL_W, PANEL_H, 97, 70, 'rgba(220, 250, 255, 0.5)');

  // surface shimmer band
  for (let i = 0; i < 9; i++) {
    blob(g, 40 + i * 66, 10 + (i % 3) * 5, 26, 3.6, 'rgba(255,255,255,0.22)');
  }

  sandFloor(g, '#f2d492', 12);

  // back corals and rocks
  coralBranch(g, 52, 408, 120, '#ff8fab', -0.15);
  coralBranch(g, 560, 412, 132, '#ffb703', 0.12);
  coralBranch(g, 262, 414, 84, '#c77dff', 0.2);
  rock(g, 96, 392, 150, 92, '#5b7d8c', '#7fa6b5');
  rock(g, 492, 398, 168, 84, '#52707f', '#7598a8');
  rock(g, 330, 420, 130, 62, '#648696', '#86a9ba');

  // the tall pink staghorn whose colour is difference #5
  coralBranch(g, 330, 398, 168, alt ? '#12b5a5' : '#ff5d8f', 0.05);
  coralBranch(g, 420, 410, 96, '#ff9770', -0.2);
  coralBranch(g, 176, 414, 78, '#ffd166', 0.18);

  // anemone beds (left one recolours: difference #9)
  anemone(g, 168, 404, 30, alt ? '#3a6fd8' : '#2e9e6b', alt ? '#ffd94d' : '#ff8fab');
  anemone(g, 448, 416, 24, '#7b4fa6', '#c77dff');
  anemone(g, 66, 428, 20, '#c75146', '#ffb703');

  // starfish on the left rock vanishes: difference #2
  if (!alt) starfish(g, 86, 352, 24, '#ff9770', 0.4);
  starfish(g, 520, 428, 17, '#c77dff', 1.1);
  starfish(g, 286, 432, 14, '#ff5d8f', 2.2);

  // clam gains a pearl: difference #3
  clam(g, 470, 388, 34, '#8e6cc8', alt);
  clam(g, 128, 430, 20, '#e07a5f', false);

  // reef sign renumbers itself: difference #6
  woodenSign(g, 212, 384, 96, 52, ['REEF', alt ? 'No. 9' : 'No. 7'], '#ffd94d');

  // shells and urchins scattered on the sand
  shell(g, 356, 432, 16, '#ffe5ec', '#ff8fab', 0.3);
  shell(g, 44, 436, 13, '#caf0f8', '#48cae4', -0.4);
  shell(g, 548, 404, 12, '#fff3b0', '#e07a5f', 0.9);
  urchin(g, 402, 428, 15, '#3d348b');
  urchin(g, 24, 414, 12, '#5a189a');

  // turtle loses a shell plate: difference #7
  turtle(g, 402, 116, 1.12, '#2e8b62', '#ffd166', 1, alt ? 4 : 5);

  // seahorse drifts lower: difference #4
  seahorse(g, 516, alt ? 262 : 204, 1.05, '#ffb703', -1);
  seahorse(g, 70, 196, 0.8, '#ff8fab', 1);

  // hero clownfish changes colour: difference #1
  fish(g, 150, 150, 1.5, alt ? '#7b2ff7' : '#ff7b00', '#ffffff', 1, alt ? '#3a0ca3' : '#e85d04');
  fish(g, 236, 196, 0.95, '#ffd60a', '#4361ee', -1);
  fish(g, 96, 258, 0.85, '#4cc9f0', '#7209b7', 1);
  fish(g, 540, 150, 0.9, '#06d6a0', '#ffd166', -1);
  fish(g, 318, 238, 0.8, '#ef476f', '#ffd166', 1);
  fish(g, 262, 322, 0.92, '#06d6a0', '#07304a', 1);
  fish(g, 452, 262, 0.78, '#ff8fab', '#ffffff', -1);
  jellyfish(g, 356, 168, 15, 'rgba(255, 183, 213, 0.9)', 'rgba(255,150,200,0.22)');

  // silver school loses one member: difference #10 (the skipped slot sits near 327,37)
  fishSchool(g, 555, 13, 292, 66, '#caf0f8', '#48cae4', alt ? 10 : -1);
  fishSchool(g, 777, 8, 120, 84, '#ffe5ec', '#ff8fab');

  // bubble columns; an extra ring bubble appears: difference #8
  bubbleTrail(g, 452, 360, 6, 30, 4, Math.sin(t * 1.3) * 2);
  bubbleTrail(g, 118, 330, 5, 34, 3.4, Math.cos(t * 1.1) * 2);
  if (alt) {
    g.beginPath(); g.arc(262, 128, 17, 0, Math.PI * 2);
    g.lineWidth = 5; g.strokeStyle = 'rgba(230, 250, 255, 0.9)'; g.stroke();
    g.beginPath(); g.arc(256, 121, 4, 0, Math.PI * 2);
    g.fillStyle = 'rgba(255,255,255,0.95)'; g.fill();
  }

  crab(g, 300, 424, 0.62, '#e63946');
}

// ----------------------------------------------------------------- Kelp Forest
function paintKelpForest(g, alt, t) {
  waterGradient(g, '#2ea88a', '#127a6d', '#0a4f52');
  godRays(g, PANEL_W, PANEL_H, 'rgba(220, 255, 200, 0.18)', 6, 11);
  distantReef(g, 'rgba(6, 66, 62, 0.6)', 63);
  plankton(g, PANEL_W, PANEL_H, 31, 60, 'rgba(220, 255, 235, 0.45)');
  sandFloor(g, '#d9c184', 23);

  // kelp wall: back row darker, front row bright (left frond loses leaves: #7)
  const sway = Math.sin(t * 0.8) * 4;
  for (const [x, h] of [[30, 330], [130, 380], [250, 350], [380, 390], [500, 340], [575, 370]]) {
    kelpFrond(g, x, 430, h, '#0e6b4f', sway + x * 0.01);
  }
  kelpFrond(g, 84, 436, 300, '#1d9e6c', sway, !alt);
  kelpFrond(g, 196, 438, 262, '#25b578', -sway);
  kelpFrond(g, 452, 436, 288, '#1d9e6c', sway * 0.7);
  kelpFrond(g, 548, 438, 240, '#2fbf71', -sway * 0.6);

  rock(g, 150, 404, 170, 86, '#4c6b63', '#6d8f84');
  rock(g, 470, 410, 160, 76, '#436158', '#648478');
  rock(g, 322, 428, 120, 54, '#55766a', '#77978a');

  // sunken anchor; its rope vanishes: difference #4
  if (!alt) {
    g.strokeStyle = '#8a6d3b';
    g.lineWidth = 5;
    g.setLineDash([9, 6]);
    g.beginPath();
    g.moveTo(330, 318);
    g.quadraticCurveTo(306, 210, 338, 96);
    g.stroke();
    g.setLineDash([]);
  }
  g.save();
  g.translate(330, 372);
  g.strokeStyle = '#37424a';
  g.lineCap = 'round';
  g.lineWidth = 9;
  g.beginPath(); g.moveTo(0, -54); g.lineTo(0, 34); g.stroke();
  g.lineWidth = 7;
  g.beginPath(); g.moveTo(-26, -38); g.lineTo(26, -38); g.stroke();
  g.beginPath();
  g.moveTo(-40, 6);
  g.quadraticCurveTo(-38, 40, 0, 42);
  g.quadraticCurveTo(38, 40, 40, 6);
  g.stroke();
  g.beginPath(); g.arc(0, -64, 10, 0, Math.PI * 2);
  g.lineWidth = 6; g.stroke();
  blob(g, -42, 2, 9, 6, '#37424a', 0.7);
  blob(g, 42, 2, 9, 6, '#37424a', -0.7);
  g.restore();

  // seal pup cruising the mid-water
  g.save();
  g.translate(300, 168);
  blob(g, -52, 6, 20, 8, '#8fa6b3', 0.5);
  blob(g, 0, 0, 52, 21, '#a9bfca', -0.06);
  blob(g, 8, 8, 40, 13, '#e8f1f4', -0.04);
  blob(g, 54, -8, 17, 14, '#a9bfca');
  blob(g, 66, -4, 8, 6, '#e8f1f4');
  blob(g, 6, 18, 18, 7, '#7e97a5', 0.5);
  g.beginPath(); g.arc(58, -12, 2.6, 0, Math.PI * 2);
  g.fillStyle = '#06222f'; g.fill();
  g.restore();

  // an extra jellyfish drifts in: difference #3
  jellyfish(g, 128, 104, 20, 'rgba(255, 183, 213, 0.92)', 'rgba(255,150,200,0.25)');
  if (alt) jellyfish(g, 500, 104, 23, 'rgba(178, 242, 255, 0.95)', 'rgba(120,220,255,0.30)');

  // yellow tang turns around: difference #6
  fish(g, 212, 140, 1.25, '#ffd60a', '#118ab2', alt ? -1 : 1);
  fish(g, 448, 196, 0.95, '#ff7b00', '#ffffff', -1);
  fish(g, 96, 300, 0.85, '#4cc9f0', '#023e8a', 1);
  fish(g, 540, 322, 0.8, '#ef476f', '#ffffff', -1);
  fishSchool(g, 909, 10, 420, 84, '#d8f3dc', '#40916c');

  // crab grows a show-off claw: difference #1
  crab(g, 140, 396, 1.05, '#e63946', alt ? 1.75 : 1);
  crab(g, 520, 428, 0.6, '#f4845f');

  // urchin recolours: difference #2
  urchin(g, 452, 404, 19, alt ? '#d90429' : '#5a189a');
  urchin(g, 262, 430, 13, '#3d348b');
  urchin(g, 52, 430, 12, '#7209b7');

  // big shell swaps stripe colour: difference #5
  shell(g, 238, 412, 21, '#fff1e6', alt ? '#12b5a5' : '#ff5d8f', 0.15);
  shell(g, 396, 434, 13, '#caf0f8', '#4361ee', -0.5);
  shell(g, 84, 436, 11, '#ffe5ec', '#c77dff', 0.8);

  // a starfish arrives on the sand: difference #8
  starfish(g, 176, 432, 14, '#ffb703', 0.9);
  if (alt) starfish(g, 392, 416, 17, '#ff9770', 0.2);

  // mooring tag renumbers: difference #9
  woodenSign(g, 516, 258, 72, 44, [alt ? 'K-9' : 'K-4'], '#ffd94d');

  anemone(g, 330, 436, 18, '#2e9e6b', '#ffd166');
  bubbleTrail(g, 372, 330, 6, 32, 3.6, Math.sin(t * 1.2) * 2);
  bubbleTrail(g, 160, 300, 4, 36, 3, Math.cos(t) * 2);
}

export const SHALLOW_SCENES = [
  {
    id: 'coral-garden',
    title: 'Coral Garden',
    subtitle: 'Warm shallows, busy reef',
    par: 150,
    paint: paintCoralGarden,
    diffs: [
      { x: 150, y: 150, r: 36, label: 'Clownfish turned violet' },
      { x: 86, y: 352, r: 32, label: 'Starfish left the rock' },
      { x: 470, y: 384, r: 38, label: 'A pearl appeared in the clam' },
      { x: 516, y: 228, r: 48, label: 'Seahorse drifted lower' },
      { x: 330, y: 306, r: 46, label: 'Staghorn coral turned teal' },
      { x: 212, y: 384, r: 44, label: 'Reef sign renumbered' },
      { x: 402, y: 108, r: 44, label: 'Turtle lost a shell plate' },
      { x: 262, y: 128, r: 30, label: 'A bubble ring appeared' },
      { x: 168, y: 400, r: 36, label: 'Anemone changed colours' },
      { x: 327, y: 44, r: 36, label: 'One silver fish is missing' },
    ],
  },
  {
    id: 'kelp-forest',
    title: 'Kelp Forest',
    subtitle: 'Green towers and a seal pup',
    par: 150,
    paint: paintKelpForest,
    diffs: [
      { x: 170, y: 372, r: 38, label: 'Crab grew a bigger claw' },
      { x: 452, y: 404, r: 32, label: 'Urchin turned red' },
      { x: 500, y: 112, r: 44, label: 'An extra jellyfish arrived' },
      { x: 324, y: 214, r: 48, label: 'The anchor rope vanished' },
      { x: 238, y: 412, r: 34, label: 'Shell stripes changed colour' },
      { x: 212, y: 140, r: 38, label: 'Yellow tang turned around' },
      { x: 84, y: 250, r: 52, label: 'Kelp frond lost its leaves' },
      { x: 392, y: 416, r: 30, label: 'A starfish arrived on the sand' },
      { x: 516, y: 258, r: 40, label: 'Mooring tag renumbered' },
    ],
  },
];
