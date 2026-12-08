/**
 * Writes the generated catalog + art sources and the review page.
 * Run from the app root: npx tsx tools/patterns/build.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { generate, renderFiles } from './generate';
import { renderPreview } from './preview';

const root = resolve(__dirname, '..', '..');
const g = generate();
const files: Record<string, string> = {
  ...renderFiles(g),
  'design/patterns-preview/index.html': renderPreview(g),
};
for (const [rel, text] of Object.entries(files)) {
  const abs = resolve(root, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text, 'utf8');
}
const segs = Object.values(g.segments);
console.log(`patterns: ${g.catalog.length} · max segments ${Math.max(...segs)} · files ${Object.keys(files).length}`);
