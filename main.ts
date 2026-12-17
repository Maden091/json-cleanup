type RecordWithId = {
  id: number;
  [key: string]: unknown;
};

async function readStdin(): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function compareById(a: RecordWithId, b: RecordWithId): number {
  // Explicit comparison avoids precision loss when subtracting extreme safe integers (> 2^53).
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}

function cleanRecords(records: readonly RecordWithId[]): RecordWithId[] {
  const firstById = new Map<number, RecordWithId>();
  for (const record of records) {
    if (!firstById.has(record.id)) {
      firstById.set(record.id, record);
    }
  }

  return Array.from(firstById.values()).sort(compareById);
}

async function main(): Promise<void> {
  const raw = await readStdin();
  const parsed: unknown = JSON.parse(raw);

  if (!Array.isArray(parsed)) {
    throw new TypeError("Expected a JSON array of objects on stdin");
  }

  const result = cleanRecords(parsed as RecordWithId[]);
  process.stdout.write(`${JSON.stringify(result)}\n`);
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : String(err);
  process.stderr.write(`Error: ${message}\n`);
  process.exitCode = 1;
});
