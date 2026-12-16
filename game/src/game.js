// DUA PAGI — two mornings, eight quiet edits.
// Five Indonesian dawns are each painted twice from one code path; the
// second copy carries eight planted differences. Click one on either
// picture and it is ringed in gold on both, while the counter between the
// pictures ticks down how many still hide. Hearts, hints, a twin lens, a
// blink comparator, streak scoring and a remembered star rating complete
// the hunt. Everything is drawn and sounded by this code: no image files,
// no audio files, no network.

import { PW, PH, rr, fillRR, circle, ellipse, line, glow } from './art.js';
import { SCENES } from './scenes.js';
import {
  foundSound, missSound, hintSound, winSound, loseSound, clickSound,
  setMuted, isMuted,
} from './audio.js';

const W = 1280;
const H = 720;
const PANEL_Y = 136;
const LEFT_X = 36;
const RIGHT_X = 684;
const GOLD = '#f2b544';
const CREAM = '#fdf3dd';
const INK = '#241a3d';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const progress = loadProgress();
const game = {
  mode: 'title', // title | play | complete | failed | campaign
  sceneIndex: 0,
  found: new Set(),
  hearts: 3,
  hints: 3,
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  elapsed: 0,
  paused: false,
  lens: false,
  blinking: false,
  blinkPhase: 0,
  hintId: null,
  hintUntil: 0,
  mouse: { x: -99, y: -99, panel: -1 },
  cursor: { x: PW / 2, y: PH / 2, panel: 0, shown: false },
  particles: [],
  floaters: [],
  misses: [],
  shakeUntil: 0,
  startedAt: 0,
  finalStars: 0,
  message: '',
  messageUntil: 0,
};

let leftCanvas = null;
let rightCanvas = null;
let thumbCanvases = [];

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem('dua-pagi-progress')) || { stars: {}, best: {} };
  } catch {
    return { stars: {}, best: {} };
  }
}

function saveProgress() {
  try {
    localStorage.setItem('dua-pagi-progress', JSON.stringify(progress));
  } catch { /* private mode: the dawns still play */ }
}

function scene() {
  return SCENES[game.sceneIndex];
}

function renderPanel(altIds) {
  const c = document.createElement('canvas');
  c.width = PW;
  c.height = PH;
  scene().paint(c.getContext('2d'), new Set(altIds));
  return c;
}

function startScene(index, staged = false) {
  game.sceneIndex = index;
  game.mode = 'play';
  game.found = new Set();
  game.hearts = 3;
  game.hints = 3;
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.mistakes = 0;
  game.elapsed = 0;
  game.paused = false;
  game.lens = false;
  game.hintId = null;
  game.particles = [];
  game.floaters = [];
  game.misses = [];
  game.startedAt = performance.now();
  leftCanvas = renderPanel([]);
  rightCanvas = renderPanel(scene().diffs.map((d) => d.id));
  if (staged) {
    // Screenshot staging: a real mid-hunt moment, three edits ringed,
    // five still hiding, the hint ring breathing over a fourth.
    for (const d of scene().diffs.slice(0, 3)) game.found.add(d.id);
    game.score = 1240;
    game.streak = 3;
    game.bestStreak = 3;
    game.elapsed = 74;
    game.hints = 2;
    game.hintId = scene().diffs[3].id;
    game.hintUntil = performance.now() + 60000;
    game.mouse = { x: LEFT_X + 300, y: PANEL_Y + 250, panel: 0 };
  }
  announce(`${scene().name}. ${scene().diffs.length} differences hide in the second morning.`);
}

function announce(text) {
  status.textContent = text;
}

function remaining() {
  return scene().diffs.length - game.found.size;
}

function say(text, ms = 2600) {
  game.message = text;
  game.messageUntil = performance.now() + ms;
}

function burst(x, y, color, n = 22) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
    const sp = 0.7 + Math.random() * 2.1;
    game.particles.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.7,
      life: 1, decay: 0.014 + Math.random() * 0.014, color,
      r: 2 + Math.random() * 3,
    });
  }
}

function markAt(panel, sx, sy) {
  if (game.mode !== 'play' || game.paused) return;
  const hit = scene().diffs
    .filter((d) => !game.found.has(d.id))
    .map((d) => ({ d, dist: Math.hypot(d.x - sx, d.y - sy) }))
    .filter(({ d, dist }) => dist <= d.r)
    .sort((a, b) => a.dist - b.dist)[0];
  const px = (panel === 0 ? LEFT_X : RIGHT_X) + sx;
  const py = PANEL_Y + sy;
  if (hit) {
    game.found.add(hit.d.id);
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const gained = 300 + (game.streak - 1) * 60;
    game.score += gained;
    if (game.hintId === hit.d.id) game.hintId = null;
    foundSound(game.streak - 1);
    burst(LEFT_X + hit.d.x, PANEL_Y + hit.d.y, GOLD);
    burst(RIGHT_X + hit.d.x, PANEL_Y + hit.d.y, '#ffe9a8');
    game.floaters.push({ x: px, y: py - 34, text: `+${gained}`, life: 1 });
    say(hit.d.label, 3200);
    announce(`Found: ${hit.d.label}. ${remaining()} still hide.`);
    if (remaining() === 0) finishScene();
  } else {
    game.hearts -= 1;
    game.mistakes += 1;
    game.streak = 0;
    game.score = Math.max(0, game.score - 120);
    game.shakeUntil = performance.now() + 320;
    game.misses.push({ panel, x: sx, y: sy, until: performance.now() + 900 });
    missSound();
    say(game.hearts > 0 ? 'Nothing changed there — a heart fades.' : 'The last heart fades…');
    announce(`No difference there. ${game.hearts} hearts remain.`);
    if (game.hearts <= 0) {
      game.mode = 'failed';
      loseSound();
    }
  }
}

function finishScene() {
  const s = scene();
  const timeBonus = Math.max(0, Math.round((s.par - game.elapsed) * 4));
  const heartBonus = game.hearts * 250;
  const hintBonus = game.hints * 100;
  game.score += timeBonus + heartBonus + hintBonus;
  game.finalStars = game.mistakes === 0 && game.hints === 3 ? 3
    : game.mistakes <= 2 ? 2 : 1;
  game.bonuses = { timeBonus, heartBonus, hintBonus };
  const prev = progress.stars[s.id] || 0;
  progress.stars[s.id] = Math.max(prev, game.finalStars);
  progress.best[s.id] = Math.max(progress.best[s.id] || 0, game.score);
  saveProgress();
  const allDone = SCENES.every((sc) => (progress.stars[sc.id] || 0) > 0);
  game.mode = allDone && game.sceneIndex === SCENES.length - 1 ? 'campaign' : 'complete';
  winSound();
  for (let i = 0; i < 5; i++) {
    burst(200 + i * 220, 240 + (i % 2) * 90, ['#f2b544', '#e84a7a', '#3ce0c8', '#f27a3c', '#7a9ef2'][i], 30);
  }
  announce(`${s.name} restored. Score ${game.score}, ${game.finalStars} stars.`);
}

function useHint() {
  if (game.mode !== 'play' || game.paused || game.hints <= 0) return;
  const hidden = scene().diffs.filter((d) => !game.found.has(d.id));
  if (!hidden.length) return;
  game.hints -= 1;
  game.score = Math.max(0, game.score - 80);
  game.hintId = hidden[Math.floor(Math.random() * hidden.length)].id;
  game.hintUntil = performance.now() + 2200;
  hintSound();
  say('A ring breathes over one hiding place…');
}

// Footer buttons, shared by drawing and hit-testing.
const BUTTONS = [
  { id: 'hint', label: '✦ Hint', key: 'H' },
  { id: 'lens', label: '◎ Twin lens', key: 'L' },
  { id: 'blink', label: '◐ Blink', key: 'B' },
  { id: 'pause', label: '❚❚ Pause', key: 'P' },
  { id: 'restart', label: '↺ Restart', key: 'R' },
  { id: 'scenes', label: '☰ Dawns', key: 'Esc' },
  { id: 'mute', label: '♪ Sound', key: 'M' },
];
const BTN_Y = 640;
const BTN_W = 148;
const BTN_H = 46;
const BTN_X0 = (W - (BUTTONS.length * BTN_W + (BUTTONS.length - 1) * 12)) / 2;

function buttonRect(i) {
  return { x: BTN_X0 + i * (BTN_W + 12), y: BTN_Y, w: BTN_W, h: BTN_H };
}

function pressButton(id) {
  clickSound();
  if (id === 'hint') useHint();
  else if (id === 'lens') { game.lens = !game.lens; say(game.lens ? 'Twin lens on — one magnifier, both mornings.' : 'Twin lens off.'); }
  else if (id === 'pause') { game.paused = !game.paused; }
  else if (id === 'restart') startScene(game.sceneIndex);
  else if (id === 'scenes') { game.mode = 'title'; }
  else if (id === 'mute') { setMuted(!isMuted()); }
}

function toStage(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

function panelAt(x, y) {
  if (y < PANEL_Y || y > PANEL_Y + PH) return null;
  if (x >= LEFT_X && x <= LEFT_X + PW) return { panel: 0, sx: x - LEFT_X, sy: y - PANEL_Y };
  if (x >= RIGHT_X && x <= RIGHT_X + PW) return { panel: 1, sx: x - RIGHT_X, sy: y - PANEL_Y };
  return null;
}

canvas.addEventListener('pointermove', (event) => {
  const { x, y } = toStage(event);
  const hit = panelAt(x, y);
  game.mouse = { x, y, panel: hit ? hit.panel : -1 };
  if (hit) {
    game.cursor = { x: hit.sx, y: hit.sy, panel: hit.panel, shown: false };
  }
});

canvas.addEventListener('pointerdown', (event) => {
  canvas.focus();
  const { x, y } = toStage(event);
  if (game.mode === 'title') {
    const card = titleCardAt(x, y);
    if (card >= 0) { clickSound(); startScene(card); }
    return;
  }
  if (game.mode === 'complete' || game.mode === 'failed' || game.mode === 'campaign') {
    const action = overlayActionAt(x, y);
    if (action === 'next') startScene(Math.min(game.sceneIndex + 1, SCENES.length - 1));
    else if (action === 'retry') startScene(game.sceneIndex);
    else if (action === 'title') game.mode = 'title';
    return;
  }
  for (let i = 0; i < BUTTONS.length; i++) {
    const r = buttonRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
      if (BUTTONS[i].id === 'blink') game.blinking = true;
      else pressButton(BUTTONS[i].id);
      return;
    }
  }
  const hit = panelAt(x, y);
  if (hit) markAt(hit.panel, hit.sx, hit.sy);
});

window.addEventListener('pointerup', () => { game.blinking = false; });

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (game.mode === 'title') {
    const n = Number.parseInt(key, 10);
    if (n >= 1 && n <= SCENES.length) startScene(n - 1);
    if (key === 'enter' || key === ' ') startScene(0);
    return;
  }
  if (game.mode !== 'play') {
    if (key === 'enter') {
      if (game.mode === 'complete') startScene(Math.min(game.sceneIndex + 1, SCENES.length - 1));
      else if (game.mode === 'failed') startScene(game.sceneIndex);
      else game.mode = 'title';
    }
    if (key === 'escape') game.mode = 'title';
    return;
  }
  const step = event.shiftKey ? 26 : 11;
  if (key === 'arrowleft' || key === 'a') { game.cursor.x = Math.max(0, game.cursor.x - step); game.cursor.shown = true; event.preventDefault(); }
  else if (key === 'arrowright' || key === 'd') { game.cursor.x = Math.min(PW, game.cursor.x + step); game.cursor.shown = true; event.preventDefault(); }
  else if (key === 'arrowup' || key === 'w') { game.cursor.y = Math.max(0, game.cursor.y - step); game.cursor.shown = true; event.preventDefault(); }
  else if (key === 'arrowdown' || key === 's') { game.cursor.y = Math.min(PH, game.cursor.y + step); game.cursor.shown = true; event.preventDefault(); }
  else if (key === 'tab') { game.cursor.panel = 1 - game.cursor.panel; game.cursor.shown = true; event.preventDefault(); }
  else if (key === 'enter' || key === ' ') { markAt(game.cursor.panel, game.cursor.x, game.cursor.y); event.preventDefault(); }
  else if (key === 'h') useHint();
  else if (key === 'l') pressButton('lens');
  else if (key === 'b') game.blinking = true;
  else if (key === 'p') game.paused = !game.paused;
  else if (key === 'r') startScene(game.sceneIndex);
  else if (key === 'm') pressButton('mute');
  else if (key === 'escape') game.mode = 'title';
});

window.addEventListener('keyup', (event) => {
  if (event.key.toLowerCase() === 'b') game.blinking = false;
});

/* ------------------------------------------------------------ drawing -- */
function backdrop(now) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2c2150');
  g.addColorStop(0.55, '#1e173c');
  g.addColorStop(1, '#130e28');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // dawn glow breathing behind the pictures
  glow(ctx, W / 2, 120, 560, 'rgba(242,150,80,0.16)');
  glow(ctx, 120, 660, 320, 'rgba(122,74,158,0.18)');
  glow(ctx, 1180, 640, 320, 'rgba(46,138,138,0.14)');
  // faint batik diamonds
  ctx.save();
  ctx.strokeStyle = 'rgba(242,181,68,0.07)';
  ctx.lineWidth = 1.4;
  for (let x = 30; x < W; x += 62) {
    for (let y = 26; y < H; y += 62) {
      ctx.beginPath();
      ctx.moveTo(x, y - 13);
      ctx.lineTo(x + 13, y);
      ctx.lineTo(x, y + 13);
      ctx.lineTo(x - 13, y);
      ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.restore();
}

function text(str, x, y, size, color, align = 'left', weight = '600', font = 'Georgia, serif') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function heart(x, y, s, filled) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(0, 9);
  ctx.bezierCurveTo(-15, -3, -9, -15, 0, -6);
  ctx.bezierCurveTo(9, -15, 15, -3, 0, 9);
  ctx.fillStyle = filled ? '#e84a6e' : 'rgba(253,243,221,0.18)';
  ctx.fill();
  if (filled) {
    ctx.beginPath();
    ctx.ellipse(-5, -6, 3.4, 2.2, -0.6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fill();
  }
  ctx.restore();
}

function star(x, y, r, filled) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.46 : r;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fillStyle = filled ? GOLD : 'rgba(253,243,221,0.16)';
  ctx.fill();
  ctx.restore();
}

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function drawHeader(now) {
  const s = scene();
  text('DUA PAGI', 40, 44, 40, CREAM, 'left', '800');
  text('two mornings · eight quiet edits', 42, 78, 16, 'rgba(253,243,221,0.62)', 'left', '400', 'Georgia, serif');
  // scene name, centred
  text(`${game.sceneIndex + 1} / ${SCENES.length} — ${s.name}`, W / 2, 40, 27, GOLD, 'center', '700');
  text(s.place, W / 2, 70, 16, 'rgba(253,243,221,0.66)', 'center', '400');
  // score, time, hearts, hints on the right
  text(`SCORE ${game.score}`, W - 40, 38, 24, CREAM, 'right', '800', 'Verdana, sans-serif');
  text(`◷ ${fmtTime(game.elapsed)}   streak ×${Math.max(game.streak, 1)}`, W - 40, 68, 16, 'rgba(253,243,221,0.7)', 'right', '600', 'Verdana, sans-serif');
  for (let i = 0; i < 3; i++) heart(52 + i * 36, 108, 1.05, i < game.hearts);
  text('hearts', 150, 108, 14, 'rgba(253,243,221,0.55)', 'left', '400');
  for (let i = 0; i < 3; i++) {
    text('✦', W - 128 + i * 36, 108, 24, i < game.hints ? '#3ce0c8' : 'rgba(253,243,221,0.18)', 'center');
  }
  text('hints', W - 40, 108, 14, 'rgba(253,243,221,0.55)', 'right', '400');
  if (game.message && now < game.messageUntil) {
    const a = Math.min(1, (game.messageUntil - now) / 500);
    ctx.save();
    ctx.globalAlpha = a;
    text(game.message, W / 2, 106, 19, '#ffe9a8', 'center', '600');
    ctx.restore();
  }
}

function drawPanel(x, img, label, now) {
  // frame + shadow
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  fillRR(ctx, x - 5, PANEL_Y - 5, PW + 10, PH + 10, 14, '#3a2a5e');
  ctx.restore();
  ctx.strokeStyle = 'rgba(242,181,68,0.55)';
  ctx.lineWidth = 2;
  rr(ctx, x - 5, PANEL_Y - 5, PW + 10, PH + 10, 14);
  ctx.stroke();
  ctx.save();
  rr(ctx, x, PANEL_Y, PW, PH, 10);
  ctx.clip();
  ctx.drawImage(img, x, PANEL_Y);
  ctx.restore();
  // label tab
  fillRR(ctx, x + 14, PANEL_Y + 12, 168, 30, 15, 'rgba(20,14,40,0.72)');
  text(label, x + 98, PANEL_Y + 28, 15, CREAM, 'center', '700', 'Verdana, sans-serif');
}

function ring(x, y, r, now, color = GOLD) {
  const pulse = 1 + Math.sin(now / 240) * 0.045;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, (r - 5) * pulse, 0, Math.PI * 2);
  ctx.stroke();
  // tick marks at the compass points
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + now / 2400;
    line(ctx,
      x + Math.cos(a) * (r + 3) * pulse, y + Math.sin(a) * (r + 3) * pulse,
      x + Math.cos(a) * (r + 11) * pulse, y + Math.sin(a) * (r + 11) * pulse,
      color, 3.4);
  }
  ctx.restore();
}

function drawMarks(now) {
  for (const d of scene().diffs) {
    if (!game.found.has(d.id)) continue;
    ring(LEFT_X + d.x, PANEL_Y + d.y, Math.min(d.r, 40), now);
    ring(RIGHT_X + d.x, PANEL_Y + d.y, Math.min(d.r, 40), now);
  }
  if (game.hintId && now < game.hintUntil) {
    const d = scene().diffs.find((x) => x.id === game.hintId);
    if (d && !game.found.has(d.id)) {
      const breathe = 34 + Math.sin(now / 170) * 9;
      ring(LEFT_X + d.x, PANEL_Y + d.y, breathe, now, '#3ce0c8');
      ring(RIGHT_X + d.x, PANEL_Y + d.y, breathe, now, '#3ce0c8');
    }
  }
  for (const m of game.misses) {
    if (now > m.until) continue;
    const x = (m.panel === 0 ? LEFT_X : RIGHT_X) + m.x;
    const y = PANEL_Y + m.y;
    const a = Math.min(1, (m.until - now) / 350);
    ctx.save();
    ctx.globalAlpha = a;
    line(ctx, x - 15, y - 15, x + 15, y + 15, '#e84a4a', 6);
    line(ctx, x + 15, y - 15, x - 15, y + 15, '#e84a4a', 6);
    ctx.restore();
  }
}

function drawLens() {
  if (!game.lens || game.mouse.panel < 0) return;
  const hit = panelAt(game.mouse.x, game.mouse.y);
  if (!hit) return;
  const R = 82;
  const zoom = 2.1;
  const src = R / zoom;
  for (const [panelX, img] of [[LEFT_X, leftCanvas], [RIGHT_X, rightCanvas]]) {
    const cx = panelX + hit.sx;
    const cy = PANEL_Y + hit.sy;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(img,
      hit.sx - src, hit.sy - src, src * 2, src * 2,
      cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    line(ctx, cx - 12, cy, cx + 12, cy, 'rgba(242,181,68,0.8)', 2);
    line(ctx, cx, cy - 12, cx, cy + 12, 'rgba(242,181,68,0.8)', 2);
  }
}

function drawCentre(now) {
  const cx = W / 2;
  // the great remaining counter between the two mornings
  glow(ctx, cx, 330, 92, 'rgba(242,181,68,0.30)');
  circle(ctx, cx, 330, 47, '#2c2150');
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(cx, 330, 47, 0, Math.PI * 2);
  ctx.stroke();
  text(String(remaining()), cx, 322, 52, CREAM, 'center', '800', 'Verdana, sans-serif');
  text('still hide', cx, 356, 14, 'rgba(253,243,221,0.7)', 'center', '600');
  // found pips
  const total = scene().diffs.length;
  for (let i = 0; i < total; i++) {
    const y = 412 + i * 24;
    circle(ctx, cx, y, 7.5, i < game.found.size ? GOLD : 'rgba(253,243,221,0.16)');
    if (i < game.found.size) text('✓', cx, y + 0.5, 11, INK, 'center', '800', 'Verdana, sans-serif');
  }
  text('found', cx, 412 + total * 24 + 4, 13, 'rgba(253,243,221,0.55)', 'center', '400');
  // sunrise divider ornament
  ctx.save();
  ctx.strokeStyle = 'rgba(242,181,68,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, 252, 22, Math.PI, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const a = Math.PI + (i * Math.PI) / 4;
    line(ctx, cx + Math.cos(a) * 27, 252 + Math.sin(a) * 27,
      cx + Math.cos(a) * 35, 252 + Math.sin(a) * 35, 'rgba(242,181,68,0.5)', 2.4);
  }
  ctx.restore();
}

function drawButtons() {
  BUTTONS.forEach((b, i) => {
    const r = buttonRect(i);
    const active = (b.id === 'lens' && game.lens)
      || (b.id === 'pause' && game.paused)
      || (b.id === 'blink' && game.blinking)
      || (b.id === 'mute' && isMuted());
    fillRR(ctx, r.x, r.y, r.w, r.h, 12, active ? '#7a4a1e' : 'rgba(58,42,94,0.85)');
    ctx.strokeStyle = active ? GOLD : 'rgba(242,181,68,0.35)';
    ctx.lineWidth = 1.8;
    rr(ctx, r.x, r.y, r.w, r.h, 12);
    ctx.stroke();
    const label = b.id === 'hint' ? `✦ Hint (${game.hints})`
      : b.id === 'pause' && game.paused ? '▶ Resume'
      : b.id === 'mute' && isMuted() ? '♪ Muted'
      : b.label;
    text(label, r.x + r.w / 2 - 14, r.y + r.h / 2, 17, CREAM, 'center', '700', 'Verdana, sans-serif');
    text(b.key, r.x + r.w - 17, r.y + r.h / 2, 12, 'rgba(253,243,221,0.5)', 'center', '600', 'Verdana, sans-serif');
  });
  text('Click a difference on either picture · arrows + Enter also play · hold B to blink the second morning over the first',
    W / 2, 706, 14.5, 'rgba(253,243,221,0.5)', 'center', '400');
}

function drawPlay(now) {
  drawHeader(now);
  const shaking = now < game.shakeUntil;
  ctx.save();
  if (shaking) ctx.translate(Math.sin(now / 18) * 5, 0);
  const blinkOn = game.blinking && Math.floor(now / 420) % 2 === 0;
  drawPanel(LEFT_X, blinkOn ? rightCanvas : leftCanvas,
    blinkOn ? 'SECOND MORNING?' : 'FIRST MORNING', now);
  drawPanel(RIGHT_X, rightCanvas, 'SECOND MORNING', now);
  drawMarks(now);
  drawLens();
  if (game.cursor.shown) {
    const x = (game.cursor.panel === 0 ? LEFT_X : RIGHT_X) + game.cursor.x;
    const y = PANEL_Y + game.cursor.y;
    ctx.strokeStyle = '#3ce0c8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.stroke();
    line(ctx, x - 25, y, x - 9, y, '#3ce0c8', 2.6);
    line(ctx, x + 9, y, x + 25, y, '#3ce0c8', 2.6);
    line(ctx, x, y - 25, x, y - 9, '#3ce0c8', 2.6);
    line(ctx, x, y + 9, x, y + 25, '#3ce0c8', 2.6);
  }
  ctx.restore();
  drawCentre(now);
  drawButtons();
  if (game.paused) {
    ctx.fillStyle = 'rgba(16,11,34,0.66)';
    ctx.fillRect(0, 0, W, H);
    text('❚❚  Paused', W / 2, 330, 52, CREAM, 'center', '800');
    text('The dawn waits. Press P to keep hunting.', W / 2, 382, 20, 'rgba(253,243,221,0.75)', 'center', '400');
  }
}

/* --------------------------------------------------------- title etc. -- */
const CARD_W = 228;
const CARD_H = 300;
const CARD_Y = 292;
function cardRect(i) {
  const total = SCENES.length * CARD_W + (SCENES.length - 1) * 18;
  return { x: (W - total) / 2 + i * (CARD_W + 18), y: CARD_Y, w: CARD_W, h: CARD_H };
}

function titleCardAt(x, y) {
  for (let i = 0; i < SCENES.length; i++) {
    const r = cardRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

function buildThumbs() {
  thumbCanvases = SCENES.map((s) => {
    const c = document.createElement('canvas');
    c.width = PW;
    c.height = PH;
    s.paint(c.getContext('2d'), new Set());
    return c;
  });
}

function drawTitle(now) {
  glow(ctx, W / 2, 150, 480, 'rgba(242,150,80,0.22)');
  // rising sun ornament
  ctx.save();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(W / 2, 108, 34, Math.PI, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const a = Math.PI + (i * Math.PI) / 6;
    line(ctx, W / 2 + Math.cos(a) * 42, 108 + Math.sin(a) * 42,
      W / 2 + Math.cos(a) * 54, 108 + Math.sin(a) * 54, GOLD, 3);
  }
  line(ctx, W / 2 - 76, 108, W / 2 + 76, 108, GOLD, 3);
  ctx.restore();
  text('DUA PAGI', W / 2, 168, 76, CREAM, 'center', '800');
  text('S P O T   T H E   D I F F E R E N C E', W / 2, 216, 19, GOLD, 'center', '700', 'Verdana, sans-serif');
  text('Five Indonesian dawns, each painted twice. Someone edited the second morning — eight quiet changes hide in every scene.',
    W / 2, 252, 18.5, 'rgba(253,243,221,0.8)', 'center', '400');
  SCENES.forEach((s, i) => {
    const r = cardRect(i);
    const hover = game.mouse.x >= r.x && game.mouse.x <= r.x + r.w
      && game.mouse.y >= r.y && game.mouse.y <= r.y + r.h;
    const lift = hover ? -8 : 0;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = hover ? 30 : 16;
    ctx.shadowOffsetY = 8;
    fillRR(ctx, r.x, r.y + lift, r.w, r.h, 16, '#32255c');
    ctx.restore();
    ctx.strokeStyle = hover ? GOLD : 'rgba(242,181,68,0.4)';
    ctx.lineWidth = hover ? 3 : 1.8;
    rr(ctx, r.x, r.y + lift, r.w, r.h, 16);
    ctx.stroke();
    ctx.save();
    rr(ctx, r.x + 10, r.y + 10 + lift, r.w - 20, 176, 10);
    ctx.clip();
    ctx.drawImage(thumbCanvases[i], r.x + 10, r.y + 10 + lift, r.w - 20, 176);
    ctx.restore();
    text(`${i + 1}. ${s.name}`, r.x + r.w / 2, r.y + 212 + lift, 21, CREAM, 'center', '700');
    text(s.place, r.x + r.w / 2, r.y + 238 + lift, 13.5, 'rgba(253,243,221,0.62)', 'center', '400');
    const stars = progress.stars[s.id] || 0;
    for (let k = 0; k < 3; k++) star(r.x + r.w / 2 - 30 + k * 30, r.y + 268 + lift, 12, k < stars);
    if (progress.best[s.id]) {
      text(`best ${progress.best[s.id]}`, r.x + r.w / 2, r.y + 290 + lift, 12.5, 'rgba(253,243,221,0.5)', 'center', '400', 'Verdana, sans-serif');
    }
  });
  text('Click a dawn to begin · keys 1–5 also choose · three hearts, three hints, one twin lens per scene',
    W / 2, 640, 16.5, 'rgba(253,243,221,0.65)', 'center', '400');
  text('Every picture is painted live by the game’s own code — no image files, no network, plays offline.',
    W / 2, 670, 14.5, 'rgba(253,243,221,0.42)', 'center', '400');
}

const OVERLAY_BTNS = [
  { id: 'next', label: 'Next dawn →' },
  { id: 'retry', label: '↺ Replay' },
  { id: 'title', label: '☰ All dawns' },
];
function overlayRect(i) {
  const w = 196;
  const total = OVERLAY_BTNS.length * w + 2 * 16;
  return { x: (W - total) / 2 + i * (w + 16), y: 520, w, h: 54 };
}
function overlayActionAt(x, y) {
  for (let i = 0; i < OVERLAY_BTNS.length; i++) {
    const r = overlayRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return OVERLAY_BTNS[i].id;
  }
  return null;
}

function drawOverlay(now) {
  drawPlay(now);
  ctx.fillStyle = 'rgba(16,11,34,0.62)';
  ctx.fillRect(0, 0, W, H);
  const bw = 640;
  const bx = (W - bw) / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 34;
  fillRR(ctx, bx, 168, bw, 330, 22, '#2c2150');
  ctx.restore();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2.4;
  rr(ctx, bx, 168, bw, 330, 22);
  ctx.stroke();
  const s = scene();
  if (game.mode === 'failed') {
    text('The dawn slips away…', W / 2, 238, 42, CREAM, 'center', '800');
    text(`${s.name} still hides ${remaining()} edit${remaining() === 1 ? '' : 's'}.`, W / 2, 292, 21, 'rgba(253,243,221,0.8)', 'center', '400');
    text('Three wrong clicks faded every heart. Look slowly — the edits are fair,', W / 2, 336, 17.5, 'rgba(253,243,221,0.65)', 'center', '400');
    text('and the twin lens and blink comparator are there to help.', W / 2, 364, 17.5, 'rgba(253,243,221,0.65)', 'center', '400');
    text(`SCORE ${game.score}`, W / 2, 424, 26, GOLD, 'center', '800', 'Verdana, sans-serif');
  } else {
    const campaign = game.mode === 'campaign';
    text(campaign ? 'All five dawns restored!' : `${s.name} restored!`, W / 2, 232, 42, CREAM, 'center', '800');
    for (let k = 0; k < 3; k++) {
      const pop = 1 + Math.max(0, Math.sin(now / 300 - k * 0.7)) * 0.08;
      star(W / 2 - 56 + k * 56, 292, 26 * pop, k < game.finalStars);
    }
    const b = game.bonuses || { timeBonus: 0, heartBonus: 0, hintBonus: 0 };
    text(`time bonus +${b.timeBonus}    hearts +${b.heartBonus}    hints kept +${b.hintBonus}`,
      W / 2, 348, 17.5, 'rgba(253,243,221,0.75)', 'center', '400', 'Verdana, sans-serif');
    text(`found in ${fmtTime(game.elapsed)} · best streak ×${game.bestStreak} · ${game.mistakes} wrong click${game.mistakes === 1 ? '' : 's'}`,
      W / 2, 380, 17.5, 'rgba(253,243,221,0.75)', 'center', '400', 'Verdana, sans-serif');
    text(`SCORE ${game.score}`, W / 2, 434, 34, GOLD, 'center', '800', 'Verdana, sans-serif');
    if (campaign) {
      const total = SCENES.reduce((sum, sc) => sum + (progress.stars[sc.id] || 0), 0);
      text(`★ ${total} of 15 stars across the archipelago`, W / 2, 472, 17, '#ffe9a8', 'center', '600');
    }
  }
  OVERLAY_BTNS.forEach((b, i) => {
    const r = overlayRect(i);
    const primary = (game.mode === 'failed' && b.id === 'retry')
      || (game.mode === 'complete' && b.id === 'next')
      || (game.mode === 'campaign' && b.id === 'title');
    const label = game.mode === 'failed' && b.id === 'next' ? 'Skip dawn →'
      : game.mode === 'campaign' && b.id === 'next' ? '↺ First dawn'
      : b.label;
    fillRR(ctx, r.x, r.y, r.w, r.h, 14, primary ? '#b8781e' : 'rgba(58,42,94,0.9)');
    ctx.strokeStyle = primary ? GOLD : 'rgba(242,181,68,0.4)';
    ctx.lineWidth = 2;
    rr(ctx, r.x, r.y, r.w, r.h, 14);
    ctx.stroke();
    text(label, r.x + r.w / 2, r.y + r.h / 2, 19, CREAM, 'center', '700', 'Verdana, sans-serif');
  });
}

function drawParticles(dt) {
  game.particles = game.particles.filter((p) => p.life > 0);
  for (const p of game.particles) {
    p.x += p.vx * dt * 3.2;
    p.y += p.vy * dt * 3.2;
    p.vy += 0.016 * dt * 3.2;
    p.life -= p.decay * dt * 3.2;
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    circle(ctx, p.x, p.y, p.r, p.color);
    ctx.restore();
  }
  game.floaters = game.floaters.filter((f) => f.life > 0);
  for (const f of game.floaters) {
    f.y -= dt * 42;
    f.life -= dt * 0.75;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, f.life));
    text(f.text, f.x, f.y, 26, '#ffe9a8', 'center', '800', 'Verdana, sans-serif');
    ctx.restore();
  }
}

/* -------------------------------------------------------------- loop --- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (game.mode === 'play' && !game.paused && !shot) game.elapsed += dt;
  backdrop(now);
  if (game.mode === 'title') drawTitle(now);
  else if (game.mode === 'play') drawPlay(now);
  else drawOverlay(now);
  drawParticles(dt);
  requestAnimationFrame(frame);
}

buildThumbs();
if (shot) {
  const index = SCENES.findIndex((s) => s.shot === shot);
  startScene(index >= 0 ? index : 0, true);
  window.__shotMode = scene().id;
  window.__shotReady = true;
} else {
  window.__shotMode = 'title';
}
window.__duaPagi = { game, startScene, markAt, SCENES };
canvas.focus();
requestAnimationFrame(frame);
