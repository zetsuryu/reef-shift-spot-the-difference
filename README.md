# reef-shift-spot-the-difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zetsuryu/reef-shift-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zetsuryu/reef-shift-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Reef Shift** — a spot-the-difference hunt across four hand-drawn reef scenes:
a coral garden, a kelp forest with a seal pup, a floodlit deep-sea vent station,
and a turtle cove at dusk. Each scene hides 9–10 differences (recolours, vanished
creatures, renumbered signs, moved seahorses…) between two near-identical panels.
Click either picture to mark a find; wrong clicks cost time, combos raise the
score, and you get three pulsing hints, a hold-to-zoom magnifier, a keyboard
reticle hunt, par times, star ratings and synthesized WebAudio chimes.
Pure static files under `game/` — no network, no libraries, all art and sound
generated in code. Entered in make.fun's
[best spot the difference game](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
bounty.

## Run it

```sh
# play: serve the game folder with any static server
python3 -m http.server 8080 --directory game
# then open http://localhost:8080

# hand in: copy game/ + screenshots/ to an output dir and write dossier.json
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Deep-link demos: `?scene=3&found=5&still=1`, `?scene=2&hint=1`, `?scene=4&lens=1`, `?win=1`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
