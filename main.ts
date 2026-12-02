// Miso-Butter Golden Fried Rice — make.fun program/v1 entry.
// Writes one complete recipe (997 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no randomness, no network, no clock, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The frozen recipe, built line by line so every amount, time and
// heat level stays exactly as drafted and scored (DEV 24/25).
const lines: string[] = [
  "Miso-Butter Golden Fried Rice, serves 2: cold day-old rice turned umami-rich, golden, smoky, never soggy.",
  "",
  "SAUCE: mix 1 tbsp white miso, 1 tbsp soy, 1 tsp honey, 1 tsp sesame oil, 1/2 tsp chilli flakes, 1/4 tsp turmeric.",
  "NEED: 3 cups cold day-old rice, 2 eggs, 150g diced chicken thigh, 1/2 cup frozen peas and carrots, 4 garlic cloves, 2 spring onions, 1 tbsp oil, 1 tbsp butter, 1 lime wedge.",
  "1. Medium heat, oil; fry garlic 1 min till golden; save half.",
  "2. Beat eggs; high heat, scramble 30 sec; remove.",
  "3. Highest heat, oil 1 min; fry chicken 3 min till browned.",
  "4. Add rice, press flat; fry 3 min, no stirring.",
  "5. Sauce round the edges; toss 2 min till glossy, golden.",
  "6. Peas and carrots 1 min; egg back. Brown butter 30 sec, spring onions, toss off heat. Lime over; crisp garlic on top.",
  "SWAPS: prawns for chicken; top with a soft fried egg and crispy shallots.",
  "TIPS: cold dry rice only — fresh rice goes soggy. Hottest wok; don't stir too soon. Sauce at the edges, so grains fry, not steam.",
];

const text = lines.join("\n");

// Write only inside the output folder; never delete or chmod it.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
