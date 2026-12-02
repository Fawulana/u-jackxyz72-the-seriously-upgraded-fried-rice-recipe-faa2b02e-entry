// Smoky Chilli-Crisp Fried Rice — a complete fried rice recipe written as text.
// Deterministic, offline, stdlib-only. Writes the recipe to /output/entry.txt
// (or $OUTPUT_PATH when set, for local verification). Gate: 1-1000 chars.
// The upgrade: chilli crisp bloomed in oil + kecap manis caramelised on the
// hot wok wall gives smoky heat and wok hei without a restaurant burner.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `SMOKY CHILLI-CRISP FRIED RICE — from 3 cups day-old rice.
SAUCE: 1 tbsp soy, 1 tbsp kecap manis, 1 tsp oyster sauce, 1 tsp sesame oil, 1/2 tsp white pepper.
PROTEIN: 150g chicken thigh, diced. VEG: 1/2 cup peas, 1/2 cup diced carrot. EGG: 2, beaten. AROMATICS: 3 garlic cloves, 1 tbsp ginger, 3 spring onions, 2 tbsp chilli crisp.
1. Wok on HIGH 2 min till smoking, add 1 tbsp oil.
2. Fry chicken 3 min till browned; set aside.
3. Garlic+ginger 30 sec; egg in, scramble 1 min; set aside.
4. Oil+chilli crisp 30 sec; rice in, press flat, sear 2 min undisturbed.
5. Sauce down the hot wok wall, toss 2 min; veg, chicken, egg back in, toss 1 min.
6. Off heat: spring onions, sesame oil.
VARIATIONS: (a) lap cheong+pineapple for chicken; (b) veggie: tofu+edamame, extra chilli crisp.
TIPS: 1) Fridge-cold day-old rice only — warm rice steams and clumps. 2) Wok ripping hot, cook in batches, never crowd it. 3) Sauce down the wok wall, not onto the rice — it caramelises while grains stay dry and smoky.`;

// The gate counts characters: the recipe is 998 chars, inside the 1-1000 range.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe is ${RECIPE.length} chars, outside the 1-1000 gate.`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} chars to ${outPath}`);
