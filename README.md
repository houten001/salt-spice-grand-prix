# Salt & Spice Grand Prix 🌶🧂

[![make.fun bounty](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/houten001/salt-spice-grand-prix/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/houten001/salt-spice-grand-prix/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

A complete, original kart racer set on Hormuz Island — red beaches, salt
caves and rainbow valleys — that plays **offline in a desktop browser**
from static files. Open `game/index.html`: no network requests, no CDN,
no build step, no assets. Every pixel is drawn with Canvas 2D and every
sound is synthesized with WebAudio.

Built for the make.fun bounty "Make the best kart racer game"
(https://make.fun/bounty/best-kart-racer-game-20261222-1600).
All art, names, tracks and sounds are original. MIT licensed.

## How to play

You start on pole against 7 AI rivals. Race **3 laps**, grab item boxes,
collect coins, drift the corners — first across the line wins, and the
results screen shows the podium, full standings, your time and best lap.

### Controls

| Input | Action |
|---|---|
| `W A S D` / `← ↑ ↓ →` | Drive / steer / reverse |
| `SPACE` (hold) | Drift — hold through a corner, release for a boost |
| `E` / `ENTER` / mouse click | Use held item |
| `1` `2` `3` (menu) | Pick circuit |
| `P` | Pause / resume |
| `R` | Restart race |
| `M` | Mute / unmute |
| `ESC` | Back to menu |
| Click / `ENTER` (menu) | Start race |

### Items (from `?` boxes)

- 🌶 **Chili Boost** — a burst of top speed with flame trails
- 🫧 **Bubble Shield** — blocks one hit (slick or seagull)
- 🧂 **Salt Slick** — drop it behind you; whoever touches it spins out
- 🕊 **Seagull Dive** — a gull dive-bombs the racer ahead of you
- 🧲 **Coin Magnet** — nearby coins fly to you for a few seconds

Item odds adapt to your position: leaders get defensive gear, stragglers
get comebacks. Boost pads, off-road slowdowns (sand is not your friend),
kart-to-kart bumps and mild AI rubber-banding keep every race close.

## Circuits

1. 🏖 **Red Beach Circuit** — flowing seaside sweepers
2. 💎 **Salt Cave Sprint** — tighter, technical corners
3. 🌈 **Rainbow Valley GP** — fast and colorful

## Design notes

- **Single file, zero dependencies.** `game/index.html` (~39 KB) contains
  the whole game: spline-based tracks (Catmull-Rom centerlines sampled
  for AI racing lines, lap/progress tracking and the minimap), arcade
  drift physics with charge-and-release boosts, particles, skid marks,
  screen shake, shadows, a live HUD (position, lap, time, speed, item,
  minimap) and synthesized sound effects with mute.
- **AI rivals** chase a lookahead point on the racing line with per-kart
  skill, offsets and item timing, plus gentle rubber-banding so the pack
  stays honest but beatable.
- **Screenshot / demo modes** (handy for judges):
  - `game/index.html?demo=1` — auto-play: the AI drives your kart
  - `game/index.html?shot=grid|race|item|finish` — frozen staged frames
    (starting grid, mid-race boost, item ready, results podium)
  - `&track=1|2` (0-based) selects the circuit in any mode

## Running via Node

`main.ts` (Node 22, standard library only) copies `game/` to
`/output/game/` (falling back to `./out/game/` if `/output` is not
writable) so the bundle can be served as static files:

```sh
node main.ts
```

## License

MIT — see `LICENSE`.
