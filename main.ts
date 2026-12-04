// Bitcoin Prediction Price Tomorrow — support/resistance forecast
// (u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe).
//
// The entry is one short text: a specific Bitcoin price in US dollars for
// the close of 6 December 2026 (the day after entries close), plus a
// sentence or two of reasoning. This program writes that text to
// /output/entry.txt, where the sealed scorer reads it (gate: UTF-8 text,
// 1 to 280 characters, not only whitespace).
//
// The forecast is a support/resistance read of the tape as of 5 Dec 2026:
//
//   * The tape: BTC closed 1 Dec at $59,696 and 2 Dec at $58,935, then
//     flushed on 3 Dec to a $50,855 low and a $52,853 close (-10.3% on the
//     day), and broke below $50,000 on 4 Dec to a $48,900 low. Two-day
//     drawdown from the 1 Dec close: about -17%.
//   * Support: $48,900 (the 4 Dec low, the floor of the flush) with the
//     $50,000 round number just above it. A level that stopped a
//     capitulation-volume selloff ($85B of 24h volume) on its first test
//     is a real shelf, not a line drawn after the fact.
//   * Resistance: $52,853 (the 3 Dec close). That is where the first
//     recovery attempt already stalled, and it sits almost exactly on the
//     38.2% retracement of the $59,696 -> $48,900 flush ($53,024), so two
//     independent readings point at the same ceiling.
//   * The call: the shelf holds on its second test, the deeply oversold
//     bounce runs, and it stalls just under that first resistance. Hence
//     $52,400 — between the 23.6% retracement ($51,448) and the 3 Dec
//     close, a partial retracement of the flush rather than a full
//     reversal. The weekend tape is thin, so a grind higher into the
//     resistance, not a rip through it, is the base case.
//   * Invalidation: a daily close under $48,900 breaks the shelf and
//     opens the next air pocket toward $45,000. That is the line that
//     proves this call wrong.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORECAST =
  "Bitcoin closes 6 December at $52,400. " +
  "The -17% flush found its floor at $48,900; that shelf plus $50,000 holds, " +
  "and the oversold bounce stalls at first resistance — the 3 Dec close of " +
  "$52,853. Wrong if BTC closes under $48,900, which opens $45,000.";

const LEVELS = {
  supportLow: 48900, // 4 Dec low — floor of the flush
  supportRound: 50000, // psychological level
  resistanceFirst: 52853, // 3 Dec close — first recovery stalled here
  flushHigh: 59696, // 1 Dec close — start of the flush
  retracement236: 51448, // 23.6% retracement of the flush
  retracement382: 53024, // 38.2% retracement of the flush
  invalidation: 48900, // daily close under this breaks the shelf
  nextDownside: 45000, // next air pocket if the shelf breaks
  prediction: 52400, // between the 23.6% retracement and first resistance
};

function main(): void {
  // The forecast must sit between the retracement floor and first
  // resistance: a bounce that stalls, not a breakout and not a breakdown.
  if (!(LEVELS.prediction > LEVELS.retracement236)) {
    throw new Error("prediction must clear the 23.6% retracement");
  }
  if (!(LEVELS.prediction < LEVELS.resistanceFirst)) {
    throw new Error("prediction must stall under first resistance");
  }
  if (FORECAST.length < 1 || FORECAST.length > 280) {
    throw new Error(`forecast is ${FORECAST.length} chars, gate needs 1-280`);
  }

  // The harness reads /output/entry.txt. Keep a local copy next to the
  // source too, so the forecast is readable in the repo itself.
  const here = dirname(fileURLToPath(import.meta.url));
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", FORECAST, "utf8");
  writeFileSync(join(here, "entry.txt"), FORECAST + "\n", "utf8");
  // Read the sealed output back and prove it passes the gate itself:
  // UTF-8 text, 1 to 280 characters, not only whitespace.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== FORECAST) throw new Error("written entry differs from forecast");
  if (written.trim().length === 0) throw new Error("entry is only whitespace");
  console.log(`wrote /output/entry.txt (${FORECAST.length} chars)`);
  console.log(`prediction: $${LEVELS.prediction.toLocaleString("en-US")} for the 6 Dec 2026 close`);
}

main();
