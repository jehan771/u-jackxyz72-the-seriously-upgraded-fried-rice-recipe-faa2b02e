# Miso-Butter Golden Fried Rice

[![competition](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![rank](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/jehan771/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![reward](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/jehan771/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)

Entry for **The Seriously Upgraded Fried Rice Recipe** (`u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e`). A fresh, blind rebuild: the program writes one complete recipe to `entry.txt` — miso-butter glaze, brown butter and crisp garlic turn cold day-old rice golden, smoky and never soggy.

## The recipe

Miso-Butter Golden Fried Rice, serves 2: cold day-old rice turned umami-rich, golden, smoky, never soggy.

SAUCE: mix 1 tbsp white miso, 1 tbsp soy, 1 tsp honey, 1 tsp sesame oil, 1/2 tsp chilli flakes, 1/4 tsp turmeric.
NEED: 3 cups cold day-old rice, 2 eggs, 150g diced chicken thigh, 1/2 cup frozen peas and carrots, 4 garlic cloves, 2 spring onions, 1 tbsp oil, 1 tbsp butter, 1 lime wedge.
1. Medium heat, oil; fry garlic 1 min till golden; save half.
2. Beat eggs; high heat, scramble 30 sec; remove.
3. Highest heat, oil 1 min; fry chicken 3 min till browned.
4. Add rice, press flat; fry 3 min, no stirring.
5. Sauce round the edges; toss 2 min till glossy, golden.
6. Peas and carrots 1 min; egg back. Brown butter 30 sec, spring onions, toss off heat. Lime over; crisp garlic on top.
SWAPS: prawns for chicken; top with a soft fried egg and crispy shallots.
TIPS: cold dry rice only — fresh rice goes soggy. Hottest wok; don't stir too soon. Sauce at the edges, so grains fry, not steam.

## How to run

```sh
node main.ts
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (default `/output`). Node 22, stdlib only, deterministic — two runs produce byte-identical output.

## DEV iteration scores (self-scored on the published rubric, 0–5 per criterion, /25)

| Version | Chars | Exact amounts | Flavour | Inventiveness | Clarity | Variations + tips | Total | Note |
|---|---|---|---|---|---|---|---|---|
| v1 | 1149 | 5 | 5 | 4 | 5 | 5 | 24 | Over the 1000-char gate — invalid |
| v2 | 1053 | 5 | 4 | 4 | 5 | 5 | 23 | Still over the gate |
| v3 | 1042 | 5 | 4 | 4 | 5 | 5 | 23 | Still over the gate |
| v4 | 992 | 5 | 4 | 4 | 5 | 5 | 23 | First valid length |
| **v5 (frozen)** | **997** | **5** | **5** | **4** | **5** | **5** | **24** | **Best valid; "umami-rich" lifts flavour** |
| v6 | 1009 | 5 | 5 | 4 | 5 | 5 | 24 | Over the gate again — no gain |
| v7 | 997 | 5 | 5 | 4 | 4 | 5 | 23 | "Nutty brown butter" adds nothing; clarity dips — no gain |

Frozen at v5: two consecutive iterations (v6, v7) did not improve on it.
