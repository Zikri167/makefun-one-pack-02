import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Prawn-Shell Oil, Silky Broth
1 pack chicken noodles 85 g, whole sachet.
Broth: 380 ml water, sachet, 1 tsp soy sauce 5 ml, 1/2 tsp sugar, 1 tsp lime juice 5 ml.
Protein and veg: 6 raw prawns 90 g with shells, 60 g choy sum, 40 g bean sprouts, 1 egg 55 g.
Toppings: 2 garlic cloves 6 g, 1 red chilli 5 g, 2 spring onions 20 g, 1 tbsp fried shallots 5 g, 1 tsp chilli crisp 5 ml, 2 tsp oil 10 ml.
Cook: 1) Oil medium: shells, garlic 3 min until orange, fragrant; lift out shells. 2) Add water, sachet, soy, sugar; boil high. 3) Noodles and choy sum stems 2 min. 4) Prawns, leaves, sprouts 90 s until pink. 5) Off heat: whisk yolk with 3 tbsp broth, stir in glossy; white ribbons 20 s. 6) Lime in; top with chilli, spring onion, shallots, chilli crisp.
Variations: 1) Squid 80 g rings, 60 s only. 2) Tofu puffs 60 g, simmer 2 min.
Tips: 1) Shell oil: deep seafood flavour from shells you would bin. 2) Noodles 30 s early stay springy in hot broth. 3) Yolk off boil: silky broth, never scrambled.`;

const REQUIRED = [
  "85 g",
  "380 ml",
  "90 g with shells",
  "60 g choy sum",
  "40 g bean sprouts",
  "1 egg 55 g",
  "90 s",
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
