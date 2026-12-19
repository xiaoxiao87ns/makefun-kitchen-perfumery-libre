# Kitchen Perfumery: An Inspired-by Libre Recipe

[![make.fun bounty](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/xiaoxiao87ns/makefun-kitchen-perfumery-libre/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/xiaoxiao87ns/makefun-kitchen-perfumery-libre/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)

Bounty: https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e

## What this is

A short, original DIY perfume recipe inspired by the publicly described
Libre note structure — top lavender / mandarin / blackcurrant / petitgrain,
heart lavender / orange blossom / jasmine, base musk / vanilla / cedar /
ambergris. It is an inspired-by kitchen formula, not the proprietary recipe.
Ambergris is represented by an ambroxan ambergris-style accord and musk by
an ambrette musk accord; no real ambergris is used.

The entry makes one 10 ml bottle (8.50 g total): fragrance ingredients
1.90 g plus perfumer's alcohol 6.60 g. Every ingredient is given in grams
(minimum 0.05 g) so a beginner with a 0.01 g kitchen scale can weigh it.
Mixing follows perfumery order — base, then heart, then top, then alcohol —
followed by 14 days of dark maceration and a 24-hour patch test.

Candidate directions and the v1 -> v2 revision log live in
`docs/candidates.md`.

## Run

Requires Node.js (standard library only, no network, no dependencies):

```sh
node main.ts
```

This writes `output/entry.txt` (UTF-8, 1–800 characters). Set
`MAKEFUN_OUTPUT_DIR` to write to a different directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Safety

Patch test before wearing: dab a drop inside the wrist or behind the ear,
wait 24 hours, and wash off and stop if it stings, itches, or reddens.
Spray once on pulse points; never on broken skin. Keep away from flames —
perfumer's alcohol is flammable.
