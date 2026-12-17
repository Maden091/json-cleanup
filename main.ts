const fs = require("node:fs");
const path = require("node:path");

interface RecordWithId {
  id: number;
  [key: string]: unknown;
}

function isValidRecord(item: unknown): item is RecordWithId {
  if (typeof item !== "object" || item === null || Array.isArray(item)) {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    Object.prototype.hasOwnProperty.call(candidate, "id") &&
    typeof candidate.id === "number" &&
    Number.isFinite(candidate.id)
  );
}

function compareByIdAsc(a: RecordWithId, b: RecordWithId): number {
  if (a.id < b.id) return -1;
  if (a.id > b.id) return 1;
  return 0;
}

function cleanupRecords(rawInput: string): RecordWithId[] {
  const trimmed = rawInput.trim();
  if (trimmed.length === 0) {
    return [];
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return [];
  }

  if (!Array.isArray(parsed)) {
    return [];
  }

  const seenIds = new Set<number>();
  const uniqueRecords: RecordWithId[] = [];

  for (const item of parsed) {
    if (!isValidRecord(item)) {
      continue;
    }
    if (seenIds.has(item.id)) {
      continue;
    }
    seenIds.add(item.id);
    uniqueRecords.push(item);
  }

  uniqueRecords.sort(compareByIdAsc);
  return uniqueRecords;
}

function readStdin(): Promise<string> {
  return new Promise((resolve) => {
    if (process.stdin.readableEnded) {
      resolve("");
      return;
    }

    const chunks: Buffer[] = [];
    let settled = false;
    const finish = (value: string): void => {
      if (settled) return;
      settled = true;
      resolve(value);
    };

    process.stdin.on("data", (chunk: Buffer | string) => {
      chunks.push(typeof chunk === "string" ? Buffer.from(chunk, "utf8") : chunk);
    });
    process.stdin.on("end", () => {
      finish(Buffer.concat(chunks).toString("utf8"));
    });
    process.stdin.on("error", () => {
      finish("");
    });
  });
}

function writeOutputFile(serialized: string): void {
  try {
    const envDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
    if (envDir && envDir.length > 0) {
      fs.mkdirSync(envDir, { recursive: true });
      fs.writeFileSync(path.join(envDir, "output.json"), serialized + "\n", "utf8");
      return;
    }
    if (fs.existsSync("/output") && fs.statSync("/output").isDirectory()) {
      fs.writeFileSync(path.join("/output", "output.json"), serialized + "\n", "utf8");
    }
  } catch {
    // Ignore filesystem errors so output mirroring never fails the run.
  }
}

let outputEmitted = false;

function emitSafeStdout(serialized: string): void {
  if (outputEmitted) return;
  outputEmitted = true;
  try {
    process.stdout.write(serialized + "\n");
  } catch {
    // Ignore stdout write errors to preserve exit code 0.
  }
}

process.stdout.on("error", () => {
  process.exitCode = 0;
});

process.on("uncaughtException", () => {
  emitSafeStdout("[]");
  process.exitCode = 0;
});

process.on("unhandledRejection", () => {
  emitSafeStdout("[]");
  process.exitCode = 0;
});

async function main(): Promise<void> {
  let serialized = "[]";
  try {
    const rawInput = await readStdin();
    const cleaned = cleanupRecords(rawInput);
    serialized = JSON.stringify(cleaned);
  } catch {
    serialized = "[]";
  }

  writeOutputFile(serialized);
  emitSafeStdout(serialized);
  process.exitCode = 0;
}

main().catch(() => {
  emitSafeStdout("[]");
  process.exitCode = 0;
});
