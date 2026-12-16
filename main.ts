// DUA PAGI hand-in program (Node 22, standard library only).
// The game is this repository's game/ folder: plain static files a desktop
// browser loads offline (game/index.html plus its ES modules, no library,
// no network request). This program copies game/ and screenshots/ beside
// itself to the output directory (/output in the grader, MAKEFUN_OUTPUT_DIR
// elsewhere) and writes dossier.json there with the vendored make.fun
// library, so the dossier the judge reads is exactly the one the gate
// rebuilds. Deterministic: the same repository always produces the same
// bytes.
//
// Serve the game locally with `node serve.ts`, then open
// http://localhost:8080. Outside the grader's container:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The gate's own caps, so a local run refuses exactly what the scorer
// refuses: dossier text, at most 4 screenshots of 256 KiB, and the game
// tree's file, byte and path limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Fail hard before writing anything the gate would refuse: the entry
// point, its stylesheet, the four source modules and the screenshots
// directory must all be present, and the hand-in needs 3 or 4 screenshots
// (the first by name is the cover the judge sees first).
const required = [
  join(here, 'game', 'index.html'),
  join(here, 'game', 'style.css'),
  join(here, 'game', 'src', 'art.js'),
  join(here, 'game', 'src', 'scenes.js'),
  join(here, 'game', 'src', 'audio.js'),
  join(here, 'game', 'src', 'game.js'),
  join(here, 'screenshots'),
];
for (const path of required) {
  if (!existsSync(path)) {
    console.error('DUA PAGI: missing required path', path);
    process.exit(1);
  }
}
const shots = readdirSync(join(out, 'screenshots'))
  .filter((name) => /\.(png|jpe?g)$/i.test(name))
  .sort();
if (shots.length < 3 || shots.length > 4) {
  console.error(`DUA PAGI: expected 3 or 4 screenshots, found ${shots.length}`);
  process.exit(1);
}

// Hand the dossier over, refusing loudly with the gate's own reason if a
// cap is crossed, and print a one-line summary of what was handed in so a
// local run proves the entry is complete before it is ever submitted.
try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const gameFiles = readdirSync(join(out, 'game'), { recursive: true }).length;
  console.log(
    `DUA PAGI: game/ (${gameFiles} entries), ${shots.length} screenshots ` +
    `(${shots.join(', ')}) and dossier.json (${dossier.length} bytes) written to ${out}`,
  );
} catch (err) {
  if (err instanceof DossierError) {
    console.error('DUA PAGI: dossier refused:', err.message);
    process.exit(1);
  }
  throw err;
}
