// Procedural gamelan: pentatonic bronze plucks synthesised with WebAudio.
// No audio files, nothing fetched; the context wakes on the first gesture.

const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

let ctx = null;
let muted = false;

function wake() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

// One struck bronze key: bright attack, long shimmering decay, a faint
// octave partial like a real metallophone bar.
function strike(freq, at, gain = 0.16, decay = 1.4) {
  const ac = wake();
  if (!ac || muted) return;
  const t = ac.currentTime + at;
  for (const [mult, level] of [[1, 1], [2.76, 0.32], [5.4, 0.1]]) {
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq * mult;
    amp.gain.setValueAtTime(gain * level, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    osc.connect(amp).connect(ac.destination);
    osc.start(t);
    osc.stop(t + decay + 0.05);
  }
}

// Finding a difference climbs the scale with the player's streak.
export function foundSound(streak) {
  strike(SCALE[Math.min(streak, SCALE.length - 1)], 0, 0.18, 1.6);
  strike(SCALE[Math.min(streak, SCALE.length - 1)] * 2, 0.02, 0.05, 0.8);
}

// A wrong click: a low wooden knock.
export function missSound() {
  const ac = wake();
  if (!ac || muted) return;
  const t = ac.currentTime;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(140, t);
  osc.frequency.exponentialRampToValueAtTime(72, t + 0.16);
  amp.gain.setValueAtTime(0.22, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + 0.26);
}

export function hintSound() {
  strike(SCALE[2], 0, 0.1, 1.1);
  strike(SCALE[4], 0.12, 0.1, 1.1);
}

// Scene restored: a small rising gong cycle.
export function winSound() {
  [0, 2, 4, 5, 7].forEach((step, i) => strike(SCALE[step], i * 0.13, 0.16, 1.9));
  strike(261.63, 0.65, 0.2, 2.6);
}

export function loseSound() {
  [4, 3, 1, 0].forEach((step, i) => strike(SCALE[step] / 2, i * 0.18, 0.14, 1.4));
}

export function clickSound() {
  strike(SCALE[5], 0, 0.06, 0.5);
}
