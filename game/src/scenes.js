// The five dawns of DUA PAGI. Each scene paints itself twice from this one
// code path: `alt` holds the ids of the planted edits, so the second
// morning is identical everywhere except the eight quiet changes listed in
// its `diffs` (scene-space centre + click radius + what changed).

import {
  PW, PH, rng, grad, rr, fillRR, circle, ellipse, poly, line, curve,
  glow, grain, vignette, bird, cloud, person, umbrella, lantern, palm,
  fruitPile,
} from './art.js';

/* ------------------------------------------------ 1 · Pasar Terapung --- */
// A floating market at first light: three laden boats on a bronze river.
function paintPasar(c, alt) {
  const A = (id) => alt.has(id);
  c.fillStyle = grad(c, 0, 0, 0, 300, [[0, '#2c2a5e'], [0.45, '#8a4a72'], [0.8, '#e07a4e'], [1, '#f6b15c']]);
  c.fillRect(0, 0, PW, 300);
  // sun (or, in the edited morning, a pale moon)
  if (A('sun')) {
    glow(c, 452, 84, 90, 'rgba(220,228,255,0.30)');
    circle(c, 452, 84, 27, '#e8ecf7');
    circle(c, 441, 76, 22, '#8a4a72');
    circle(c, 462, 94, 5, '#c9d2e8');
  } else {
    glow(c, 452, 84, 120, 'rgba(255,190,100,0.55)');
    circle(c, 452, 84, 30, '#ffd98a');
    circle(c, 452, 84, 23, '#fff0c0');
  }
  cloud(c, 110, 66, 1, 'rgba(255,205,170,0.75)');
  cloud(c, 300, 44, 0.75, 'rgba(255,190,170,0.6)');
  cloud(c, 505, 150, 0.8, 'rgba(240,160,150,0.55)');
  bird(c, 150, 104, 1, '#33254d');
  bird(c, 196, 88, 0.8, '#33254d');
  bird(c, 240, 116, 0.65, '#33254d');
  if (!A('bird')) bird(c, 96, 132, 0.9, '#33254d');
  // far hills + stilt houses
  poly(c, [[0, 252], [90, 196], [190, 238], [290, 188], [400, 240], [480, 204], [560, 244], [560, 300], [0, 300]], '#4a3566');
  poly(c, [[0, 272], [120, 232], [260, 266], [390, 228], [560, 268], [560, 300], [0, 300]], '#382a52');
  const house = (x, y, s, lit) => {
    line(c, x - 16 * s, y + 26 * s, x - 16 * s, y + 48 * s, '#241a38', 4);
    line(c, x + 16 * s, y + 26 * s, x + 16 * s, y + 48 * s, '#241a38', 4);
    fillRR(c, x - 24 * s, y, 48 * s, 28 * s, 2, '#5a3d5e');
    poly(c, [[x - 30 * s, y + 2 * s], [x, y - 20 * s], [x + 30 * s, y + 2 * s]], '#33234a');
    fillRR(c, x - 7 * s, y + 8 * s, 14 * s, 14 * s, 1, lit ? '#ffca6a' : '#2a2044');
    if (lit) glow(c, x, y + 15 * s, 26 * s, 'rgba(255,190,90,0.4)');
  };
  house(66, 238, 0.9, true);
  house(150, 250, 0.75, !A('window'));
  house(508, 240, 0.85, true);
  // river
  c.fillStyle = grad(c, 0, 292, 0, PH, [[0, '#c96a4a'], [0.35, '#8a4a63'], [1, '#33254d']]);
  c.fillRect(0, 292, PW, PH - 292);
  const rand = rng(41);
  for (let i = 0; i < 90; i++) {
    const y = 300 + rand() * 162;
    const w = 8 + rand() * 34 * ((y - 290) / 180);
    c.globalAlpha = 0.12 + rand() * 0.3;
    fillRR(c, rand() * PW, y, w, 2.2, 1, rand() > 0.5 ? '#ffd98a' : '#f6b15c');
  }
  c.globalAlpha = 1;
  // sun path on the water
  for (let i = 0; i < 16; i++) {
    const y = 302 + i * 10;
    fillRR(c, 452 - 16 - i * 2.4 + (i % 3) * 7, y, 34 + i * 4.4, 3, 1.5, 'rgba(255,214,140,0.5)');
  }
  const boat = (x, y, s, hull, canopy, stripe) => {
    ellipse(c, x, y + 26 * s, 74 * s, 9 * s, 'rgba(20,12,36,0.35)');
    poly(c, [[x - 78 * s, y], [x + 78 * s, y], [x + 58 * s, y + 24 * s], [x - 52 * s, y + 24 * s]], hull);
    poly(c, [[x - 78 * s, y], [x - 92 * s, y - 16 * s], [x - 66 * s, y - 4 * s]], hull);
    poly(c, [[x + 78 * s, y], [x + 94 * s, y - 18 * s], [x + 66 * s, y - 4 * s]], hull);
    line(c, x - 78 * s, y, x + 78 * s, y, '#f2d8a0', 3 * s);
    // canopy on four posts
    for (const px of [-44, 44]) line(c, x + px * s, y - 2 * s, x + px * s, y - 44 * s, '#5a3d26', 3.4 * s);
    for (let i = 0; i < 5; i++) {
      const cx0 = x - 58 * s + i * 23.2 * s;
      poly(c, [[cx0, y - 42 * s], [cx0 + 23.2 * s, y - 42 * s], [x, y - 66 * s]], i % 2 ? stripe : canopy);
    }
  };
  // left boat: oranges under a red canopy
  boat(118, 356, 0.92, '#7a3b2e', A('canopy') ? '#2e7d8a' : '#c0392b', '#f2e3c8');
  fruitPile(c, 84, 338, 7, ['#f39c3c', '#e67e22', '#f6b15c'], 11);
  fruitPile(c, 140, 340, 6.4, ['#a8c256', '#7fae4c', '#c4d97a'], 12);
  person(c, 196, 322, 0.72, '#a9714b', '#2e6e8a', '#3d2c50', '#e8c87a');
  // centre boat, closest: bananas + umbrella seller
  boat(300, 416, 1.18, '#5e3a63', '#e08a3c', '#f7ead2');
  fruitPile(c, 252, 392, 8, A('fruit') ? ['#8e5aa8', '#6e4390', '#a87ac0'] : ['#f6d94c', '#eec93c', '#f9e27a'], 13);
  fruitPile(c, 330, 394, 7.4, ['#d94f4f', '#c0392b', '#e87a5a'], 14);
  person(c, 300, 378, 0.85, '#8a5a3b', '#c0392b', '#2c2a4e', null);
  umbrella(c, 356, 352, 40, A('umbrella') ? '#2e8a5a' : '#7a4a9e', '#f2e3c8');
  // right boat with a pennant (gone in the edited morning)
  boat(472, 348, 0.85, '#3d5a6e', '#d9a441', '#f2e3c8');
  fruitPile(c, 448, 330, 6.6, ['#e87a9e', '#d94f7a', '#f2a0b8'], 15);
  person(c, 502, 316, 0.7, '#a9714b', '#e8c87a', '#5e3a2e', '#c0392b');
  line(c, 540, 330, 540, 282, '#5a3d26', 3);
  if (!A('flag')) poly(c, [[540, 282], [566, 290], [540, 298]], '#e84a6e');
  // lantern string across the foreground
  curve(c, [[-10, 18], [280, 74], [570, 10]], 'rgba(24,16,40,0.8)', 2.4);
  lantern(c, 66, 34, 13, '#e84a4a');
  lantern(c, 168, 52, 14, '#f2a03c');
  if (!A('lantern')) lantern(c, 282, 60, 15, '#e84a7a');
  lantern(c, 398, 50, 14, '#f2c94c');
  lantern(c, 500, 30, 13, '#4aa8a0');
  // a fish leaps (only in the edited morning)
  if (A('fish')) {
    curve(c, [[168, 446], [186, 420], [206, 444]], 'rgba(255,230,190,0.8)', 2);
    ellipse(c, 187, 424, 13, 5.5, '#cfe3ee', -0.5);
    poly(c, [[176, 430], [164, 436], [168, 424]], '#9fc4d8');
    circle(c, 194, 421, 1.8, '#24344d');
    ellipse(c, 187, 448, 20, 4, 'rgba(255,230,190,0.5)');
  }
  grain(c, 101, 700, '#ffffff', 0.045);
  vignette(c);
}

/* --------------------------------------------------- 2 · Sawah Pagi ---- */
// Rice terraces at dawn: a hut, a scarecrow, a buffalo and one red kite.
function paintSawah(c, alt) {
  const A = (id) => alt.has(id);
  c.fillStyle = grad(c, 0, 0, 0, 250, [[0, '#7ec8e3'], [0.6, '#cdeac8'], [1, '#fdf0c0']]);
  c.fillRect(0, 0, PW, 250);
  glow(c, 84, 70, 110, 'rgba(255,230,150,0.65)');
  circle(c, 84, 70, 28, '#fff3b0');
  cloud(c, 300, 58, 0.9, 'rgba(255,255,255,0.9)');
  cloud(c, 470, 96, 0.7, 'rgba(255,255,255,0.8)');
  bird(c, 210, 92, 0.8, '#3d5a6e');
  bird(c, 250, 76, 0.65, '#3d5a6e');
  // volcano + hills
  poly(c, [[330, 210], [452, 84], [560, 210]], '#6e8a9e');
  poly(c, [[428, 108], [452, 84], [478, 110], [462, 104], [450, 114], [440, 104]], '#ffffff');
  poly(c, [[0, 216], [120, 158], [250, 206], [360, 168], [560, 216], [560, 260], [0, 260]], '#5a9e6e');
  // terraces: stepped bands of young rice and mirror water
  const bands = [
    ['#8fce6e', 238], ['#bfe3d8', 262], ['#7cc45e', 290], ['#a8dcc8', 320],
    ['#6ab04c', 352], ['#93d3b8', 388], ['#5da244', 426],
  ];
  bands.forEach(([color, y], i) => {
    c.beginPath();
    c.moveTo(0, y);
    for (let x = 0; x <= PW; x += 40) c.lineTo(x, y + Math.sin(x / 90 + i * 1.7) * 7);
    c.lineTo(PW, PH);
    c.lineTo(0, PH);
    c.closePath();
    c.fillStyle = color;
    c.fill();
    curve(c, [[0, y], [180, y - 8], [360, y + 6], [560, y - 4]], 'rgba(70,110,60,0.55)', 3);
  });
  // rice seedlings in rows on the green bands
  const rand = rng(77);
  c.strokeStyle = 'rgba(46,110,52,0.7)';
  c.lineWidth = 1.8;
  for (let i = 0; i < 260; i++) {
    const x = rand() * PW;
    const y = 300 + rand() * 164;
    line(c, x, y, x - 2.4, y - 7 - rand() * 5, 'rgba(46,110,52,0.65)', 1.8);
    line(c, x, y, x + 2.4, y - 6 - rand() * 5, 'rgba(46,110,52,0.65)', 1.8);
  }
  // water sparkle
  for (let i = 0; i < 40; i++) {
    fillRR(c, rand() * PW, 258 + rand() * 150, 10 + rand() * 22, 2, 1, 'rgba(255,255,255,0.5)');
  }
  // hut on stilts (its little flag changes colour)
  const hx = 108, hy = 252;
  for (const px of [-30, 30]) line(c, hx + px, hy + 34, hx + px, hy + 62, '#6e4a2c', 5);
  fillRR(c, hx - 42, hy, 84, 38, 3, '#b98a56');
  for (let i = 0; i < 5; i++) line(c, hx - 42, hy + 8 + i * 8, hx + 42, hy + 8 + i * 8, 'rgba(110,74,44,0.5)', 2);
  poly(c, [[hx - 52, hy + 4], [hx, hy - 34], [hx + 52, hy + 4]], '#8a6a35');
  poly(c, [[hx - 52, hy + 4], [hx, hy - 34], [hx + 10, hy + 4]], '#a07c40');
  fillRR(c, hx - 11, hy + 12, 22, 26, 2, '#5a3d26');
  fillRR(c, hx + 20, hy + 10, 16, 14, 2, '#ffe9a8');
  line(c, hx, hy - 34, hx, hy - 58, '#5a3d26', 3);
  poly(c, [[hx, hy - 58], [hx + 26, hy - 51], [hx, hy - 44]], A('hutflag') ? '#2e8a5a' : '#e84a4a');
  // palm, its coconuts counted by the editor
  palm(c, 508, 330, 1.05, -1, A('nuts') ? 2 : 5);
  palm(c, 40, 392, 0.8, 1, 4);
  // scarecrow: hat in one morning, bare straw head in the other
  const sx = 300, sy = 330;
  line(c, sx, sy - 58, sx, sy + 44, '#6e4a2c', 5);
  line(c, sx - 40, sy - 38, sx + 40, sy - 46, '#6e4a2c', 4.4);
  poly(c, [[sx - 17, sy - 50], [sx + 17, sy - 50], [sx + 13, sy - 2], [sx - 13, sy - 2]], '#d94f4f');
  poly(c, [[sx - 13, sy - 2], [sx + 13, sy - 2], [sx + 16, sy + 30], [sx - 16, sy + 30]], '#3d5a8a');
  for (const fx of [-40, 40]) {
    for (let i = 0; i < 5; i++) line(c, sx + fx, sy - 42, sx + fx + (i - 2) * 4, sy - 28, '#e8c87a', 2.2);
  }
  circle(c, sx, sy - 64, 13, '#e8c87a');
  circle(c, sx - 4.5, sy - 66, 1.8, '#3d2c1a');
  circle(c, sx + 4.5, sy - 66, 1.8, '#3d2c1a');
  curve(c, [[sx - 5, sy - 58], [sx, sy - 54], [sx + 5, sy - 58]], '#3d2c1a', 2);
  if (!A('hat')) {
    ellipse(c, sx, sy - 74, 24, 5.5, '#c9a24c');
    poly(c, [[sx - 12, sy - 74], [sx, sy - 92], [sx + 12, sy - 74]], '#d9b45c');
  } else {
    for (let i = 0; i < 7; i++) line(c, sx - 10 + i * 3.4, sy - 74, sx - 14 + i * 4.6, sy - 88, '#e8c87a', 2.4);
  }
  // buffalo in the mirror band
  const bx = 428, by = 398;
  ellipse(c, bx, by + 34, 58, 8, 'rgba(40,80,60,0.35)');
  ellipse(c, bx, by, 52, 27, '#5a5e6e');
  ellipse(c, bx - 8, by - 16, 34, 17, '#6a6e7e');
  poly(c, [[bx + 44, by - 12], [bx + 72, by - 2], [bx + 70, by + 16], [bx + 42, by + 14]], '#4c5060');
  curve(c, [[bx + 56, by - 12], [bx + 78, by - 30], [bx + 92, by - 24]], '#e8e0cc', 5);
  if (!A('horn')) curve(c, [[bx + 48, by - 14], [bx + 58, by - 36], [bx + 74, by - 38]], '#e8e0cc', 5);
  circle(c, bx + 60, by + 2, 3, '#1c1e28');
  ellipse(c, bx + 70, by + 12, 7, 5, '#3c3f4c');
  for (const lx of [-34, -14, 22, 40]) fillRR(c, bx + lx, by + 16, 10, 26, 4, '#4c5060');
  curve(c, [[bx - 52, by - 6], [bx - 64, by + 16], [bx - 58, by + 34]], '#4c5060', 4);
  // ducks on the water band; one stays home in the edited morning
  const duck = (x, y, s) => {
    ellipse(c, x, y, 15 * s, 8 * s, '#fdfdf8');
    circle(c, x + 13 * s, y - 8 * s, 6 * s, '#fdfdf8');
    poly(c, [[x + 18 * s, y - 9 * s], [x + 27 * s, y - 6 * s], [x + 18 * s, y - 4 * s]], '#f2a03c');
    circle(c, x + 14.5 * s, y - 9.5 * s, 1.5 * s, '#24344d');
    ellipse(c, x - 2 * s, y - 1 * s, 8 * s, 4.4 * s, '#e3e8dd');
    ellipse(c, x, y + 9 * s, 17 * s, 3 * s, 'rgba(255,255,255,0.45)');
  };
  duck(168, 336, 1);
  duck(212, 350, 0.8);
  if (!A('duck')) duck(128, 356, 0.9);
  // lotus flowers; one opens pink in the second morning
  const lotus = (x, y, color) => {
    ellipse(c, x - 13, y + 3, 13, 4.6, '#3e8a52');
    ellipse(c, x + 13, y + 3, 13, 4.6, '#357a48');
    for (const f of [-0.7, -0.35, 0, 0.35, 0.7]) {
      ellipse(c, x + f * 15, y - 6 + Math.abs(f) * 6, 5.4, 9, color, f * 0.7);
    }
    circle(c, x, y - 5, 3.4, '#f6d94c');
  };
  lotus(84, 424, '#fdf6ee');
  lotus(486, 446, A('lotus') ? '#f27aa8' : '#fdf6ee');
  // farmer with a hoe; shirt recoloured by the editor
  person(c, 216, 414, 1, '#8a5a3b', A('shirt') ? '#2e8a8a' : '#e08a3c', '#4a3a5e', '#e8c87a');
  line(c, 232, 392, 252, 436, '#6e4a2c', 4);
  poly(c, [[252, 436], [268, 430], [264, 444], [250, 444]], '#8a8e9e');
  // the kite: red diamond, or a blue swallow
  const kx = 402, ky = 118;
  curve(c, [[kx, ky + 26], [kx - 60, ky + 110], [sx + 40, sy - 46]], 'rgba(60,60,80,0.55)', 1.6);
  if (A('kite')) {
    poly(c, [[kx, ky - 20], [kx + 34, ky + 8], [kx + 8, ky + 2], [kx + 12, ky + 26], [kx, ky + 10], [kx - 12, ky + 26], [kx - 8, ky + 2], [kx - 34, ky + 8]], '#3c7ad9');
    circle(c, kx, ky - 6, 4, '#ffffff');
  } else {
    poly(c, [[kx, ky - 26], [kx + 24, ky], [kx, ky + 30], [kx - 24, ky]], '#e84a4a');
    poly(c, [[kx, ky - 26], [kx + 24, ky], [kx, ky]], '#f27a5a');
    line(c, kx, ky - 26, kx, ky + 30, '#a82e2e', 2);
    line(c, kx - 24, ky, kx + 24, ky, '#a82e2e', 2);
  }
  for (let i = 0; i < 4; i++) {
    const tx = kx - 8 - i * 13, ty = ky + 34 + i * 17;
    poly(c, [[tx, ty], [tx + 9, ty + 5], [tx, ty + 10], [tx - 9, ty + 5]], i % 2 ? '#f6d94c' : '#e84a7a');
  }
  grain(c, 202, 600, '#ffffff', 0.04);
  vignette(c);
}

/* ------------------------------------------------ 3 · Bengkel Wayang --- */
// A shadow-puppet workshop by lamplight: carved leather heroes hang in a
// row while the dalang's bench waits for the evening show.
function paintWayang(c, alt) {
  const A = (id) => alt.has(id);
  c.fillStyle = grad(c, 0, 0, 0, PH, [[0, '#3a2438'], [0.55, '#5e3244'], [1, '#2c1a2e']]);
  c.fillRect(0, 0, PW, PH);
  // woven wall panels
  for (let i = 0; i < 7; i++) {
    fillRR(c, 14 + i * 78, 16, 66, 300, 4, i % 2 ? 'rgba(255,210,160,0.05)' : 'rgba(0,0,0,0.10)');
  }
  const rand = rng(55);
  c.save();
  c.globalAlpha = 0.16;
  c.strokeStyle = '#e8c87a';
  for (let i = 0; i < 46; i++) {
    const x = rand() * PW, y = rand() * 300;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + 7, y + 7);
    c.lineTo(x, y + 14);
    c.lineTo(x - 7, y + 7);
    c.closePath();
    c.stroke();
  }
  c.restore();
  // window: moon, or a single bright star
  fillRR(c, 446, 34, 92, 128, 6, '#1c2447');
  c.save();
  rr(c, 446, 34, 92, 128, 6);
  c.clip();
  for (let i = 0; i < 26; i++) circle(c, 452 + rand() * 80, 40 + rand() * 116, 1.3, 'rgba(255,255,255,0.8)');
  if (A('window')) {
    glow(c, 492, 84, 46, 'rgba(255,240,190,0.5)');
    poly(c, [[492, 58], [498, 78], [518, 78], [502, 90], [508, 110], [492, 98], [476, 110], [482, 90], [466, 78], [486, 78]], '#ffe9a8');
  } else {
    glow(c, 496, 78, 52, 'rgba(230,236,255,0.4)');
    circle(c, 496, 78, 21, '#eef1fb');
    circle(c, 486, 70, 17, '#1c2447');
  }
  poly(c, [[446, 162], [486, 128], [520, 148], [538, 136], [538, 162]], '#141a33');
  c.restore();
  c.strokeStyle = '#8a5a34';
  c.lineWidth = 6;
  rr(c, 446, 34, 92, 128, 6);
  c.stroke();
  line(c, 492, 34, 492, 162, '#8a5a34', 4);
  line(c, 446, 98, 538, 98, '#8a5a34', 4);
  // hanging puppets on a bamboo rail
  line(c, 18, 64, 428, 64, '#a87c48', 6);
  const puppet = (x, y, s, body, trim, armUp) => {
    line(c, x, 64, x, y - 58 * s, 'rgba(240,220,190,0.55)', 1.6);
    // headdress flame
    poly(c, [[x - 9 * s, y - 52 * s], [x - 3 * s, y - 84 * s], [x + 5 * s, y - 62 * s],
      [x + 11 * s, y - 78 * s], [x + 12 * s, y - 50 * s]], trim);
    // profile head with a long nose
    circle(c, x, y - 44 * s, 10 * s, body);
    poly(c, [[x + 6 * s, y - 48 * s], [x + 22 * s, y - 40 * s], [x + 7 * s, y - 36 * s]], body);
    circle(c, x + 3 * s, y - 46 * s, 1.9 * s, '#2c1a2e');
    // torso and sarong
    poly(c, [[x - 9 * s, y - 36 * s], [x + 10 * s, y - 36 * s], [x + 8 * s, y - 4 * s], [x - 8 * s, y - 4 * s]], body);
    poly(c, [[x - 8 * s, y - 4 * s], [x + 8 * s, y - 4 * s], [x + 14 * s, y + 34 * s], [x - 12 * s, y + 34 * s]], trim);
    for (let i = 0; i < 3; i++) {
      line(c, x - 9 * s + i * 2 * s, y + 4 * s + i * 10 * s, x + 11 * s - i * 2 * s, y + 4 * s + i * 10 * s, 'rgba(44,26,46,0.5)', 2 * s);
    }
    // jointed arms on control rods
    const handY = armUp ? y - 52 * s : y + 8 * s;
    line(c, x + 8 * s, y - 30 * s, x + 26 * s, handY, body, 5 * s);
    line(c, x + 26 * s, handY, x + 30 * s, y + 44 * s, '#c9a24c', 2 * s);
    line(c, x - 8 * s, y - 30 * s, x - 22 * s, y - 6 * s, body, 5 * s);
    line(c, x - 22 * s, y - 6 * s, x - 18 * s, y + 44 * s, '#c9a24c', 2 * s);
    // carved dots
    for (let i = 0; i < 4; i++) circle(c, x - 4 * s + (i % 2) * 8 * s, y - 28 * s + i * 8 * s, 1.7 * s, 'rgba(255,240,210,0.75)');
  };
  puppet(64, 168, 1.05, '#8a4a2e', '#c0392b', false);
  puppet(150, 176, 1.15, A('puppet') ? '#2e6e8a' : '#a86a34', '#e8a03c', A('puppet'));
  puppet(244, 166, 1.0, '#6e3a5e', '#2e8a6e', false);
  puppet(332, 174, 1.12, '#94502e', '#7a4a9e', true);
  puppet(408, 164, 0.95, '#7a5a2e', '#d94f4f', false);
  // the great gong, larger in the edited morning
  const gr = A('gong') ? 52 : 40;
  line(c, 492, 196, 492, 216, '#8a5a34', 5);
  fillRR(c, 436, 192, 112, 10, 4, '#8a5a34');
  for (const px of [442, 542]) line(c, px, 196, px, 316, '#8a5a34', 6);
  glow(c, 492, 258, gr * 1.7, 'rgba(255,200,110,0.22)');
  circle(c, 492, 258, gr, '#c9962e');
  circle(c, 492, 258, gr * 0.82, '#e0aa3c');
  circle(c, 492, 258, gr * 0.55, '#c9962e');
  circle(c, 492, 258, gr * 0.24, '#8a5f1a');
  circle(c, 492 - gr * 0.3, 258 - gr * 0.34, gr * 0.16, 'rgba(255,240,200,0.55)');
  // workbench
  fillRR(c, 24, 356, 512, 20, 4, '#7a4e2c');
  fillRR(c, 24, 356, 512, 7, 3, '#96683c');
  for (const px of [44, 496]) fillRR(c, px, 376, 16, 72, 3, '#5e3a20');
  c.fillStyle = grad(c, 0, 448, 0, PH, [[0, '#241426'], [1, '#170d1c']]);
  c.fillRect(0, 448, PW, PH - 448);
  // a puppet lying flat, half-painted
  c.save();
  c.translate(150, 344);
  c.rotate(-0.06);
  ellipse(c, 0, 0, 74, 13, '#a86a34');
  circle(c, -84, -4, 12, '#a86a34');
  poly(c, [[-94, -12], [-104, -30], [-84, -18]], '#c0392b');
  poly(c, [[-74, -8], [-56, -2], [-74, 4]], '#a86a34');
  for (let i = 0; i < 6; i++) circle(c, -40 + i * 18, -3 + (i % 2) * 6, 2.6, '#f2d8a0');
  c.restore();
  // oil lamp: flame leans gold, or burns blue
  const lx = 330, ly = 356;
  glow(c, lx, ly - 34, 96, A('flame') ? 'rgba(120,190,255,0.35)' : 'rgba(255,180,80,0.42)');
  poly(c, [[lx - 26, ly], [lx + 26, ly], [lx + 14, ly - 14], [lx - 14, ly - 14]], '#8a5f1a');
  ellipse(c, lx, ly - 14, 15, 4.6, '#c9962e');
  line(c, lx, ly - 14, lx, ly - 24, '#3d2c1a', 3);
  ellipse(c, lx, ly - 36, 7.5, 15, A('flame') ? '#7ac4f2' : '#ffb84c');
  ellipse(c, lx, ly - 31, 3.8, 8.4, A('flame') ? '#d8f2ff' : '#fff0c0');
  // paint pots; one changes colour
  const pot = (x, color) => {
    poly(c, [[x - 15, 356], [x + 15, 356], [x + 11, 330], [x - 11, 330]], '#6e4a3a');
    ellipse(c, x, 330, 12, 4.4, color);
    ellipse(c, x - 4, 329, 4, 1.8, 'rgba(255,255,255,0.5)');
  };
  pot(404, '#c0392b');
  pot(442, A('paint') ? '#2e8a5a' : '#e8a03c');
  pot(480, '#2e6e8a');
  line(c, 448, 328, 466, 306, '#c9a24c', 3.4);
  poly(c, [[466, 306], [472, 300], [470, 310]], '#e8a03c');
  // carving tools in a roll; the awl goes missing
  fillRR(c, 36, 322, 96, 34, 5, '#5e3a5e');
  const tool = (x, tip) => {
    line(c, x, 330, x + 4, 306, '#c9a24c', 3.6);
    poly(c, [[x + 4, 306], [x + 9, 296], [x + 1, 300]], tip);
  };
  tool(52, '#d8dce8');
  if (!A('tool')) tool(78, '#d8dce8');
  tool(104, '#d8dce8');
  // stacked puppet cases + a sleeping cat whose tail curls the other way
  fillRR(c, 150, 404, 150, 26, 4, '#6e4a2c');
  fillRR(c, 162, 378, 126, 26, 4, '#7a5636');
  line(c, 150, 417, 300, 417, 'rgba(0,0,0,0.3)', 3);
  const cx = 428, cy = 428;
  ellipse(c, cx, cy, 40, 17, '#e08a4c');
  circle(c, cx - 36, cy - 8, 15, '#e08a4c');
  poly(c, [[cx - 48, cy - 18], [cx - 44, cy - 32], [cx - 36, cy - 20]], '#e08a4c');
  poly(c, [[cx - 30, cy - 20], [cx - 24, cy - 32], [cx - 18, cy - 18]], '#e08a4c');
  curve(c, [[cx - 44, cy - 6], [cx - 38, cy - 3], [cx - 32, cy - 6]], '#7a4a22', 2.2);
  for (let i = 0; i < 4; i++) curve(c, [[cx - 12 + i * 14, cy - 15], [cx - 8 + i * 14, cy - 6], [cx - 12 + i * 14, cy + 3]], 'rgba(150,80,40,0.7)', 3.4);
  if (A('cat')) curve(c, [[cx + 38, cy + 4], [cx + 62, cy - 14], [cx + 50, cy - 34]], '#e08a4c', 8);
  else curve(c, [[cx + 38, cy + 6], [cx + 64, cy + 12], [cx + 72, cy - 4]], '#e08a4c', 8);
  // incense smoke curling up (gone in the edited morning)
  if (!A('incense')) {
    curve(c, [[250, 352], [240, 318], [258, 288], [246, 254]], 'rgba(240,230,255,0.4)', 3);
    curve(c, [[262, 352], [272, 322], [256, 292], [268, 262]], 'rgba(240,230,255,0.28)', 2.4);
  }
  fillRR(c, 238, 350, 36, 8, 3, '#8a5f1a');
  grain(c, 303, 650, '#ffd9a0', 0.04);
  vignette(c);
}

/* -------------------------------------------------- 4 · Stasiun Uap ---- */
// A steam station at dawn: the little locomotive breathes over the
// platform while the clock decides whether the train is late.
function paintStasiun(c, alt) {
  const A = (id) => alt.has(id);
  c.fillStyle = grad(c, 0, 0, 0, 300, [[0, '#4a5a9e'], [0.55, '#c97a7a'], [1, '#f6c47a']]);
  c.fillRect(0, 0, PW, 300);
  glow(c, 96, 238, 130, 'rgba(255,190,110,0.5)');
  circle(c, 96, 238, 26, '#ffd98a');
  cloud(c, 250, 70, 1, 'rgba(255,220,205,0.8)');
  cloud(c, 470, 52, 0.8, 'rgba(255,210,200,0.7)');
  bird(c, 360, 110, 0.8, '#33254d');
  bird(c, 398, 92, 0.65, '#33254d');
  poly(c, [[0, 268], [130, 196], [270, 252], [400, 200], [560, 258], [560, 310], [0, 310]], '#5e4a72');
  // station building with the clock
  fillRR(c, 356, 168, 188, 128, 4, '#e8d9b8');
  poly(c, [[344, 172], [450, 118], [556, 172]], '#8a4a3a');
  poly(c, [[344, 172], [450, 118], [470, 172]], '#a05a44');
  for (let i = 0; i < 3; i++) {
    fillRR(c, 376 + i * 56, 226, 34, 52, 14, '#4a3a5e');
    fillRR(c, 380 + i * 56, 230, 26, 44, 11, '#ffca6a');
    line(c, 393 + i * 56, 230, 393 + i * 56, 274, '#4a3a5e', 3);
  }
  fillRR(c, 424, 158, 52, 20, 3, '#5e3a2e');
  c.fillStyle = '#f7ead2';
  c.font = 'bold 13px Georgia, serif';
  c.textAlign = 'center';
  c.fillText('PAGI', 450, 172);
  // clock tower: ten past six, or five to seven
  fillRR(c, 428, 62, 44, 62, 3, '#e8d9b8');
  poly(c, [[420, 66], [450, 34], [480, 66]], '#8a4a3a');
  circle(c, 450, 94, 19, '#fdf6e3');
  c.strokeStyle = '#5e3a2e';
  c.lineWidth = 3.4;
  c.beginPath();
  c.arc(450, 94, 19, 0, Math.PI * 2);
  c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(c, 450 + Math.sin(a) * 15, 94 - Math.cos(a) * 15, 450 + Math.sin(a) * 17.4, 94 - Math.cos(a) * 17.4, '#5e3a2e', 1.8);
  }
  const hourA = A('clock') ? (6.92 / 12) * Math.PI * 2 : (6.17 / 12) * Math.PI * 2;
  const minA = A('clock') ? (55 / 60) * Math.PI * 2 : (10 / 60) * Math.PI * 2;
  line(c, 450, 94, 450 + Math.sin(hourA) * 10, 94 - Math.cos(hourA) * 10, '#33254d', 3.4);
  line(c, 450, 94, 450 + Math.sin(minA) * 15, 94 - Math.cos(minA) * 15, '#33254d', 2.4);
  circle(c, 450, 94, 2.6, '#c0392b');
  // signal gantry: green for go, red in the edited morning
  line(c, 44, 300, 44, 150, '#3d4457', 7);
  line(c, 44, 162, 128, 162, '#3d4457', 6);
  line(c, 44, 196, 96, 162, '#3d4457', 4);
  fillRR(c, 104, 150, 26, 52, 5, '#242a3a');
  circle(c, 117, 164, 8, A('signal') ? '#e84a4a' : '#5a2e2e');
  circle(c, 117, 188, 8, A('signal') ? '#2e4a3a' : '#3ce08a');
  glow(c, 117, A('signal') ? 164 : 188, 30, A('signal') ? 'rgba(232,74,74,0.5)' : 'rgba(60,224,138,0.5)');
  // platform + track
  c.fillStyle = grad(c, 0, 296, 0, PH, [[0, '#9a8a76'], [1, '#6e5f4e']]);
  c.fillRect(0, 296, PW, PH - 296);
  for (let i = 0; i < 12; i++) fillRR(c, 8 + i * 48, 316, 30, 5, 2, 'rgba(255,246,220,0.5)');
  fillRR(c, 0, 392, PW, 8, 0, '#4c4238');
  for (let i = 0; i < 16; i++) fillRR(c, 4 + i * 36, 396, 24, 10, 2, '#5e4a34');
  line(c, 0, 392, PW, 392, '#c8ccd8', 3.4);
  line(c, 0, 408, PW, 408, '#a8acbc', 3);
  // locomotive
  const ly = 392;
  ellipse(c, 190, ly + 22, 190, 10, 'rgba(30,22,40,0.35)');
  fillRR(c, 56, ly - 86, 196, 58, 16, '#2e5e4e');
  fillRR(c, 56, ly - 86, 196, 16, 8, '#3a7562');
  circle(c, 74, ly - 57, 25, '#24473c');
  circle(c, 74, ly - 57, 15, '#17332b');
  fillRR(c, 252, ly - 118, 74, 90, 5, '#2e5e4e');
  fillRR(c, 246, ly - 128, 86, 14, 5, '#8a4a3a');
  fillRR(c, 264, ly - 108, 34, 36, 4, '#bfe0ea');
  person(c, 281, ly - 84, 0.62, '#8a5a3b', '#3d4457', '#3d4457', A('driver') ? '#e84a4a' : '#2c2a4e');
  fillRR(c, 84, ly - 128, 22, 46, 4, '#242a3a');
  poly(c, [[78, ly - 128], [112, ly - 128], [104, ly - 112], [86, ly - 112]], '#333c52');
  circle(c, 150, ly - 96, 15, '#c9962e');
  circle(c, 196, ly - 92, 11, '#c9962e');
  line(c, 128, ly - 84, 128, ly - 58, '#c9962e', 4);
  // steam: round puffs, or one heart among them
  const puff = (x, y, r, a) => {
    c.save();
    c.globalAlpha = a;
    circle(c, x, y, r, '#fdf6ee');
    circle(c, x - r * 0.6, y + r * 0.24, r * 0.7, '#fdf6ee');
    circle(c, x + r * 0.6, y + r * 0.2, r * 0.76, '#fdf6ee');
    c.restore();
  };
  puff(96, ly - 156, 21, 0.95);
  puff(70, ly - 188, 27, 0.85);
  if (A('steam')) {
    c.save();
    c.translate(38, ly - 224);
    c.scale(1.5, 1.5);
    c.beginPath();
    c.moveTo(0, 12);
    c.bezierCurveTo(-20, -4, -12, -22, 0, -10);
    c.bezierCurveTo(12, -22, 20, -4, 0, 12);
    c.fillStyle = 'rgba(253,246,238,0.92)';
    c.fill();
    c.restore();
  } else puff(38, ly - 224, 33, 0.72);
  // wheels + rods
  const wheel = (x, r) => {
    circle(c, x, ly - r + 8, r, '#8a2e2e');
    circle(c, x, ly - r + 8, r * 0.72, '#6e2424');
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      line(c, x, ly - r + 8, x + Math.cos(a) * r * 0.7, ly - r + 8 + Math.sin(a) * r * 0.7, '#d8dce8', 3);
    }
    circle(c, x, ly - r + 8, r * 0.2, '#c9962e');
  };
  wheel(96, 21);
  wheel(168, 30);
  wheel(232, 30);
  wheel(296, 20);
  line(c, 168, ly - 22, 232, ly - 22, '#d8dce8', 5);
  fillRR(c, 44, ly - 34, 292, 12, 4, '#1f3a32');
  poly(c, [[44, ly - 22], [16, ly + 6], [44, ly + 6]], '#8a2e2e');
  // carriage behind, a passenger at the window
  fillRR(c, 344, ly - 104, 196, 76, 6, '#7a4a6e');
  fillRR(c, 338, ly - 116, 208, 14, 6, '#4a3552');
  for (let i = 0; i < 4; i++) {
    fillRR(c, 358 + i * 48, ly - 92, 34, 38, 4, '#f6d9a8');
    line(c, 375 + i * 48, ly - 92, 375 + i * 48, ly - 54, '#7a4a6e', 3);
  }
  if (!A('passenger')) {
    circle(c, 423, ly - 72, 10, '#a9714b');
    poly(c, [[411, ly - 80], [423, ly - 94], [435, ly - 80]], '#e8c87a');
    ellipse(c, 423, ly - 79, 15, 3.6, '#e8c87a');
  }
  wheel(384, 19);
  wheel(500, 19);
  fillRR(c, 344, ly - 34, 196, 12, 4, '#4a3552');
  // platform lamp, lit or dark
  line(c, 150, 330, 150, 238, '#3d4457', 5);
  curve(c, [[150, 240], [150, 224], [170, 222]], '#3d4457', 4.4);
  if (!A('lamp')) glow(c, 174, 232, 52, 'rgba(255,200,110,0.55)');
  poly(c, [[162, 222], [186, 222], [180, 244], [168, 244]], A('lamp') ? '#5a6274' : '#ffca6a');
  // vendor cart with umbrella + luggage stack
  umbrella(c, 84, 274, 44, A('cart') ? '#2e8a8a' : '#e84a7a', '#fdf6e3');
  fillRR(c, 48, 330, 74, 34, 4, '#a86a34');
  fruitPile(c, 70, 324, 6, ['#f39c3c', '#e67e22'], 21);
  fruitPile(c, 102, 324, 6, ['#a8c256', '#7fae4c'], 22);
  circle(c, 60, 372, 11, '#3d2c1a');
  circle(c, 112, 372, 11, '#3d2c1a');
  person(c, 140, 340, 0.8, '#8a5a3b', '#2e6e8a', '#5e3a2e', null);
  const caseStack = (x, y) => {
    fillRR(c, x, y, 52, 30, 5, '#8a5a34');
    line(c, x + 12, y, x + 12, y + 30, '#5e3a20', 4);
    line(c, x + 40, y, x + 40, y + 30, '#5e3a20', 4);
    fillRR(c, x + 6, y - 26, 42, 26, 5, A('luggage') ? '#2e8a5a' : '#b84a4a');
    line(c, x + 20, y - 26, x + 20, y, '#7a2e2e', 4);
    if (!A('luggage')) {
      fillRR(c, x + 12, y - 46, 30, 20, 4, '#3d5a8a');
      line(c, x + 24, y - 46, x + 24, y - 26, '#2c4266', 3.4);
    }
  };
  caseStack(468, 414);
  grain(c, 404, 600, '#ffffff', 0.04);
  vignette(c);
}

/* --------------------------------------------------- 5 · Kebun Teh ----- */
// Tea gardens above the mist: pickers move along the green contour lines
// while a little cable car crosses to the pavilion.
function paintTeh(c, alt) {
  const A = (id) => alt.has(id);
  c.fillStyle = grad(c, 0, 0, 0, 260, [[0, '#8fd0e8'], [0.6, '#d8efc8'], [1, '#fdf3c8']]);
  c.fillRect(0, 0, PW, 260);
  glow(c, 492, 66, 104, 'rgba(255,232,160,0.6)');
  circle(c, 492, 66, 26, '#fff3b0');
  cloud(c, 130, 62, 0.95, 'rgba(255,255,255,0.92)');
  cloud(c, 330, 42, 0.7, 'rgba(255,255,255,0.8)');
  bird(c, 216, 104, 0.8, '#3d5a6e');
  if (!A('bird')) bird(c, 258, 86, 0.62, '#3d5a6e');
  // layered ridges with mist between them
  poly(c, [[0, 226], [110, 158], [240, 206], [370, 150], [560, 214], [560, 280], [0, 280]], '#7ab08a');
  c.save();
  c.globalAlpha = 0.5;
  ellipse(c, 180, 222, 190, 17, '#ffffff');
  ellipse(c, 430, 204, 170, 14, '#ffffff');
  c.restore();
  poly(c, [[0, 262], [150, 206], [320, 248], [460, 208], [560, 246], [560, 320], [0, 320]], '#4f9e63');
  // tea contour rows sweeping down the foreground hill
  c.fillStyle = grad(c, 0, 268, 0, PH, [[0, '#3f9455'], [1, '#256b3c']]);
  c.beginPath();
  c.moveTo(0, 292);
  c.quadraticCurveTo(280, 238, PW, 300);
  c.lineTo(PW, PH);
  c.lineTo(0, PH);
  c.closePath();
  c.fill();
  for (let row = 0; row < 7; row++) {
    const y = 306 + row * 24;
    const rand = rng(900 + row);
    for (let x = -10; x < PW + 10; x += 17) {
      const yy = y + Math.sin(x / 130 + row) * 9 - (x / PW) * 6;
      const r = 10 + row * 1.7;
      ellipse(c, x + rand() * 6, yy, r, r * 0.58, row % 2 ? '#2e7d46' : '#359152');
      ellipse(c, x - r * 0.3, yy - r * 0.24, r * 0.5, r * 0.28, 'rgba(190,240,170,0.5)');
    }
  }
  // pine trees; one is felled in the edited morning
  const pine = (x, y, s) => {
    line(c, x, y, x, y - 34 * s, '#5e4230', 6 * s);
    for (let i = 0; i < 4; i++) {
      const w = (44 - i * 9) * s;
      const ty = y - 26 * s - i * 24 * s;
      poly(c, [[x - w, ty], [x, ty - 34 * s], [x + w, ty]], i % 2 ? '#1f5e3a' : '#276e44');
    }
  };
  pine(52, 300, 1);
  if (!A('pine')) pine(118, 282, 0.8);
  pine(526, 316, 1.1);
  // pavilion on the ridge, flag recoloured
  const px = 404, py = 238;
  for (const ox of [-34, 34]) line(c, px + ox, py, px + ox, py - 44, '#6e4a2c', 5);
  fillRR(c, px - 42, py - 8, 84, 10, 3, '#8a5a34');
  poly(c, [[px - 54, py - 42], [px, py - 76], [px + 54, py - 42]], '#b84a3a');
  poly(c, [[px - 54, py - 42], [px, py - 76], [px - 6, py - 42]], '#cf6248');
  line(c, px, py - 76, px, py - 98, '#5e3a20', 3);
  poly(c, [[px, py - 98], [px + 24, py - 91], [px, py - 84]], A('flag') ? '#2e6ed9' : '#f2c94c');
  person(c, px - 14, py - 30, 0.66, '#a9714b', '#e8e3d8', '#5e3a5e', null);
  person(c, px + 16, py - 30, 0.66, '#8a5a3b', '#c0392b', '#3d4457', '#e8c87a');
  // cable car crossing the valley; it hangs further along in one morning
  line(c, -6, 118, 566, 168, 'rgba(50,60,80,0.65)', 2.4);
  line(c, -6, 126, 566, 176, 'rgba(50,60,80,0.35)', 1.6);
  const carX = A('cable') ? 238 : 168;
  const carY = 118 + ((carX + 6) / 572) * 50;
  line(c, carX, carY, carX, carY + 22, '#3d4457', 4);
  circle(c, carX, carY, 6, '#3d4457');
  fillRR(c, carX - 27, carY + 22, 54, 42, 8, '#d94f4f');
  fillRR(c, carX - 27, carY + 22, 54, 13, 6, '#b83a3a');
  fillRR(c, carX - 20, carY + 38, 17, 18, 3, '#cfeaf2');
  fillRR(c, carX + 3, carY + 38, 17, 18, 3, '#cfeaf2');
  circle(c, carX - 11, carY + 48, 5.4, '#8a5a3b');
  circle(c, carX + 12, carY + 48, 5.4, '#a9714b');
  // pickers among the rows, baskets on their backs
  const picker = (x, y, s, top, hat, basketFull) => {
    person(c, x, y, s, '#8a5a3b', top, '#4a3a5e', hat);
    poly(c, [[x + 10 * s, y - 30 * s], [x + 30 * s, y - 30 * s], [x + 26 * s, y + 2 * s], [x + 13 * s, y + 2 * s]], '#b98a56');
    for (let i = 0; i < 3; i++) line(c, x + 12 * s, y - 20 * s + i * 9 * s, x + 28 * s, y - 20 * s + i * 9 * s, 'rgba(110,74,44,0.6)', 2);
    if (basketFull) {
      ellipse(c, x + 20 * s, y - 32 * s, 12 * s, 6 * s, '#7cc45e');
      ellipse(c, x + 15 * s, y - 36 * s, 8 * s, 4.6 * s, '#93d36e');
    }
  };
  picker(150, 372, 1.05, '#e84a7a', '#e8c87a', true);
  picker(300, 404, 1.18, '#2e8a8a', A('hat') ? '#e84a4a' : '#e8c87a', !A('basket'));
  picker(448, 380, 1.0, '#7a4a9e', '#e8c87a', true);
  picker(66, 428, 1.22, '#e08a3c', '#e8c87a', false);
  // flower bush at the path edge changes colour
  const bush = (x, y, color) => {
    ellipse(c, x, y, 40, 20, '#256b3c');
    ellipse(c, x - 22, y - 10, 24, 15, '#2e7d46');
    ellipse(c, x + 24, y - 9, 23, 14, '#2e7d46');
    const rand = rng(31);
    for (let i = 0; i < 15; i++) {
      circle(c, x - 34 + rand() * 68, y - 18 + rand() * 24, 3.6, color);
      circle(c, x - 34 + rand() * 68, y - 18 + rand() * 24, 1.5, '#fff6d8');
    }
  };
  bush(512, 442, A('flowers') ? '#f27aa8' : '#f6d94c');
  bush(196, 452, '#ffffff');
  // butterflies: two in one morning, one in the other
  const butterfly = (x, y, color) => {
    ellipse(c, x - 9, y - 5, 9, 5.6, color, -0.6);
    ellipse(c, x + 9, y - 5, 9, 5.6, color, 0.6);
    ellipse(c, x - 7, y + 5, 7, 4.4, color, 0.5);
    ellipse(c, x + 7, y + 5, 7, 4.4, color, -0.5);
    ellipse(c, x, y, 2.6, 8, '#33254d');
    curve(c, [[x, y - 8], [x - 6, y - 15], [x - 10, y - 16]], '#33254d', 1.6);
    curve(c, [[x, y - 8], [x + 6, y - 15], [x + 10, y - 16]], '#33254d', 1.6);
  };
  butterfly(238, 300, '#f27a3c');
  if (!A('butterfly')) butterfly(372, 330, '#7a9ef2');
  grain(c, 505, 600, '#ffffff', 0.04);
  vignette(c);
}

/* --------------------------------------------------------- the atlas --- */
export const SCENES = [
  {
    id: 'pasar', shot: 'pasar', name: 'Pasar Terapung', place: 'Floating market · first light',
    par: 150, paint: paintPasar,
    diffs: [
      { id: 'sun', x: 452, y: 84, r: 44, label: 'The sun became a moon' },
      { id: 'lantern', x: 282, y: 86, r: 40, label: 'A pink lantern went out' },
      { id: 'window', x: 150, y: 261, r: 36, label: 'A stilt-house window went dark' },
      { id: 'canopy', x: 118, y: 306, r: 48, label: 'The red canopy turned teal' },
      { id: 'fruit', x: 252, y: 390, r: 44, label: 'Bananas became mangosteens' },
      { id: 'umbrella', x: 356, y: 348, r: 46, label: 'The violet umbrella turned green' },
      { id: 'flag', x: 550, y: 290, r: 36, label: 'The pennant vanished' },
      { id: 'fish', x: 187, y: 434, r: 40, label: 'A fish leapt in the second morning' },
    ],
  },
  {
    id: 'sawah', shot: 'sawah', name: 'Sawah Pagi', place: 'Rice terraces · morning mist',
    par: 150, paint: paintSawah,
    diffs: [
      { id: 'kite', x: 402, y: 118, r: 46, label: 'The kite became a blue swallow' },
      { id: 'hutflag', x: 120, y: 201, r: 36, label: 'The hut flag turned green' },
      { id: 'nuts', x: 460, y: 214, r: 40, label: 'Three coconuts were picked' },
      { id: 'hat', x: 300, y: 262, r: 42, label: 'The scarecrow lost its hat' },
      { id: 'duck', x: 128, y: 354, r: 40, label: 'One duck stayed home' },
      { id: 'shirt', x: 216, y: 392, r: 42, label: "The farmer's shirt turned teal" },
      { id: 'horn', x: 486, y: 364, r: 44, label: 'The buffalo lost a horn' },
      { id: 'lotus', x: 486, y: 440, r: 40, label: 'A lotus opened pink' },
    ],
  },
  {
    id: 'wayang', shot: 'wayang', name: 'Bengkel Wayang', place: 'Puppet workshop · lamplight',
    par: 165, paint: paintWayang,
    diffs: [
      { id: 'window', x: 492, y: 86, r: 46, label: 'The moon became a star' },
      { id: 'puppet', x: 150, y: 150, r: 52, label: 'A hero was repainted blue and raised his arm' },
      { id: 'gong', x: 492, y: 258, r: 56, label: 'The gong grew' },
      { id: 'tool', x: 78, y: 312, r: 38, label: 'The awl went missing' },
      { id: 'incense', x: 254, y: 302, r: 44, label: 'The incense stopped smoking' },
      { id: 'flame', x: 330, y: 320, r: 42, label: 'The lamp flame burns blue' },
      { id: 'paint', x: 442, y: 342, r: 40, label: 'The gold paint turned green' },
      { id: 'cat', x: 488, y: 418, r: 46, label: "The cat's tail curls the other way" },
    ],
  },
  {
    id: 'stasiun', shot: 'stasiun', name: 'Stasiun Uap', place: 'Steam station · departure',
    par: 165, paint: paintStasiun,
    diffs: [
      { id: 'steam', x: 40, y: 166, r: 48, label: 'The steam curled into a heart' },
      { id: 'signal', x: 117, y: 176, r: 42, label: 'The signal turned red' },
      { id: 'clock', x: 450, y: 94, r: 40, label: 'The clock jumped to five to seven' },
      { id: 'lamp', x: 172, y: 232, r: 40, label: 'The platform lamp went out' },
      { id: 'cart', x: 84, y: 272, r: 48, label: "The vendor's umbrella turned teal" },
      { id: 'driver', x: 281, y: 300, r: 40, label: "The driver's cap turned red" },
      { id: 'passenger', x: 423, y: 318, r: 42, label: 'A passenger left her seat' },
      { id: 'luggage', x: 494, y: 384, r: 48, label: 'A suitcase vanished and one turned green' },
    ],
  },
  {
    id: 'teh', shot: 'teh', name: 'Kebun Teh', place: 'Tea gardens · above the mist',
    par: 150, paint: paintTeh,
    diffs: [
      { id: 'bird', x: 258, y: 86, r: 38, label: 'A bird flew off' },
      { id: 'cable', x: 204, y: 162, r: 54, label: 'The cable car travelled further' },
      { id: 'flag', x: 416, y: 147, r: 38, label: 'The pavilion flag turned blue' },
      { id: 'pine', x: 118, y: 224, r: 50, label: 'A pine was felled' },
      { id: 'butterfly', x: 372, y: 330, r: 40, label: 'A blue butterfly left' },
      { id: 'hat', x: 300, y: 356, r: 42, label: "A picker's hat turned red" },
      { id: 'basket', x: 324, y: 372, r: 44, label: 'A full basket emptied' },
      { id: 'flowers', x: 512, y: 438, r: 46, label: 'The bush bloomed pink instead of gold' },
    ],
  },
];
