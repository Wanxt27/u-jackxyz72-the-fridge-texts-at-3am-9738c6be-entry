// The Fridge Texts at 3AM — make.fun entry
// Node stdlib only. Writes one fridge text message to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "3am. you ate the last slice standing up so it \"didn't count.\" it counted. I counted.";

function checkMessage(message: string): number {
  const count = [...message].length;
  if (count < 1 || count > 160) {
    throw new Error(`message must be 1-160 characters, got ${count}`);
  }
  if (message.trim().length === 0) {
    throw new Error("message must not be only whitespace");
  }
  if (message.includes("\n") || message.includes("\r")) {
    throw new Error("message must be a single line");
  }
  if (message !== message.trim()) {
    throw new Error("message must not have leading or trailing whitespace");
  }
  if (message.includes("\t") || message.includes("  ")) {
    throw new Error("message must not contain tabs or double spaces");
  }
  for (const ch of message) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error("message must not contain control characters");
    }
  }
  return count;
}

const count = checkMessage(MESSAGE);
const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), MESSAGE + "\n", "utf8");

console.log(`Wrote ${count} characters to ${join(outputDir, "entry.txt")}`);
