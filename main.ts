import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Christmas Day 2026 BTC call, built from the 7 Dec 2026 tape:
// BTC $47,434.39 (MEXC, 7 Dec 19:19 WIB), bouncing from $43,548.89,
// session high $48,766.96, old supply zone $50,900-$51,300 overhead.
// The gate allows 1-800 characters, so the analysis is kept tight:
// where BTC stands, the drivers that matter, one headline call with a
// range and confidence, and the closes that would prove it wrong.
const lines = [
  "BTC $47,434 on 7 Dec is a relief bounce, not a reversal: +8.9% off $43,549, capped at $48,767, still below $50,900-$51,300 supply.",
  "Over the next 18 days support is mechanical: leveraged longs were flushed, short-covering can persist, issuance is only ~450 BTC/day, and dip-buying meets thin supply.",
  "Resistance is layered: first $48,767, then trapped buyers at $50,900-$51,300 selling into strength, while Christmas books thin and stop-runs exaggerate moves both ways.",
  "Base case: a choppy grind higher, not a breakout. Reclaim $48,767 and $50,900 opens; clearing $51,300 needs sustained spot demand I won't assume.",
  "Call: BTC $49,800 on Christmas Day 2026, range $45,500-$52,500, 55% confidence.",
  "Wrong if: daily close under $43,549 (new leg down) or over $51,300 (squeeze to $54,000).",
];

const text = lines.join(" ");

if (text.length < 1 || text.length > 800 || !text.trim()) {
  throw new Error(`entry must be 1-800 characters, got ${text.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
console.log(text);
console.log(`(${text.length} characters)`);
