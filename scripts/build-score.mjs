// Builds the Désir Score (version 1) and saves it to data/desir-score.json.
//
// Version 1 has one signal: price power, measured as each house's core sales growth.
// Steps:
//   1. Read the research file (data/price-power.json).
//   2. Find the best and worst growth among the five houses.
//   3. Min-max scaling: score = (growth - worst) / (best - worst) * 100.
//   4. Save the scores, with the date and method, for the website to read.

import { readFile, writeFile } from 'node:fs/promises';

// Step 1: read the research.
const research = JSON.parse(await readFile('data/price-power.json', 'utf8'));
const houses = Object.values(research.houses);

// Step 2: best and worst growth.
const growths = houses.map((h) => h.core_growth_pct);
const best = Math.max(...growths);
const worst = Math.min(...growths);

// Step 3: put every house on the same 0–100 scale.
const scores = {};
for (const h of houses) {
  const score = Math.round(((h.core_growth_pct - worst) / (best - worst)) * 100);
  scores[h.ticker] = {
    brand: h.brand,
    score,
    price_power: score,          // the only signal in v1, so it equals the score
    core_growth_pct: h.core_growth_pct,
    period: h.period,
  };
}

// Step 4: save it.
const output = {
  version: 1,
  built: new Date().toISOString().slice(0, 10),
  research_as_of: research.as_of,
  method: research.method_v1,
  weights: { price_power: 1.0 },
  scores,
};
await writeFile('data/desir-score.json', JSON.stringify(output, null, 2) + '\n');

for (const s of Object.values(scores)) console.log(`${s.brand.padEnd(22)} ${String(s.score).padStart(3)}`);
