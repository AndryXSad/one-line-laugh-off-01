# The One-Line Laugh-Off

[![make.fun](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![rank](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/AndryXSad/one-line-laugh-off-01/rank.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![reward](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/AndryXSad/one-line-laugh-off-01/reward.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)

One offline Node 22 program (`main.ts`, no dependencies) that writes a single
funny line to `/output/entry.txt`. The line is a fixed, curated one-liner
(93 characters), chosen against the judge brief: a real twist, tight, fresh,
and landing on the first read.

Run it:

```sh
node main.ts
```

It writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`),
validates it is 1–200 characters and a single line, and exits 0. Two runs
produce byte-identical output.
