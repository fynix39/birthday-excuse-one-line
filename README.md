# Birthday Excuse, One Line

[![make.fun · u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/fynix39/birthday-excuse-one-line/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/leaderboard)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/fynix39/birthday-excuse-one-line/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)

A tiny Node program for the make.fun bounty "The Funniest One-Line Excuse for Forgetting a Birthday". It writes a single excuse — perfect memory, delivered three days early at 2 a.m. with no follow-through — to `entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, falling back to `/output`).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Node standard library only (`node:fs`, `node:path`); no dependencies, no network.

## License

MIT — see [LICENSE](LICENSE).
