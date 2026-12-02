// Pitch the 1 kg High-Protein Pizza: writes one short pitch to /output/entry.txt.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = `One kilo of pizza, about 150g of protein — and it still tastes like pizza night.
The dough is 300g high-protein flour, 200g Greek yogurt and one egg, kneaded two minutes into a soft, chewy base. Spread 100g rich tomato passata, then 150g mozzarella and 20g parmesan for a proper cheese pull. Top with 160g smoky seasoned chicken breast.
Bake 12-14 minutes at 220°C until the crust turns golden and crackly and the cheese bubbles. No protein powder, no sad diet crust, nothing you cannot buy at any supermarket. Slice it hot, share it, and eat a whole kilo knowing every slice earned its place.`;

// The gate only accepts 1-600 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting an invalid entry.
if (PITCH.length < 1 || PITCH.length > 600 || !/\S/.test(PITCH)) {
  throw new Error(`pitch is ${PITCH.length} characters; the gate needs 1-600`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
