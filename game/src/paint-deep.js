// The two dramatic scenes: a floodlit deep-sea vent station and a dusk cove.
// Same contract as the shallow painters — `alt` flips only the listed diffs.
import {
  blob, fish, starfish, anemone, shell, crab, turtle, jellyfish, urchin,
  bubbleTrail, woodenSign, rock, plankton,
} from './art-kit.js';
import { scatter } from './rng.js';
import { PANEL_W, PANEL_H } from './paint-shallow.js';

function tubeWorms(g, x, y, count, seed, tipFill) {
  const s = scatter(seed);
  for (let i = 0; i < count; i++) {
    const ox = s.range(-34, 34);
    const h = s.range(26, 58);
    g.strokeStyle = '#e8e3d8';
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x + ox, y);
    g.quadraticCurveTo(x + ox + s.range(-6, 6), y - h * 0.6, x + ox, y - h);
    g.stroke();
    blob(g, x + ox, y - h - 3, 6, 5, tipFill);
  }
}

function ventChimney(g, x, y, h, smokeTint, t) {
  g.save();
  g.translate(x, y);
  g.beginPath();
  g.moveTo(-30, 0);
  g.quadraticCurveTo(-18, -h * 0.6, -11, -h);
  g.lineTo(13, -h);
  g.quadraticCurveTo(20, -h * 0.55, 32, 0);
  g.closePath();
  g.fillStyle = '#2b2d42';
  g.fill();
  g.lineWidth = 2.4;
  g.strokeStyle = 'rgba(0,0,0,0.6)';
  g.stroke();
  blob(g, -8, -h * 0.45, 9, 14, '#3d405b', 0.3);
  blob(g, 10, -h * 0.7, 7, 11, '#484b6b', -0.3);
  // mineral crust sparkle
  g.fillStyle = '#ffd166';
  for (const [cx, cy] of [[-14, -h * 0.3], [6, -h * 0.52], [-4, -h * 0.82], [16, -h * 0.24]]) {
    g.beginPath(); g.arc(cx, cy, 2.6, 0, Math.PI * 2); g.fill();
  }
  // smoke plume
  for (let i = 0; i < 7; i++) {
    const rise = (i * 26 + (t * 14) % 26);
    const r = 9 + i * 3.4;
    g.beginPath();
    g.arc(Math.sin(i * 1.9) * 9 - i * 2, -h - 8 - rise, r, 0, Math.PI * 2);
    g.fillStyle = smokeTint;
    g.fill();
  }
  g.restore();
}

function submersible(g, x, y, hull, number, jarFill) {
  g.save();
  g.translate(x, y);
  // floodlight cone first, under the hull
  const cone = g.createLinearGradient(46, 18, 190, 150);
  cone.addColorStop(0, 'rgba(255, 244, 190, 0.68)');
  cone.addColorStop(1, 'rgba(255, 244, 190, 0)');
  g.fillStyle = cone;
  g.beginPath();
  g.moveTo(44, 10); g.lineTo(196, 128); g.lineTo(150, 176); g.lineTo(38, 30);
  g.closePath();
  g.fill();
  // tail fin + propeller
  blob(g, -78, -16, 20, 10, '#e07a5f', -0.5);
  blob(g, -80, 16, 18, 9, '#e07a5f', 0.5);
  g.strokeStyle = '#c9ced6';
  g.lineWidth = 5;
  g.lineCap = 'round';
  g.beginPath(); g.moveTo(-88, -20); g.lineTo(-88, 20); g.stroke();
  // hull
  g.beginPath();
  g.ellipse(0, 0, 82, 40, 0, 0, Math.PI * 2);
  g.fillStyle = hull;
  g.fill();
  g.lineWidth = 3;
  g.strokeStyle = 'rgba(4, 20, 30, 0.65)';
  g.stroke();
  blob(g, -16, -24, 44, 13, 'rgba(255,255,255,0.35)', -0.08);
  // conning tower + periscope light
  blob(g, -6, -42, 26, 13, hull);
  g.strokeStyle = '#c9ced6';
  g.lineWidth = 5;
  g.beginPath(); g.moveTo(-6, -52); g.lineTo(-6, -64); g.lineTo(6, -64); g.stroke();
  g.beginPath(); g.arc(10, -64, 4.5, 0, Math.PI * 2);
  g.fillStyle = '#ffe66d'; g.fill();
  // portholes with a pilot silhouette in the middle one
  for (const px of [-38, 2, 42]) {
    g.beginPath(); g.arc(px, -4, 13, 0, Math.PI * 2);
    g.fillStyle = '#bde0fe'; g.fill();
    g.lineWidth = 4; g.strokeStyle = '#37424a'; g.stroke();
  }
  blob(g, 2, 0, 7, 8, '#5a3d2b');
  blob(g, 2, -8, 5.5, 5, '#f2c49b');
  // hull number
  g.font = '900 19px "Trebuchet MS", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#07304a';
  g.fillText(number, -2, 24);
  // robot arm holding a sample jar
  g.strokeStyle = '#c9ced6';
  g.lineWidth = 7;
  g.beginPath();
  g.moveTo(52, 30);
  g.quadraticCurveTo(84, 52, 96, 40);
  g.stroke();
  g.save();
  g.translate(102, 34);
  g.beginPath();
  g.roundRect(-9, -14, 18, 26, 4);
  g.fillStyle = 'rgba(200, 240, 255, 0.85)';
  g.fill();
  g.lineWidth = 2; g.strokeStyle = '#37424a'; g.stroke();
  g.fillStyle = jarFill;
  g.fillRect(-7, -2, 14, 12);
  g.fillStyle = '#e63946';
  g.fillRect(-9, -17, 18, 5);
  g.restore();
  // skids
  g.strokeStyle = '#37424a';
  g.lineWidth = 6;
  g.beginPath(); g.moveTo(-46, 44); g.lineTo(46, 44); g.stroke();
  g.beginPath(); g.moveTo(-30, 34); g.lineTo(-36, 44); g.stroke();
  g.beginPath(); g.moveTo(30, 34); g.lineTo(36, 44); g.stroke();
  g.restore();
}

function anglerfish(g, x, y, s, lureFill, flip = 1) {
  g.save();
  g.translate(x, y);
  g.scale(flip * s, s);
  // lure stalk + glowing bulb
  g.strokeStyle = '#8d99ae';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(6, -22);
  g.quadraticCurveTo(26, -44, 44, -34);
  g.stroke();
  const glow = g.createRadialGradient(46, -32, 1, 46, -32, 26);
  glow.addColorStop(0, lureFill);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = glow;
  g.fillRect(18, -60, 56, 56);
  g.beginPath(); g.arc(46, -32, 6, 0, Math.PI * 2);
  g.fillStyle = lureFill; g.fill();
  // body
  blob(g, 0, 0, 40, 27, '#4a4e69');
  blob(g, -4, 12, 30, 13, '#6d7294');
  blob(g, -38, 2, 16, 10, '#3d405b', 0.4);
  blob(g, -6, -24, 14, 7, '#3d405b', -0.4);
  // jaw + needle teeth
  g.beginPath();
  g.ellipse(24, 8, 20, 13, 0.15, 0, Math.PI * 2);
  g.fillStyle = '#1b1d2e'; g.fill();
  g.fillStyle = '#f1faee';
  for (let i = 0; i < 6; i++) {
    const tx = 10 + i * 6;
    g.beginPath();
    g.moveTo(tx, -2); g.lineTo(tx + 3, 8); g.lineTo(tx + 6, -2);
    g.closePath(); g.fill();
    g.beginPath();
    g.moveTo(tx, 18); g.lineTo(tx + 3, 9); g.lineTo(tx + 6, 18);
    g.closePath(); g.fill();
  }
  g.beginPath(); g.arc(14, -12, 3.4, 0, Math.PI * 2);
  g.fillStyle = '#ffe66d'; g.fill();
  g.restore();
}

// ------------------------------------------------------------------ Deep Vent
function paintDeepVent(g, alt, t) {
  const grad = g.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, '#0b1d3a');
  grad.addColorStop(0.6, '#071528');
  grad.addColorStop(1, '#040d1a');
  g.fillStyle = grad;
  g.fillRect(0, 0, PANEL_W, PANEL_H);
  plankton(g, PANEL_W, PANEL_H, 71, 130, 'rgba(160, 230, 255, 0.55)');
  plankton(g, PANEL_W, PANEL_H, 72, 40, 'rgba(255, 230, 150, 0.6)');

  // distant chimney silhouettes
  ventChimney(g, 66, 448, 190, 'rgba(90, 100, 130, 0.30)', t);
  ventChimney(g, 548, 448, 150, 'rgba(90, 100, 130, 0.26)', t + 2);

  // basalt floor
  g.beginPath();
  g.moveTo(0, PANEL_H);
  g.lineTo(0, 412);
  g.bezierCurveTo(160, 396, 320, 424, 450, 406);
  g.bezierCurveTo(520, 398, 565, 408, PANEL_W, 402);
  g.lineTo(PANEL_W, PANEL_H);
  g.closePath();
  g.fillStyle = '#1c2436';
  g.fill();
  rock(g, 120, 420, 170, 70, '#232c42', '#303a55');
  rock(g, 480, 424, 180, 64, '#202941', '#2d3852');

  // main smoking chimney; smoke turns pale in the alt panel (difference #6)
  ventChimney(g, 428, 436, 216, alt ? 'rgba(210, 225, 240, 0.5)' : 'rgba(38, 40, 58, 0.85)', t + 1);
  ventChimney(g, 196, 440, 120, 'rgba(38, 40, 58, 0.8)', t);

  // tube-worm gardens; one garden's tips recolour (difference #7)
  tubeWorms(g, 330, 434, 13, 17, alt ? '#4cc9f0' : '#ef476f');
  tubeWorms(g, 96, 438, 10, 19, '#ef476f');
  tubeWorms(g, 522, 436, 9, 23, '#ffd166');

  // submersible: hull number and sample jar both change (#1, #2)
  submersible(g, 218, 150, '#ffb703', alt ? 'DSV-8' : 'DSV-3', alt ? '#06d6a0' : '#ef476f');

  // anglerfish lure changes colour (difference #3)
  anglerfish(g, 468, 150, 1.05, alt ? '#ff70a6' : '#ffe66d', -1);
  anglerfish(g, 96, 300, 0.62, '#a0f2ff', 1);

  // ghostly jellies; one vanishes (difference #4)
  jellyfish(g, 352, 92, 17, 'rgba(178, 242, 255, 0.9)', 'rgba(120,220,255,0.35)');
  if (!alt) jellyfish(g, 540, 250, 14, 'rgba(255, 183, 213, 0.9)', 'rgba(255,150,200,0.3)');
  jellyfish(g, 60, 120, 13, 'rgba(200, 255, 220, 0.85)', 'rgba(140,255,200,0.3)');

  // vent crabs; the big one's claw grows (difference #5)
  crab(g, 262, 412, 1.0, '#f4f1de', alt ? 1.7 : 1);
  crab(g, 492, 430, 0.66, '#e0dcc8');
  crab(g, 140, 434, 0.55, '#f4f1de');

  // tripod fish and rattails
  fish(g, 330, 286, 0.9, '#8d99ae', '#edf2f4', 1, '#5c677d');
  fish(g, 130, 214, 0.75, '#6d7b9e', '#c9d6ff', -1, '#48557a');
  fish(g, 516, 336, 0.8, '#8d99ae', '#ffe66d', -1, '#5c677d');

  // a starfish appears by the worms (difference #8)
  starfish(g, 176, 430, 13, '#ff9770', 0.5);
  if (alt) starfish(g, 386, 428, 15, '#ffd166', 1.4);

  // research marker sign renumbers (difference #9)
  woodenSign(g, 84, 372, 82, 46, ['VENT', alt ? 'No. 12' : 'No. 11'], '#7fe3d0');

  // an extra bubble stream rises from the small chimney (difference #10)
  bubbleTrail(g, 452, 210, 6, 30, 3.6, Math.sin(t * 1.4) * 2);
  if (alt) bubbleTrail(g, 196, 306, 7, 28, 4.2, Math.cos(t * 1.2) * 2);

  urchin(g, 300, 438, 12, '#8d99ae');
  anemone(g, 556, 428, 17, '#5a4a7a', '#c77dff');
}

// --------------------------------------------------------------- Turtle Cove
function mangrove(g, x, y, h, flip) {
  g.save();
  g.translate(x, y);
  g.scale(flip, 1);
  g.strokeStyle = '#4a3220';
  g.lineCap = 'round';
  // arched roots
  for (const [rx, lift] of [[-46, 54], [-24, 76], [2, 88], [28, 70], [50, 46]]) {
    g.lineWidth = 8;
    g.beginPath();
    g.moveTo(0, -h * 0.42);
    g.quadraticCurveTo(rx * 0.7, -lift, rx, 6);
    g.stroke();
  }
  // trunk + canopy
  g.lineWidth = 13;
  g.beginPath();
  g.moveTo(0, -h * 0.4);
  g.quadraticCurveTo(6, -h * 0.72, -4, -h);
  g.stroke();
  blob(g, -34, -h - 8, 52, 30, '#1e6b4a');
  blob(g, 30, -h - 16, 58, 34, '#25855c');
  blob(g, 0, -h - 40, 52, 30, '#2f9e68');
  blob(g, -16, -h - 26, 30, 17, '#3cb879');
  g.restore();
}

function heron(g, x, y, s, withFish) {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  // legs in the shallows
  g.strokeStyle = '#e07a5f';
  g.lineWidth = 3.4;
  g.lineCap = 'round';
  g.beginPath(); g.moveTo(-4, 16); g.lineTo(-6, 52); g.stroke();
  g.beginPath(); g.moveTo(8, 16); g.lineTo(14, 50); g.stroke();
  // body + wing
  blob(g, 0, 0, 34, 19, '#e8eef2', -0.12);
  blob(g, -6, -2, 24, 12, '#9fb6c4', -0.25);
  blob(g, -34, -6, 14, 6, '#7e97a5', 0.5);
  // S-neck and head
  g.strokeStyle = '#e8eef2';
  g.lineWidth = 9;
  g.beginPath();
  g.moveTo(26, -8);
  g.bezierCurveTo(44, -20, 34, -44, 50, -52);
  g.stroke();
  blob(g, 54, -53, 11, 8, '#e8eef2');
  blob(g, 50, -60, 7, 4, '#37424a', -0.4);
  // dagger beak, holding a fish in the base panel (difference #3)
  g.beginPath();
  g.moveTo(62, -55); g.lineTo(96, -47); g.lineTo(62, -47);
  g.closePath();
  g.fillStyle = '#ffb703'; g.fill();
  g.lineWidth = 1.6; g.strokeStyle = 'rgba(4,34,48,0.5)'; g.stroke();
  if (withFish) fish(g, 88, -36, 0.62, '#4cc9f0', '#ffffff', 1);
  g.beginPath(); g.arc(56, -55, 2.2, 0, Math.PI * 2);
  g.fillStyle = '#06222f'; g.fill();
  g.restore();
}

function paintTurtleCove(g, alt, t) {
  // dusk sky into lagoon
  const sky = g.createLinearGradient(0, 0, 0, 250);
  sky.addColorStop(0, '#2b2a63');
  sky.addColorStop(0.55, '#8e4a7a');
  sky.addColorStop(1, '#ff9e64');
  g.fillStyle = sky;
  g.fillRect(0, 0, PANEL_W, 252);
  const sea = g.createLinearGradient(0, 252, 0, PANEL_H);
  sea.addColorStop(0, '#e07a5f');
  sea.addColorStop(0.25, '#2a7f9e');
  sea.addColorStop(1, '#0d4a63');
  g.fillStyle = sea;
  g.fillRect(0, 252, PANEL_W, PANEL_H - 252);

  // early stars; one extra star pops in (difference #6)
  plankton(g, PANEL_W, 150, 123, 46, 'rgba(255,255,255,0.85)');
  if (alt) {
    g.save();
    g.translate(150, 58);
    g.fillStyle = '#fff6c9';
    g.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? 13 : 4.5;
      const a = (i / 8) * Math.PI * 2;
      const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath(); g.fill();
    g.restore();
  }

  // setting sun with a reflection path; sun shrinks in alt (difference #1)
  const sunR = alt ? 30 : 42;
  const sunGlow = g.createRadialGradient(298, 238, 4, 298, 238, 120);
  sunGlow.addColorStop(0, 'rgba(255, 214, 120, 0.85)');
  sunGlow.addColorStop(1, 'rgba(255, 150, 90, 0)');
  g.fillStyle = sunGlow;
  g.fillRect(160, 110, 280, 260);
  g.beginPath(); g.arc(298, 240, sunR, 0, Math.PI * 2);
  g.fillStyle = '#ffd94d'; g.fill();
  g.lineWidth = 3; g.strokeStyle = '#ff9e64'; g.stroke();
  g.fillStyle = 'rgba(255, 217, 77, 0.55)';
  for (let i = 0; i < 7; i++) {
    blob(g, 298 + Math.sin(i * 2.1 + t) * 8, 262 + i * 17, 44 - i * 4, 4.5, 'rgba(255,217,77,0.5)');
  }

  // far headland + birds; one bird is missing in alt (difference #7)
  g.fillStyle = 'rgba(43, 42, 99, 0.75)';
  g.beginPath();
  g.moveTo(0, 252);
  g.quadraticCurveTo(90, 196, 190, 238);
  g.quadraticCurveTo(260, 262, 330, 252);
  g.lineTo(330, 252); g.lineTo(0, 252);
  g.closePath(); g.fill();
  g.strokeStyle = '#1d1b4b';
  g.lineWidth = 3;
  g.lineCap = 'round';
  const birds = [[120, 92], [176, 70], [428, 84], [486, 112], [384, 58]];
  birds.forEach(([bx, by], i) => {
    if (alt && i === 3) return;
    g.beginPath();
    g.moveTo(bx - 13, by);
    g.quadraticCurveTo(bx - 4, by - 8, bx, by);
    g.quadraticCurveTo(bx + 4, by - 8, bx + 13, by);
    g.stroke();
  });

  // mangroves framing the cove
  mangrove(g, 66, 330, 168, 1);
  mangrove(g, 540, 336, 182, -1);

  // sandy spit with the cove sign renumbering (difference #2)
  g.beginPath();
  g.ellipse(298, 452, 330, 58, 0, Math.PI, Math.PI * 2);
  g.closePath();
  g.fillStyle = '#e9c48f';
  g.fill();
  woodenSign(g, 118, 392, 88, 48, ['COVE', alt ? 'No. 6' : 'No. 4'], '#ffd94d');

  // heron loses its catch (difference #3)
  heron(g, 448, 330, 1.0, !alt);

  // turtle paddling home; shell plates change (difference #4)
  turtle(g, 258, 330, 1.05, '#2e8b62', '#ffb703', 1, alt ? 3 : 5);
  turtle(g, 128, 292, 0.55, '#35875d', '#ffd166', -1, 5);
  // ripples around the turtles
  g.strokeStyle = 'rgba(255,255,255,0.5)';
  g.lineWidth = 2.4;
  for (const [rx, ry, rw] of [[258, 344, 66], [258, 352, 88], [128, 302, 40]]) {
    g.beginPath();
    g.ellipse(rx, ry, rw, rw * 0.16, 0, 0, Math.PI * 2);
    g.stroke();
  }

  // fireflies over the water; the swarm grows in alt (difference #5)
  const flies = [[180, 210], [240, 186], [356, 200], [420, 224], [96, 238], [500, 196]];
  const drawFly = (fx, fy) => {
    const glow = g.createRadialGradient(fx, fy, 1, fx, fy, 15);
    glow.addColorStop(0, 'rgba(255, 246, 170, 0.95)');
    glow.addColorStop(1, 'rgba(255,246,170,0)');
    g.fillStyle = glow;
    g.fillRect(fx - 15, fy - 15, 30, 30);
    g.beginPath(); g.arc(fx, fy, 3, 0, Math.PI * 2);
    g.fillStyle = '#fff6c9'; g.fill();
  };
  flies.forEach(([fx, fy]) => drawFly(fx, fy));
  if (alt) { drawFly(300, 168); drawFly(452, 160); }

  // shore details: crab, shells, starfish, reeds; a shell recolours (#8)
  crab(g, 512, 420, 0.8, '#e63946');
  shell(g, 330, 428, 17, '#ffe5ec', alt ? '#4361ee' : '#ff5d8f', 0.2);
  shell(g, 196, 436, 12, '#caf0f8', '#48cae4', -0.6);
  starfish(g, 404, 432, 15, '#ff9770', 0.7);
  starfish(g, 64, 430, 12, '#c77dff', 1.8);
  g.strokeStyle = '#1e6b4a';
  g.lineCap = 'round';
  for (const rx of [176, 190, 420, 434]) {
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(rx, 436);
    g.quadraticCurveTo(rx + 4, 404, rx - 3, 384);
    g.stroke();
    blob(g, rx - 3, 380, 4, 10, '#8a6d3b');
  }

  // a jumping fish arcs near the sun path; gone in alt (difference #9)
  if (!alt) {
    fish(g, 372, 292, 0.95, '#ffd60a', '#118ab2', 1);
    g.strokeStyle = 'rgba(255,255,255,0.75)';
    g.lineWidth = 2.6;
    for (const dx of [-16, 0, 16]) {
      g.beginPath();
      g.moveTo(372 + dx, 312);
      g.quadraticCurveTo(372 + dx * 1.5, 296, 372 + dx * 1.9, 310);
      g.stroke();
    }
  }
  bubbleTrail(g, 226, 368, 4, 22, 3, Math.sin(t * 1.2) * 2);
}

export const DEEP_SCENES = [
  {
    id: 'deep-vent',
    title: 'Deep Vent Station',
    subtitle: 'Floodlights in the abyss',
    par: 170,
    paint: paintDeepVent,
    diffs: [
      { x: 216, y: 174, r: 40, label: 'Submersible renumbered' },
      { x: 320, y: 184, r: 32, label: 'Sample jar changed colour' },
      { x: 422, y: 118, r: 36, label: 'Anglerfish lure turned pink' },
      { x: 540, y: 262, r: 40, label: 'A jellyfish drifted away' },
      { x: 294, y: 388, r: 38, label: 'Vent crab grew a bigger claw' },
      { x: 428, y: 196, r: 48, label: 'Vent smoke turned pale' },
      { x: 330, y: 404, r: 42, label: 'Tube-worm tips turned blue' },
      { x: 386, y: 428, r: 30, label: 'A starfish appeared' },
      { x: 84, y: 372, r: 42, label: 'Vent marker renumbered' },
      { x: 196, y: 262, r: 44, label: 'A bubble stream started' },
    ],
  },
  {
    id: 'turtle-cove',
    title: 'Turtle Cove at Dusk',
    subtitle: 'Dusk over the lagoon',
    par: 160,
    paint: paintTurtleCove,
    diffs: [
      { x: 298, y: 240, r: 50, label: 'The sun shrank' },
      { x: 118, y: 392, r: 44, label: 'Cove sign renumbered' },
      { x: 536, y: 294, r: 38, label: 'Heron lost its fish' },
      { x: 258, y: 322, r: 44, label: 'Turtle shell plates changed' },
      { x: 376, y: 164, r: 52, label: 'More fireflies came out' },
      { x: 150, y: 58, r: 30, label: 'A bright star appeared' },
      { x: 486, y: 112, r: 34, label: 'One bird is missing' },
      { x: 330, y: 428, r: 32, label: 'Shell stripes turned blue' },
      { x: 372, y: 292, r: 38, label: 'The jumping fish vanished' },
    ],
  },
];
