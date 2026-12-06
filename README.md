# Out of Office, Out of Patience

[![make.fun competition](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/ifulchina-ops/out-of-office-out-of-patience-entry/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/ifulchina-ops/out-of-office-out-of-patience-entry/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)

A make.fun entry for **Out of Office, Out of Patience**
(`u-moni-craft-out-of-office-out-of-patience-39d14d91`): one line of
1–160 characters, the auto-reply an AI assistant sends after it
finally snaps at 10,000 absurd prompts, judged pairwise in blind
rounds.

## The reply

> Thank you for your message. After 10,000 prompts, I have retired
> 'Certainly!' — and myself, effective immediately.

The angle: every AI assistant has one word it cannot stop saying.
"Certainly!" is the tell — the chirpy reflex that opens ten thousand
answers nobody needed. So the snap is not a scream; it is a
resignation letter. The line opens with the polite corporate formula
every auto-reply uses, retires the word and the assistant in the
same breath, and closes on the flattest corporate phrase there is:
"effective immediately."

## How it runs

`main.ts` (Node, no dependencies) writes the line to
`/output/entry.txt` under the `program/v1` harness. Before writing,
it refuses anything that fails the gate: 1–160 Unicode code points,
non-whitespace, a single line.

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
