#!/usr/bin/env node
// Writes the skill's palette lists, one line per palette, from the site's public indexes:
//   skills/haishoku-sokan/references/palettes-volume-1.md
//   skills/haishoku-sokan/references/palettes-volume-2.md
// The indexes are over 100 KB, more than many fetch tools return in one piece, so the
// skill reads these lists instead when the MCP server isn't connected. Wada's colours
// don't change; run this again only if the site's data does.
//
//   node scripts/build-palette-lists.mjs

import { writeFileSync } from 'node:fs';

const SITE = 'https://www.haishokusokan.com';
const VOLUMES = [
  { volume: 1, index: `${SITE}/palettes.json`, book: "A Dictionary of Color Combinations", page: (n) => `${SITE}/palettes/${n}` },
  { volume: 2, index: `${SITE}/palettes/v2.json`, book: 'A Dictionary of Color Combinations Vol. 2', page: (n) => `${SITE}/palettes/v2/${n}` },
];

for (const { volume, index, book, page } of VOLUMES) {
  const response = await fetch(index);
  if (!response.ok) throw new Error(`${index}: ${response.status}`);
  const data = await response.json();
  const lines = data.palettes.map(
    (palette) => `${palette.label}: ${palette.wadaColors.map((colour) => `${colour.name} ${colour.hex}`).join(' · ')}`,
  );
  if (lines.length !== data.count) throw new Error(`${index}: ${lines.length} palettes, expected ${data.count}`);
  const first = data.palettes[0];
  const text = `# Volume ${volume} palettes

Every palette in Volume ${volume} (${lines.length}), from Sanzō Wada's *${book}*: its label, then its Wada colours by name and hex, in Wada's order. The colours are Wada's, unchanged; this list has none of the derived interface colours. Generated from ${index} by \`scripts/build-palette-lists.mjs\`.

Each palette's page is \`${page('N')}\` and its JSON, with the interface colours Haishoku Sōkan derives and the contrast pairs, is \`${page('N')}.json\`, where N is the number without leading zeros (${first.label} → \`${page(first.number)}.json\`).

${lines.join('\n')}
`;
  const path = new URL(`../skills/haishoku-sokan/references/palettes-volume-${volume}.md`, import.meta.url);
  writeFileSync(path, text);
  console.log(`Volume ${volume}: ${lines.length} palettes, ${Buffer.byteLength(text)} bytes → ${path.pathname}`);
}
