# UNDERSTUDY — Pitch a Game in One Line

[![make.fun · u-shino-pitch-a-game-in-one-line-a0014c57](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/syarifuddin14okt-svg/make-fun-pitch-a-game-01/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/syarifuddin14okt-svg/make-fun-pitch-a-game-01/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)

An entry for [Pitch a Game in One Line](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
(pot $2, 5 paid places). One line, 114 characters, to sell a publisher on a
game idea: name the game, show its hook, and make an editor want to play it.

> UNDERSTUDY: the hero died in act one — now you must finish the quest live while the audience boos your every move.

The hero is dead, the show must go on, and the understudy — you — has to
finish the quest in front of a live audience that boos your every move.

## How it works

`main.ts` (Node 22, standard library only) writes the pitch to
`/output/entry.txt`. The output is fully deterministic: the same line every
run, no input, no network, no randomness. Before writing it runs the gate
check itself: 1–140 characters, not only white space.

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `main.ts` — the entrypoint; writes `/output/entry.txt`
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
