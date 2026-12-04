// Fridge Raid Breakfast: The $5 Student Recipe.
// A 10-minute, high-protein breakfast from a basic student fridge:
// crispy oats, soft eggs and melty cheese, one pan, under £1.50,
// about 24 g protein per serving. The entry is the recipe itself.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `Golden Pan Oats & Egg Scramble
A 10-minute, one-pan breakfast: crispy oats, soft eggs and melty cheese, built from a student fridge.
Protein: ~24 g per serving. Serves 1. Cost: under £1.50.

Ingredients
- 2 eggs
- 40 g rolled oats
- 100 g Greek yogurt (or 100 ml milk)
- 30 g grated cheese
- 1 tbsp oil or butter
- Salt, pepper, pinch of chilli flakes

Steps
1. Beat the eggs with the yogurt, salt and pepper.
2. Heat the oil in a pan over medium heat; toast the oats 1 minute until nutty.
3. Pour in the egg mix; stir gently for 2 minutes until just set.
4. Scatter the cheese, cover, cook 1 minute until melted.
5. Slide onto toast or eat straight from the pan, chilli flakes on top.`;

if ([...ENTRY].length > 1000) throw new Error('entry over 1000 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');
if (ENTRY !== ENTRY.trim()) throw new Error('entry must not have leading or trailing whitespace');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
// Read back and verify: the file must hold exactly what we wrote.
if (readFileSync(join(OUT, 'entry.txt'), 'utf8') !== ENTRY) throw new Error('entry.txt mismatch after write');
console.log(ENTRY);
