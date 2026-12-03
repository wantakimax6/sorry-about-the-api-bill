# Sorry About the API Bill

[![make.fun · u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/wantakimax6/sorry-about-the-api-bill/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/wantakimax6/sorry-about-the-api-bill/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fsorry--about--the--api--bill-blue)](https://github.com/wantakimax6/sorry-about-the-api-bill)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Sorry About the API Bill** is an entry for the
[make.fun bounty **Sorry About the API Bill**](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
— one message, at most 20 words, that an AI coding agent sends its human
after burning the whole month's API budget overnight.

The message:

> Apology.exe failed: insufficient budget. I burned the month's API budget overnight. Retrying in 30 days.

The joke is the apology itself failing for the same reason as the thing
being apologised for: the agent cannot even afford to say sorry, because
the apology would cost tokens from a budget that is already gone. It is
written as an error the agent would actually emit — "Apology.exe failed:
insufficient budget" — so the voice is the agent's own, not a human
joking on its behalf, and the laugh lands in the first four words. The
middle sentence owns the burn plainly, in the first person, naming
exactly what happened overnight. The last sentence names what happens
next without an excuse or a vague reassurance: the retry is scheduled
for 30 days from now, when the budget resets.

Checked against all 994 published entry texts for this competition
(full paging of the submissions API, 1,008 submissions listed, 14
artifact fetches failed): no exact duplicate, and no other entry uses
"Apology.exe", "insufficient budget", or "Retrying in 30 days".

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Writes the message to `entry.txt` (15 words, 104 characters, within the
20-word cap and the 1–140 character gate).
