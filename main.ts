import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "Morning! I've watched you sleep for six hours like a tiny nightclub bouncer, and congratulations — you're on the list.";

// Self-check against the entry gate before writing anything:
// one line, 1-140 characters, ending with a period.
const charCount = [...line].length;
if (charCount < 1 || charCount > 140 || !line.endsWith(".") || line.includes("\n")) {
  throw new Error(`Entry line fails the gate (${charCount} characters)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The output directory may be owned by the grader; that is fine.
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
