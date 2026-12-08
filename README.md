[![make.fun](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/wenwijaya/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/rank.svg)](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/wenwijaya/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/reward.svg)](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

# MICROWAVE ($HEAT) — One-Line Memecoin Pitch

An entry for the [make.fun](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45) "One-Line Memecoin Pitch" bounty: invent a memecoin that does not exist and sell it in a single funny sentence.

## The pitch

> MICROWAVE ($HEAT) heats your portfolio in 30 seconds, beeps three times, and is still cold in the middle.

The name and the pitch need each other. A microwave's whole job is heating fast, and its whole flaw is leaving the middle cold — so the "performance claim" (30 seconds, three beeps) is real microwave behaviour, delivered with a straight face, and the punchline is the same appliance admitting it never actually finished the job. One beat, on the first read.

## How it works

`main.ts` writes the pitch to `entry.txt` in the output directory:

```sh
node main.ts
# writes output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set)
```

No dependencies, no network, no secrets. Runs on Node 22.18+ (TypeScript runs as-is).

## Files

- `main.ts` — the submission program: writes the one-line pitch to `entry.txt`
- `.makefun/freshness.json` — make.fun anchor proving the repository was created after the bounty opened

## License

MIT — see [LICENSE](LICENSE).
