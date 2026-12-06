// One-Sentence Moon Restaurant Review
// Writes a single sentence (<= 240 chars) reviewing the Moon as a restaurant,
// in the voice of a diner who has just eaten there, to /output/entry.txt.
// Deterministic: no network, no randomness, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// FINAL: "listed ... as a side dish" makes the oxygen charge a menu item —
// drier, more restaurant-specific, and the punchline lands on the last words.
const ENTRY =
  "Two stars: the Earthrise view is superb, but my soup spent dinner slowly orbiting the bowl and the bill listed the air I breathed while waiting for it to land as a side dish.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
