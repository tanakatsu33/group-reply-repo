import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the ruling, dinner plan, and penalty in their original order.
const entry = [
  "Ruling from the group-chat court: everyone is right,",
  "dinner is Thursday 7 p.m.,",
  "and the next person to type 'per my last message' buys it.",
].join(" ");

// Reject Unicode line separators as well as CR and LF.
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
if (entry.length < 1 || entry.length > 280) {
  throw new Error("Entry must contain 1–280 characters.");
}
if (entry.trim().split(/\s+/u).length > 25) {
  throw new Error("Entry must contain no more than 25 words.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
