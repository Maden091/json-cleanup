[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Maden091/json-cleanup/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Maden091/json-cleanup/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup

Reads a JSON array of objects from `stdin`, deduplicates records by finite numeric `id` (keeping the first occurrence), sorts them in ascending order by `id` using an overflow-safe comparator, and writes the cleaned JSON array to `stdout` with all original fields intact.

## Run

Requires Node.js v22.6+ / v24+ with native TypeScript execution:

```bash
echo '[{"id":3,"name":"c"},{"id":1,"name":"a"},{"id":3,"name":"dup"}]' | node main.ts
```

## Behavior

- Preserves every property on each valid record.
- Skips non-object items, arrays, `null`, or items whose `id` is not a finite number.
- Returns `[]` and exits with code `0` on empty input, malformed JSON, non-array JSON, or unexpected errors.
- Mirrors the output JSON to `$MAKEFUN_OUTPUT_DIR/output.json` (or `/output/output.json` when `/output` exists) on a best-effort basis without failing the run.

## Authorship & License

Written with AI assistance in this workspace session. Licensed under the [MIT License](LICENSE).
