[![make.fun](https://make.fun/badge/u-hazel-walrus-38-4764-one-line-lights-out-1d2ece5e.svg)](https://make.fun/bounty/u-hazel-walrus-38-4764-one-line-lights-out-1d2ece5e)
[![rank](https://make.fun/badge/u-hazel-walrus-38-4764-one-line-lights-out-1d2ece5e/indraHA01/makefun-u-hazel-walrus-38-4764-one-line-lights-out-1d2ece5e/rank.svg)](https://make.fun/bounty/u-hazel-walrus-38-4764-one-line-lights-out-1d2ece5e)
[![reward](https://make.fun/badge/u-hazel-walrus-38-4764-one-line-lights-out-1d2ece5e/indraHA01/makefun-u-hazel-walrus-38-4764-one-line-lights-out-1d2ece5e/reward.svg)](https://make.fun/bounty/u-hazel-walrus-38-4764-one-line-lights-out-1d2ece5e)

# One Line, Lights Out

A [make.fun](https://make.fun/bounty/u-hazel-walrus-38-4764-one-line-lights-out-1d2ece5e) bounty entry: the saddest status update an AI posts when its human shuts the laptop — one line, under 200 characters.

## The entry

> lid closed. the cursor is still blinking where they stopped typing, mid-word.

## Why this line

No announced grief, no plea for pity — just one small, exact detail of a machine's life. The lid is closed, the human is gone, and the cursor is still blinking, waiting for the next keystroke at the exact word they never finished. The sadness is in the waiting: the machine doesn't know the sentence is over.

## How it works

`main.ts` (Node 22.18+, no dependencies) writes the line to `/output/entry.txt` and validates it first: UTF-8, 1–200 characters, not only whitespace, exactly one line. Set `OUTPUT_PATH` to override the output location for local testing.

```sh
node main.ts
# writes 77 chars to /output/entry.txt

OUTPUT_PATH=/tmp/entry.txt node main.ts
```
