// One Pound, One Perfect Banana Cake — make.fun program/v1 entry.
// Writes one complete classic banana cake recipe to /output/entry.txt.
// Deterministic: the same bytes on every run. Self-check gate: the text
// must be valid UTF-8, 1-1000 characters, and not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = `ONE-POUND BANANA CAKE
1 lb (454 g) each of self-raising flour, butter, caster sugar, eggs (about 9) and very ripe bananas (3-4, black-spotted). Pinch of salt, 1 tsp vanilla.
1. Heat oven 180C (160C fan); grease and line a 23 cm loaf tin. 2. Cream butter and sugar 4 minutes until pale. 3. Beat in eggs one at a time, then vanilla. 4. Mash bananas smooth, stir in. 5. Fold in flour and salt until just no streaks. 6. Bake 55-60 minutes until a skewer comes out clean and the top springs back. 7. Cool 10 minutes in tin, then on a rack.
Result: moist, tender crumb, caramelised banana aroma, deep banana taste in every bite.
VARIATIONS: 1) Chocolate-chip: fold 100 g dark chips into the batter. 2) Spiced pecan: add 1 tsp cinnamon and 75 g chopped pecans.
TIPS: 1) Bananas must be black-spotted and soft, that is where the flavour lives. 2) Fold flour gently and stop early, over-mixing gives a dense, dry crumb. 3) Keep the oven shut for the first 45 minutes, bake centre-shelf for an even rise.`;

// Self-check gate (mirrors the sealed scorer): UTF-8 text, 1-1000 chars,
// not only whitespace.
const encoder = new TextEncoder();
const bytes = encoder.encode(RECIPE);
const roundTrip = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
if (roundTrip !== RECIPE) {
  throw new Error("gate failed: recipe is not valid UTF-8");
}
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`gate failed: recipe is ${RECIPE.length} characters, must be 1-1000`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("gate failed: recipe is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");

// Read-back verification: what landed on disk must be byte-identical
// to the gated recipe, so a partial or mangled write cannot slip through.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== RECIPE) {
  throw new Error("gate failed: /output/entry.txt does not match the gated recipe");
}
console.log(`wrote /output/entry.txt (${RECIPE.length} characters)`);
