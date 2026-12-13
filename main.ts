// Taste of Home: One Line, One Trick
// Writes a single home-recipe line to /output/entry.txt.
// The trick: eggs first, out, then tomatoes in the same eggy oil.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const dish = "Mum's tomato-egg noodles";
const trick =
  "scramble eggs in smoking oil till lacy and crisp, lift out, " +
  "then bubble tomatoes in that eggy oil with a pinch of sugar";
const punchline = "Dad calls it washing the pan with dinner";

const line = `${dish}: ${trick} — ${punchline}.`;

// Gate is 1-200 UTF-8 characters, one line; fail loudly rather than
// silently ship an entry the scorer would refuse.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line + "\n", "utf8");
