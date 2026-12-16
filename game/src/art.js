// DUA PAGI painter's kit: small canvas helpers every dawn is built from.
// All scenes share one 560x470 picture space and are painted twice from the
// same code, so the two mornings differ only where an edit was planted.

export const PW = 560;
export const PH = 470;

// Deterministic scatter: the same seed lays the same stars, leaves and
// ripples on both copies, every visit.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}

export function fillRR(c, x, y, w, h, r, color) {
  rr(c, x, y, w, h, r);
  c.fillStyle = color;
  c.fill();
}

export function circle(c, x, y, r, color) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
}

export function ellipse(c, x, y, rx, ry, color, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
}

export function poly(c, pts, color) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  c.fillStyle = color;
  c.fill();
}

export function line(c, x0, y0, x1, y1, color, w = 2) {
  c.beginPath();
  c.moveTo(x0, y0);
  c.lineTo(x1, y1);
  c.strokeStyle = color;
  c.lineWidth = w;
  c.lineCap = 'round';
  c.stroke();
}

export function curve(c, pts, color, w = 2) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i + 1 < pts.length; i += 2) {
    c.quadraticCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
  }
  c.strokeStyle = color;
  c.lineWidth = w;
  c.lineCap = 'round';
  c.stroke();
}

// A soft radial glow (sun, lantern, lamp) centred on x,y.
export function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}

// Painted grain: hundreds of faint specks so flat colour reads as pigment.
export function grain(c, seed, n, color, alpha = 0.05) {
  const rand = rng(seed);
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = color;
  for (let i = 0; i < n; i++) {
    c.fillRect(rand() * PW, rand() * PH, 1.6, 1.6);
  }
  c.restore();
}

export function vignette(c) {
  const g = c.createRadialGradient(PW / 2, PH / 2, PH * 0.42, PW / 2, PH / 2, PH * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(12,8,28,0.34)');
  c.fillStyle = g;
  c.fillRect(0, 0, PW, PH);
}

export function bird(c, x, y, s, color) {
  curve(c, [[x - 9 * s, y], [x - 3 * s, y - 6 * s], [x, y]], color, 2.2 * s);
  curve(c, [[x, y], [x + 3 * s, y - 6 * s], [x + 9 * s, y]], color, 2.2 * s);
}

export function cloud(c, x, y, s, color) {
  ellipse(c, x, y, 34 * s, 13 * s, color);
  ellipse(c, x - 24 * s, y + 4 * s, 22 * s, 10 * s, color);
  ellipse(c, x + 26 * s, y + 4 * s, 24 * s, 11 * s, color);
  ellipse(c, x + 2 * s, y - 8 * s, 22 * s, 12 * s, color);
}

// A small standing figure: head, torso, skirt or trousers, one arm.
export function person(c, x, y, s, skin, top, bottom, hat = null) {
  line(c, x - 4 * s, y, x - 5 * s, y + 20 * s, bottom, 5 * s);
  line(c, x + 4 * s, y, x + 6 * s, y + 20 * s, bottom, 5 * s);
  poly(c, [[x - 8 * s, y - 26 * s], [x + 8 * s, y - 26 * s], [x + 6 * s, y + 2 * s], [x - 6 * s, y + 2 * s]], top);
  line(c, x - 7 * s, y - 22 * s, x - 14 * s, y - 6 * s, skin, 4 * s);
  line(c, x + 7 * s, y - 22 * s, x + 14 * s, y - 10 * s, skin, 4 * s);
  circle(c, x, y - 33 * s, 7 * s, skin);
  if (hat) {
    ellipse(c, x, y - 38 * s, 13 * s, 3.4 * s, hat);
    poly(c, [[x - 7 * s, y - 38 * s], [x, y - 47 * s], [x + 7 * s, y - 38 * s]], hat);
  } else {
    c.beginPath();
    c.arc(x, y - 34 * s, 7 * s, Math.PI, Math.PI * 2);
    c.fillStyle = '#241a16';
    c.fill();
  }
}

// A conical market umbrella on a pole.
export function umbrella(c, x, y, r, color, stripe) {
  line(c, x, y, x, y + r * 1.15, '#5a3d26', 3.5);
  for (let i = 0; i < 6; i++) {
    const a0 = Math.PI + (i * Math.PI) / 6;
    const a1 = Math.PI + ((i + 1) * Math.PI) / 6;
    poly(c, [[x, y - r * 0.42],
      [x + Math.cos(a0) * r, y + Math.sin(a0) * r * 0.34],
      [x + Math.cos(a1) * r, y + Math.sin(a1) * r * 0.34]],
      i % 2 ? stripe : color);
  }
  circle(c, x, y - r * 0.44, 3, '#5a3d26');
}

// A paper lantern hanging from (x, yTop) on a string.
export function lantern(c, x, yTop, r, color, lit = true) {
  line(c, x, yTop, x, yTop + r * 0.9, 'rgba(30,20,40,0.7)', 1.6);
  if (lit) glow(c, x, yTop + r * 1.7, r * 3.1, 'rgba(255,190,90,0.35)');
  ellipse(c, x, yTop + r * 1.7, r * 0.82, r, color);
  c.save();
  c.strokeStyle = 'rgba(90,30,20,0.45)';
  c.lineWidth = 1.2;
  for (const f of [-0.5, 0, 0.5]) {
    c.beginPath();
    c.ellipse(x, yTop + r * 1.7, Math.abs(f) * r + 2, r, 0, 0, Math.PI * 2);
    c.stroke();
  }
  c.restore();
  fillRR(c, x - r * 0.4, yTop + r * 0.62, r * 0.8, 4, 2, '#7a4a22');
  fillRR(c, x - r * 0.4, yTop + r * 2.72, r * 0.8, 4, 2, '#7a4a22');
  line(c, x, yTop + r * 2.8, x, yTop + r * 3.5, '#c0392b', 2);
}

// A palm with a leaning trunk and arcing fronds; nuts optional.
export function palm(c, x, y, s, lean, nuts, trunk = '#6e4a2c', leaf = '#2e7d4f') {
  const topX = x + lean * 46 * s;
  const topY = y - 118 * s;
  curve(c, [[x, y], [x + lean * 14 * s, y - 62 * s], [topX, topY]], trunk, 9 * s);
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    const ex = topX + Math.cos(a) * 58 * s * (i < 3.5 ? -1 : 1) * (0.7 + (i % 3) * 0.22);
    const ey = topY - Math.sin(a) * 30 * s + 26 * s;
    curve(c, [[topX, topY], [(topX + ex) / 2, topY - 30 * s], [ex, ey]], leaf, 4.4 * s);
  }
  for (let i = 0; i < nuts; i++) {
    circle(c, topX - 7 * s + i * 8 * s, topY + 7 * s + (i % 2) * 5 * s, 5 * s, '#8a6a35');
  }
}

// A pile of round fruit in a shallow basket.
export function fruitPile(c, x, y, r, colors, seed = 7) {
  const rand = rng(seed);
  for (let row = 0; row < 3; row++) {
    const n = 5 - row;
    for (let i = 0; i < n; i++) {
      const fx = x + (i - (n - 1) / 2) * r * 1.55 + (rand() - 0.5) * 3;
      const fy = y - row * r * 1.35;
      circle(c, fx, fy, r, colors[(i + row) % colors.length]);
      circle(c, fx - r * 0.32, fy - r * 0.34, r * 0.26, 'rgba(255,255,255,0.4)');
    }
  }
  poly(c, [[x - r * 4.4, y + r * 0.7], [x + r * 4.4, y + r * 0.7],
    [x + r * 3.4, y + r * 2.2], [x - r * 3.4, y + r * 2.2]], '#9a6a38');
  line(c, x - r * 4.4, y + r * 0.7, x + r * 4.4, y + r * 0.7, '#6e4a22', 3);
}
