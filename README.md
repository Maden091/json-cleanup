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
