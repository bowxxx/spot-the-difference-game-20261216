# spot-the-difference-game-20261216

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/bowxxx/spot-the-difference-game-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/bowxxx/spot-the-difference-game-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Entry for the make.fun bounty
["Make the best spot the difference game"](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

## DUA PAGI — Spot the Difference

Five Indonesian dawns, each painted twice. Someone edited the second
morning.

Every scene exists as the **FIRST MORNING** and the **SECOND MORNING**,
side by side, with eight quiet edits planted in the copy. Click an edit on
either picture and it is ringed in gold on both, while the great counter
between the pictures ticks down how many differences still hide.

- **Five hand-painted dawns, forty differences** — a floating market at
  first light (Pasar Terapung), rice terraces under a volcano (Sawah
  Pagi), a shadow-puppet workshop by lamplight (Bengkel Wayang), a steam
  station at departure (Stasiun Uap) and tea gardens above the mist
  (Kebun Teh). Every picture is drawn live by the game's own canvas code;
  both mornings come from the same painter, so they are identical
  everywhere except the planted edits — a sun that became a moon, a
  scarecrow that lost its hat, steam that curled into a heart.
- **Real stakes** — three hearts per dawn, three hints that breathe over a
  hiding place, streak and precision scoring, time/heart/hint bonuses and
  a 1–3 star rating remembered between visits, with best scores per scene.
- **A twin lens** — one magnifier that zooms the same spot on *both*
  mornings at once, so near-identical details can be compared honestly.
- **A blink comparator** — hold B and the second morning flashes over the
  first, the way astronomers blink photographic plates to find what moved.
- **Keyboard play** — arrows/WASD move a crosshair, Enter marks, Tab
  switches picture, H hint, L lens, B blink, P pause, M mute.
- **Procedural gamelan** — pentatonic bronze plucks synthesised with
  WebAudio, climbing the scale with your streak. No audio files, no image
  files, no network: it plays offline from its own files.

## Play it

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
python3 -m http.server --directory game 8080
# then visit http://localhost:8080
```

Screenshot staging (real mid-hunt moments): `?shot=pasar`, `?shot=sawah`,
`?shot=wayang`, `?shot=stasiun`, `?shot=teh`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored `vendor/makefun-game.ts` library, unchanged from the kit.

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
