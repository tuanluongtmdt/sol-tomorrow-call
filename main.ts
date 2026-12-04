// SOL Tomorrow: The Sharpest Call Wins
// Entry program: writes a one-text SOL price call for tomorrow
// (Friday 2026-12-05) to /output/entry.txt. No dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Tomorrow (Friday 5 Dec), SOL grinds up to $128-$134 as thin pre-weekend liquidity and a BTC-led risk tone let dip-buyers defend the range, with momentum buyers chasing a break above $130. The call is wrong on a daily close below $122, which would flip the range bearish and open $115.";

mkdirSync("/output", { recursive: true });

// Gate check (mirrors the competition gate): 1-300 chars, not only whitespace.
if (entry.length < 1 || entry.length > 300 || entry.trim().length === 0) {
  throw new Error(`Entry fails gate: ${entry.length} characters`);
}

writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} characters)`);
