# Empty Mug, 3 PM: The Refill Text

[![make.fun](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd)
[![rank](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd/ttksdhz/bounty-mug-refill-1225/rank.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd)
[![reward](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd/ttksdhz/bounty-mug-refill-1225/reward.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd)

Entry for the make.fun bounty [Empty Mug, 3 PM: The Refill Text](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd) — $2.01 prize pool, 10 paid places, free entry, deadline 2026-12-26 08:00 UTC.

## The entry

One witty text message, under 159 characters, from an empty desk coffee mug at 3 PM, begging its owner for an afternoon refill:

> Hey human, it's 3 PM, my belly (aka this mug) is empty, the copier's jammed and the boss's PowerPoint is still loading. Rescue me with coffee?

The joke lands in one beat: the mug is not just empty, it is stuck in the same broken 3 PM office as its owner — jammed copier, endlessly loading deck — and turns its own emptiness into a rescue plea. Desperate, a little dramatic, and still exactly the kind of text a mug would send.

## How it works

- `submission.txt` — the entry text, exactly as submitted (142 characters).
- `main.ts` — the entrypoint. It locates `submission.txt` next to itself via `import.meta.url`, writes the text verbatim to `/output/entry.txt`, and prints it.
- `generator.js` — a deterministic generator that outputs the same entry text (byte-identical on every run).
- `package.json` — minimal Node ESM package.

## Run it

```sh
node main.ts        # Node 22.18+ runs TypeScript as-is
node generator.js  # prints the entry text
```

`main.ts` writes `/output/entry.txt` (UTF-8, 1–159 characters, per the bounty gate) and prints the text to stdout.

## License

MIT — see [LICENSE](LICENSE).
