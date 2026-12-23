// SPDX-License-Identifier: MIT
// Santal 33 at the Kitchen Table — make.fun entry.
// Writes one beginner perfume recipe (<=1000 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe = `Santal 33-Inspired Kitchen-Table Perfume (100g batch)
Weigh: perfumer's alcohol 78g; sandalwood oil 8g; cedarwood oil 4g; ambrox 10% in DPG 3g; iris/orris accord 2g; violet accord 1.5g; leather accord 1.5g; cardamom oil 1g; papyrus/cypriol accord 1g. Total 100g.
Mix: Use a 0.01g scale and label the bottle with the date. Put alcohol in a clean glass bottle. Stir in ambrox, iris, violet, leather and papyrus accords until dissolved, then add sandalwood, cedarwood and cardamom. Cap tightly and shake 1 minute.
Macerate/cure: Store dark and cool 14 days, shaking gently daily for the first week. Rest another 7-14 days for a rounder woody-leather drydown; filter through a coffee filter only if cloudy, then bottle.
Use safely: Patch-test a drop on the inner elbow and wait 24 hours before wearing; stop if redness, itching or burning occurs. Keep away from eyes, broken skin, children and flames. Inspired by the public notes, not an exact clone.`;

// Gate guard: at most 1000 characters, with the patch-test warning present.
if ([...recipe].length > 1000 || !recipe.includes("Patch-test")) {
  throw new Error(`Recipe must be <=1000 characters with a patch-test warning, got ${[...recipe].length}.`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
try {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, recipe, "utf8");
  console.log(`wrote ${out}`);
} catch {
  writeFileSync("./entry.txt", recipe, "utf8");
  console.log("wrote ./entry.txt (fallback)");
}
console.log(recipe);
console.log(`\ncharacters: ${[...recipe].length}`);
