// Shared drawing primitives for the reef painters: bold flat shapes with a
// soft dark outline so every creature stays readable when shrunk to a thumbnail.

export const INK = 'rgba(4, 34, 48, 0.55)';

export function blob(g, x, y, rx, ry, fill, rot = 0) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.beginPath();
  g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
  g.lineWidth = 2;
  g.strokeStyle = INK;
  g.stroke();
  g.restore();
}

export function fish(g, x, y, size, body, stripe, flip = 1, tail = null) {
  g.save();
  g.translate(x, y);
  g.scale(flip * size, size);
  // tail fin
  g.beginPath();
  g.moveTo(-14, 0); g.lineTo(-26, -11); g.lineTo(-26, 11); g.closePath();
  g.fillStyle = tail || stripe;
  g.fill(); g.lineWidth = 1.6; g.strokeStyle = INK; g.stroke();
  // body
  g.beginPath();
  g.ellipse(0, 0, 17, 10.5, 0, 0, Math.PI * 2);
  g.fillStyle = body; g.fill(); g.stroke();
  // two stripes clipped to the body
  g.save();
  g.clip();
  g.fillStyle = stripe;
  g.fillRect(3, -12, 5, 24);
  g.fillRect(-9, -12, 4, 24);
  g.restore();
  // dorsal fin + eye
  g.beginPath();
  g.moveTo(-4, -9); g.quadraticCurveTo(2, -17, 9, -9); g.closePath();
  g.fillStyle = tail || stripe; g.fill(); g.stroke();
  g.beginPath(); g.arc(10, -2, 2.4, 0, Math.PI * 2);
  g.fillStyle = '#06222f'; g.fill();
  g.beginPath(); g.arc(10.8, -2.8, 0.9, 0, Math.PI * 2);
  g.fillStyle = '#ffffff'; g.fill();
  g.restore();
}

export function starfish(g, x, y, r, fill, rot = 0) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.48;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.closePath();
  g.fillStyle = fill; g.fill();
  g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.75)';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    g.beginPath();
    g.arc(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.11, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

export function coralBranch(g, x, y, h, fill, lean = 0) {
  g.save();
  g.translate(x, y);
  g.strokeStyle = fill;
  g.lineCap = 'round';
  const limb = (x0, y0, len, ang, w, depth) => {
    const x1 = x0 + Math.sin(ang) * len;
    const y1 = y0 - Math.cos(ang) * len;
    g.lineWidth = w;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    g.beginPath(); g.arc(x1, y1, w * 0.62, 0, Math.PI * 2);
    g.fillStyle = fill; g.fill();
    if (depth <= 0) return;
    limb(x1, y1, len * 0.72, ang - 0.5, w * 0.72, depth - 1);
    limb(x1, y1, len * 0.66, ang + 0.55, w * 0.68, depth - 1);
  };
  limb(0, 0, h * 0.42, lean, Math.max(5, h * 0.09), 3);
  g.restore();
}

export function anemone(g, x, y, r, base, tip) {
  g.save();
  g.translate(x, y);
  blob(g, 0, 2, r * 0.85, r * 0.5, base);
  g.strokeStyle = tip;
  g.lineCap = 'round';
  for (let i = 0; i < 14; i++) {
    const a = Math.PI + (i / 13) * Math.PI;
    const sway = Math.sin(i * 2.3) * 3;
    g.lineWidth = 3.4;
    g.beginPath();
    g.moveTo(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.2);
    g.quadraticCurveTo(
      Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.75,
      Math.cos(a) * r + sway, Math.sin(a) * r - r * 0.35,
    );
    g.stroke();
    g.beginPath();
    g.arc(Math.cos(a) * r + sway, Math.sin(a) * r - r * 0.35, 2.6, 0, Math.PI * 2);
    g.fillStyle = tip; g.fill();
  }
  g.restore();
}

export function shell(g, x, y, r, fill, stripe, rot = 0) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.beginPath();
  g.moveTo(-r, r * 0.55);
  g.quadraticCurveTo(-r * 1.05, -r * 0.8, 0, -r * 0.95);
  g.quadraticCurveTo(r * 1.05, -r * 0.8, r, r * 0.55);
  g.quadraticCurveTo(0, r * 0.95, -r, r * 0.55);
  g.closePath();
  g.fillStyle = fill; g.fill();
  g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = stripe;
  g.lineWidth = 2.4;
  for (const t of [-0.62, -0.3, 0, 0.3, 0.62]) {
    g.beginPath();
    g.moveTo(t * r * 0.4, r * 0.72);
    g.quadraticCurveTo(t * r * 1.15, -r * 0.2, t * r * 0.95, -r * 0.72);
    g.stroke();
  }
  g.restore();
}

export function clam(g, x, y, r, fill, pearl) {
  g.save();
  g.translate(x, y);
  // lower shell
  g.beginPath();
  g.ellipse(0, r * 0.28, r, r * 0.52, 0, 0, Math.PI);
  g.closePath();
  g.fillStyle = fill; g.fill();
  g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
  // open upper shell
  g.save();
  g.rotate(-0.5);
  g.beginPath();
  g.ellipse(0, -r * 0.1, r * 0.96, r * 0.5, 0, Math.PI, Math.PI * 2);
  g.closePath();
  g.fillStyle = fill; g.fill(); g.stroke();
  g.restore();
  // soft mantle
  blob(g, 0, r * 0.05, r * 0.72, r * 0.3, '#7fe3d0');
  if (pearl) {
    const grad = g.createRadialGradient(-3, -r * 0.18, 1, 0, -r * 0.05, r * 0.34);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(1, '#ffc7dd');
    g.beginPath(); g.arc(0, -r * 0.05, r * 0.3, 0, Math.PI * 2);
    g.fillStyle = grad; g.fill();
    g.lineWidth = 1.6; g.strokeStyle = INK; g.stroke();
  }
  g.restore();
}

export function crab(g, x, y, s, fill, clawScale = 1) {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.strokeStyle = fill;
  g.lineCap = 'round';
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      g.lineWidth = 3.4;
      g.beginPath();
      g.moveTo(side * 12, 2 + i * 3);
      g.quadraticCurveTo(side * 24, -2 + i * 5, side * 30, 8 + i * 4);
      g.stroke();
    }
    // claw arm + pincer
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(side * 12, -4);
    g.quadraticCurveTo(side * 22, -14, side * 27, -18);
    g.stroke();
    g.save();
    g.translate(side * 29, -20);
    g.scale(clawScale, clawScale);
    blob(g, 0, 0, 8, 6.5, fill, side * 0.5);
    g.beginPath();
    g.moveTo(side * 3, -4); g.lineTo(side * 12, -10); g.lineTo(side * 6, 0);
    g.closePath();
    g.fillStyle = fill; g.fill();
    g.lineWidth = 1.6; g.strokeStyle = INK; g.stroke();
    g.restore();
  }
  blob(g, 0, 0, 17, 11, fill);
  for (const side of [-1, 1]) {
    g.beginPath(); g.arc(side * 6, -12, 3, 0, Math.PI * 2);
    g.fillStyle = '#ffffff'; g.fill();
    g.lineWidth = 1.4; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.arc(side * 6, -12, 1.5, 0, Math.PI * 2);
    g.fillStyle = '#06222f'; g.fill();
  }
  g.restore();
}

export function turtle(g, x, y, s, shellFill, spotFill, flip = 1, spots = 5) {
  g.save();
  g.translate(x, y);
  g.scale(flip * s, s);
  // flippers
  blob(g, -24, 12, 13, 6, '#3f9e6e', 0.6);
  blob(g, 26, 13, 14, 6, '#3f9e6e', -0.5);
  blob(g, -30, -8, 11, 5, '#35875d', -0.7);
  // head
  blob(g, 44, -4, 11, 9, '#4cb57e');
  g.beginPath(); g.arc(49, -7, 2.2, 0, Math.PI * 2);
  g.fillStyle = '#06222f'; g.fill();
  g.beginPath();
  g.arc(50, 1, 4, 0.2, 1.5);
  g.lineWidth = 1.8; g.strokeStyle = '#1d5c3d'; g.stroke();
  // shell dome
  g.beginPath();
  g.ellipse(0, 0, 38, 24, 0, Math.PI, Math.PI * 2);
  g.quadraticCurveTo(38, 12, 0, 13);
  g.quadraticCurveTo(-38, 12, -38, 0);
  g.closePath();
  g.fillStyle = shellFill; g.fill();
  g.lineWidth = 2.4; g.strokeStyle = INK; g.stroke();
  // shell plates
  const plateAt = [[0, -13], [-19, -8], [19, -8], [-10, 2], [11, 2]];
  for (let i = 0; i < Math.min(spots, plateAt.length); i++) {
    blob(g, plateAt[i][0], plateAt[i][1], 8.5, 6.5, spotFill);
  }
  g.restore();
}

export function seahorse(g, x, y, s, fill, flip = 1) {
  g.save();
  g.translate(x, y);
  g.scale(flip * s, s);
  g.strokeStyle = fill;
  g.lineCap = 'round';
  g.lineWidth = 9;
  g.beginPath();
  g.moveTo(2, -20);
  g.quadraticCurveTo(14, -8, 8, 6);
  g.quadraticCurveTo(3, 18, -6, 20);
  g.quadraticCurveTo(-15, 22, -13, 13);
  g.stroke();
  // snout + coronet
  g.lineWidth = 5;
  g.beginPath(); g.moveTo(6, -21); g.lineTo(18, -19); g.stroke();
  blob(g, 1, -22, 7, 6.5, fill);
  for (let i = 0; i < 3; i++) blob(g, -4 + i * 4, -30, 2.4, 4.5, fill);
  // belly ridges + back fin
  g.strokeStyle = 'rgba(255,255,255,0.55)';
  g.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    g.beginPath();
    g.moveTo(2 - i, -12 + i * 8);
    g.lineTo(11 - i * 1.5, -10 + i * 8);
    g.stroke();
  }
  blob(g, -9, -4, 8, 5, 'rgba(255,255,255,0.5)', -0.6);
  g.beginPath(); g.arc(4, -23, 1.9, 0, Math.PI * 2);
  g.fillStyle = '#06222f'; g.fill();
  g.restore();
}

export function jellyfish(g, x, y, r, fill, glow) {
  g.save();
  g.translate(x, y);
  if (glow) {
    const grad = g.createRadialGradient(0, 0, 2, 0, 0, r * 2.1);
    grad.addColorStop(0, glow);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(-r * 2.1, -r * 2.1, r * 4.2, r * 4.2);
  }
  g.strokeStyle = fill;
  g.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const ox = -r * 0.75 + (i / 5) * r * 1.5;
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(ox, r * 0.25);
    g.bezierCurveTo(ox - 5, r * 0.9, ox + 5, r * 1.4, ox - 2, r * 2.05);
    g.stroke();
  }
  g.beginPath();
  g.ellipse(0, 0, r, r * 0.82, 0, Math.PI, Math.PI * 2);
  g.quadraticCurveTo(r * 0.6, r * 0.42, 0, r * 0.3);
  g.quadraticCurveTo(-r * 0.6, r * 0.42, -r, 0);
  g.closePath();
  g.fillStyle = fill; g.fill();
  g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
  blob(g, -r * 0.35, -r * 0.42, r * 0.3, r * 0.16, 'rgba(255,255,255,0.65)', -0.4);
  g.restore();
}

export function urchin(g, x, y, r, fill) {
  g.save();
  g.translate(x, y);
  g.strokeStyle = fill;
  g.lineCap = 'round';
  g.lineWidth = 2.6;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    g.beginPath();
    g.moveTo(Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.4);
    g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    g.stroke();
  }
  blob(g, 0, 0, r * 0.52, r * 0.52, fill);
  g.beginPath(); g.arc(-r * 0.14, -r * 0.14, r * 0.1, 0, Math.PI * 2);
  g.fillStyle = 'rgba(255,255,255,0.8)'; g.fill();
  g.restore();
}

export function kelpFrond(g, x, y, h, fill, sway, leaves = true) {
  g.save();
  g.translate(x, y);
  g.strokeStyle = fill;
  g.lineCap = 'round';
  g.lineWidth = 6;
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(sway, -h * 0.35, -sway, -h * 0.7, sway * 0.6, -h);
  g.stroke();
  if (leaves) {
    for (let i = 1; i <= 5; i++) {
      const t = i / 6;
      const lx = Math.sin(t * 5.2) * sway * 0.8;
      const side = i % 2 === 0 ? 1 : -1;
      blob(g, lx + side * 10, -h * t, 14, 5.6, fill, side * 0.55);
    }
  }
  g.restore();
}

export function bubbleTrail(g, x, y, count, gap, r0, drift = 0) {
  for (let i = 0; i < count; i++) {
    const r = r0 + i * 0.9;
    const bx = x + Math.sin(i * 1.7) * 5 + drift * i;
    const by = y - i * gap;
    g.beginPath(); g.arc(bx, by, r, 0, Math.PI * 2);
    g.fillStyle = 'rgba(210, 245, 255, 0.28)'; g.fill();
    g.lineWidth = 1.6; g.strokeStyle = 'rgba(230, 250, 255, 0.85)'; g.stroke();
    g.beginPath(); g.arc(bx - r * 0.35, by - r * 0.35, r * 0.28, 0, Math.PI * 2);
    g.fillStyle = 'rgba(255,255,255,0.9)'; g.fill();
  }
}

export function woodenSign(g, x, y, w, h, lines, accent) {
  g.save();
  g.translate(x, y);
  // posts
  g.fillStyle = '#6d4a2f';
  g.fillRect(-w * 0.34, h * 0.2, 8, h * 0.95);
  g.fillRect(w * 0.34 - 8, h * 0.2, 8, h * 0.95);
  // board
  g.beginPath();
  g.roundRect(-w / 2, -h / 2, w, h, 8);
  g.fillStyle = '#a9743f'; g.fill();
  g.lineWidth = 3; g.strokeStyle = '#5d3d20'; g.stroke();
  g.strokeStyle = 'rgba(93, 61, 32, 0.5)';
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(-w / 2 + 5, 0); g.lineTo(w / 2 - 5, 0); g.stroke();
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  lines.forEach((line, i) => {
    const ly = lines.length === 1 ? 1 : (i === 0 ? -h * 0.22 : h * 0.24);
    g.font = `900 ${i === 0 && lines.length > 1 ? h * 0.34 : h * 0.44}px "Trebuchet MS", sans-serif`;
    g.fillStyle = i === 0 ? '#fff6df' : accent;
    g.fillText(line, 0, ly);
  });
  g.restore();
}

export function rock(g, x, y, w, h, fill, cap) {
  g.save();
  g.translate(x, y);
  g.beginPath();
  g.moveTo(-w / 2, h / 2);
  g.quadraticCurveTo(-w * 0.52, -h * 0.28, -w * 0.22, -h * 0.44);
  g.quadraticCurveTo(0, -h * 0.62, w * 0.3, -h * 0.4);
  g.quadraticCurveTo(w * 0.55, -h * 0.1, w / 2, h / 2);
  g.closePath();
  g.fillStyle = fill; g.fill();
  g.lineWidth = 2.4; g.strokeStyle = INK; g.stroke();
  if (cap) blob(g, -w * 0.08, -h * 0.4, w * 0.3, h * 0.16, cap, -0.08);
  g.fillStyle = 'rgba(255,255,255,0.16)';
  g.beginPath();
  g.ellipse(-w * 0.2, -h * 0.05, w * 0.16, h * 0.2, 0.4, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

export function godRays(g, w, h, tint, count = 5, seed = 7) {
  g.save();
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < count; i++) {
    const x = ((i * 137 + seed * 31) % 100) / 100 * w;
    const grad = g.createLinearGradient(x, 0, x + 90, h);
    grad.addColorStop(0, tint);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(x, 0); g.lineTo(x + 46, 0); g.lineTo(x + 150, h); g.lineTo(x + 40, h);
    g.closePath();
    g.fill();
  }
  g.restore();
}

export function plankton(g, w, h, seed, count, tint) {
  let a = seed >>> 0;
  const next = () => {
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
    return a / 4294967296;
  };
  g.fillStyle = tint;
  for (let i = 0; i < count; i++) {
    g.beginPath();
    g.arc(next() * w, next() * h, 1 + next() * 2.2, 0, Math.PI * 2);
    g.fill();
  }
}
