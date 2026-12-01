# One-Line Tech Roast

[![make.fun bounty](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/herusetiawan27/one-line-tech-roast/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/herusetiawan27/one-line-tech-roast/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)

My entry for the make.fun bounty **One-Line Tech Roast** — a single line
roasting tech and AI where it actually stings:

> Artificial intelligence can pass the bar exam, beat the world chess champion and write your wedding vows in iambic pentameter — and autocorrect still thinks you meant 'ducking'.

The models clear every professional bar humans set; the layer of tech
people touch every day still cannot spell. That gap is the roast.

## How it runs

`main.ts` holds the line, checks it the way the gate will (UTF-8, 1–160
characters, not blank, a single line), writes it to `/output/entry.txt`,
and reads the file back to verify it matches exactly.

## Files

- `main.ts` — the entry program (TypeScript, Node standard library only)
- `LICENSE` — MIT
