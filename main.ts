// Miso-Butter Golden Fried Rice — writes the frozen recipe to entry.txt.
// Deterministic: no network, no randomness, no clock. Stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "MISO-BUTTER GOLDEN FRIED RICE (serves 2)",
  "Sauce: 1 tbsp white miso, 1 tbsp soy, 1 tsp honey, 1 tsp sesame oil, 1/2 tsp chilli flakes, 1/4 tsp turmeric. Mix.",
  "You need: 3 cups cold day-old rice, 2 eggs, 150g diced chicken thigh, 1/2 cup frozen peas and carrots, 4 garlic cloves, 2 spring onions, 1 tbsp oil, 1 tbsp butter, 1 lime wedge.",
  "1. Oil on medium heat; fry sliced garlic 1 min until golden, scoop half out for topping. 2. Beat eggs; fry 30 sec on high heat, scramble, remove. 3. Oil on highest heat 1 min; chicken 3 min until browned. 4. Rice in, press flat, fry 3 min untouched. 5. Sauce around the edges, toss 2 min until glossy. 6. Peas and carrots 1 min, egg back, brown the butter 30 sec, spring onions, toss off heat. Squeeze lime, top with the crisp garlic.",
  "Vary: swap chicken for prawns, or top with a soft fried egg and crispy shallots.",
  "Tips: cold dry rice only; hottest wok, don't stir too soon; sauce at the edges so grains fry, not steam.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE + "\n", "utf8");
