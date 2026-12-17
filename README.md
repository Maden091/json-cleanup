[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Maden091/json-cleanup/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Maden091/json-cleanup/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup Sprint

A zero-dependency Node.js 22+ TypeScript CLI that reads a JSON array of objects from `stdin`, keeps the first record for each numeric `id`, sorts the remaining records by ascending numeric `id`, and writes the resulting JSON array to `stdout` with all fields preserved.

## Requirements

- Node.js 22+ (native TypeScript execution, standard library only)

## Usage

```bash
node main.ts < input.json
```

## Example

Input (`stdin`):

```json
[
  {"id": 10, "name": "ten-first", "meta": {"tags": ["a", "b"]}},
  {"id": -2, "name": "neg-two"},
  {"id": 10, "name": "ten-duplicate", "extra": true},
  {"id": -10, "name": "neg-ten"}
]
```

Output (`stdout`):

```json
[{"id":-10,"name":"neg-ten"},{"id":-2,"name":"neg-two"},{"id":10,"name":"ten-first","meta":{"tags":["a","b"]}}]
```

## Notes

- Reads only from `stdin` and writes only to `stdout` (no filesystem access or working directory assumptions).
- Deduplication runs in $O(n)$ using a `Map` (`has` check to retain the first occurrence) and sorting runs in $O(n \log n)$ with numeric comparison.
- Authored with AI assistance (Antigravity / Gemini) for the JSON Cleanup Sprint.

## License

MIT — see [LICENSE](./LICENSE).
