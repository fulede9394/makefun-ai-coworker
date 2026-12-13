// Drops the coworker one-liner where the grader collects it.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const desk = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 120,
  quip:
    "My AI coworker does in 4 seconds what takes me all day: confidently citing a meeting that never happened.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("quip must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("quip must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`quip exceeds ${cap} characters`);
  return trimmed;
}

async function clockOut(): Promise<void> {
  const text = validate(desk.quip, desk.cap);
  await mkdir(desk.outDir, { recursive: true });
  await writeFile(join(desk.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await clockOut();
