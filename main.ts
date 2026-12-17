// The Perfect Iced Matcha Latte in Grams — make.fun entry.
// Writes one short recipe in grams (1-500 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `Perfect Iced Matcha Latte (350g glass)
4g ceremonial matcha, 60g water at 75C, 8g honey, 180g cold milk, 100g ice.
1. Sift matcha, add water, whisk in a fast M shape 20 seconds until glossy foam forms, no lumps.
2. Stir honey into the warm matcha so it dissolves.
3. Fill glass with ice, pour in milk, float matcha slowly over a spoon's back for clean layers.
Tip: 75C water, never boiling - hotter turns matcha bitter; 1:15 matcha-to-water keeps it vivid, not grassy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
