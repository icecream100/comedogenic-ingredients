// Regenerates the public dataset from the site's single source of truth.
// Usage: node build-dataset.mjs [version] [updated] [path-to-comedogenic.json]
//   node build-dataset.mjs 2026.12.1 2026-12-18
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ruleBasePath = path.resolve(
  process.argv[4] || path.join(here, '../clearporecheck-web/src/data/comedogenic.json')
);
const ruleBase = JSON.parse(fs.readFileSync(ruleBasePath, 'utf8'));

const version = process.argv[2] || '2026.12';
const updated = process.argv[3] || new Date().toISOString().slice(0, 10);

const rows = ruleBase.ingredients.map((it) => ({
  inci: it.inci,
  rating: it.rating,
  category: it.category,
  aliases: it.aliases || [],
  note: it.note || ''
}));

const bad = rows.filter((r) => !r.inci || typeof r.rating !== 'number' || r.rating < 0 || r.rating > 5);
if (bad.length) throw new Error(`${bad.length} rows have a missing INCI or an out-of-range rating`);

const dataset = {
  meta: {
    version,
    updated,
    sources: ruleBase.meta?.sources || [],
    note: ruleBase.meta?.note || ''
  },
  ingredients: rows
};

fs.writeFileSync(path.join(here, 'comedogenic-ingredients.json'), `${JSON.stringify(dataset, null, 2)}\n`);

const csvCell = (value) => {
  const s = String(value ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const header = ['inci', 'comedogenic_rating_0_5', 'category', 'aliases', 'note'];
const lines = [header.join(',')];
for (const r of rows) {
  lines.push([csvCell(r.inci), r.rating, csvCell(r.category), csvCell(r.aliases.join('; ')), csvCell(r.note)].join(','));
}
fs.writeFileSync(path.join(here, 'comedogenic-ingredients.csv'), `${lines.join('\n')}\n`);

console.log(`Wrote ${rows.length} ingredients (version ${version}, updated ${updated})`);
