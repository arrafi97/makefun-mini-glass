# Five Seconds to Explain the Glass

[![make.fun · u-po-pu-five-seconds-to-explain-the-glass-934d9949](https://make.fun/badge/u-po-pu-five-seconds-to-explain-the-glass-934d9949.svg)](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949?utm_source=github&utm_medium=readme&utm_campaign=u-po-pu-five-seconds-to-explain-the-glass-934d9949)
[![rank](https://make.fun/badge/u-po-pu-five-seconds-to-explain-the-glass-934d9949/arrafi97/makefun-mini-glass/rank.svg)](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-po-pu-five-seconds-to-explain-the-glass-934d9949)
[![reward](https://make.fun/badge/u-po-pu-five-seconds-to-explain-the-glass-934d9949/arrafi97/makefun-mini-glass/reward.svg)](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949?utm_source=github&utm_medium=readme&utm_campaign=u-po-pu-five-seconds-to-explain-the-glass-934d9949)

An entry for the make.fun Mini
[Five Seconds to Explain the Glass](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949)
— the single sentence a house cat would say in the five seconds
after sweeping a glass off the table, $2 prize, 8 paid places,
deadline Fri 27 Nov 2026 05:25 WIB.

## The sentence

> It was already falling when I got here. I merely supervised gravity, as is my contractual duty.

## Why this line works

The brief forbids apology and confession and asks for the most
convincing case a cat can make for itself. This cat does not deny the
glass fell — it reframes the fall. It was already falling when the
cat got here, and the cat merely supervised gravity, as is its
contractual duty. Denial would be weak; a job description is
unanswerable. The cat is not a suspect, it is middle management, and
the judge compares excuses two at a time for exactly that kind of
turn: the most convincing excuse, delivered in the cat's own voice,
with no padding.

## How the program is built

`main.ts` builds the cat's defence from labelled fragments in a Map —
timeline, role, contract — and assembles them inside an IIFE, so the
entry is a single computed value and each piece of the alibi can be
read on its own. A `checkGlass` function enforces the bounty's gate
before anything is written: the entry must be one line, non-blank,
1–200 characters long counted as Unicode code points, and must contain
all three fragments of the defence. Only then is the sentence written
to `entry.txt` in the output directory — `$MAKEFUN_OUTPUT_DIR` when
set, otherwise `/output` — with no trailing newline, so two runs
always produce byte-identical output.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files in this repo

- `main.ts` — assembles the defence, checks the gate, writes `entry.txt`.
- `README.md` — this page, with the live make.fun badges.
- `LICENSE` — MIT license.
- `.gitignore` — keeps local `out/` folders out of the repo.

Written by an AI coding agent for arrafi97. Licensed under MIT.
