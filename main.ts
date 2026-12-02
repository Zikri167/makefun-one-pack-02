import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Smoked Paprika Tomato
1 pack chicken noodles 85 g, whole sachet.
Broth: 380 ml water, sachet, 100 g tomatoes, 1 tsp smoked paprika 2 g, 1 tbsp olive oil 15 ml, 1 garlic clove 3 g, 1 tsp honey 7 g.
Protein and veg: 40 g chorizo, 50 g mushrooms, 50 g spinach, 40 g red pepper, 1 egg 55 g.
Toppings: 1 tbsp parsley 3 g, 2 tsp lemon juice 10 ml, 1 tbsp breadcrumbs 8 g, 1 red chilli 5 g.
Cook: 1) Chorizo medium 2 min until oil reds; mushrooms 2 min golden. 2) Garlic, paprika 30 s only or bitter. 3) Tomatoes, honey 2 min until jammy. 4) Water and sachet; boil high. 5) Noodles, pepper 2 min 30 s; spinach 20 s. 6) Crack egg in, lid on, simmer 2 min, yolk silky. 7) Lemon, parsley, crumbs, chilli over; serve steaming.
Variations: 1) Chickpeas 80 g, 2 min, skip chorizo. 2) Prawns 80 g, 90 s.
Tips: 1) Noodles 30 s under pack time stay springy, never soggy. 2) Exact 380 ml water: broth clings, rich not thin; serve at once. 3) Lemon, crumbs last: acid lifts richness, crumbs crisp.`;

const REQUIRED = [
  "85 g",
  "380 ml",
  "40 g chorizo",
  "50 g mushrooms",
  "50 g spinach",
  "1 egg 55 g",
  "2 min 30 s",
  "Variations:",
  "Tips:",
];

function validate(text: string): void {
  const len = [...text].length;
  if (len < 1 || len > 1000) throw new Error(`length out of range: ${len}`);
  if (!text.trim()) throw new Error("text is only whitespace");
  for (const needle of REQUIRED) {
    if (!text.includes(needle)) throw new Error(`missing required section: ${needle}`);
  }
  if (/[^\x00-\x7F]/.test(text)) throw new Error("text is not pure ASCII");
  if (text.endsWith("\n")) throw new Error("trailing newline not allowed");
}

validate(RECIPE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
