#!/usr/bin/env node
// يولّد وحدات ES في public/assets/js/data من ملفات data/datasets (المصدر الحقيقي).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'data', 'datasets');
for (const file of readdirSync(dir).filter((f) => f.endsWith('.json'))) {
  const name = file.replace(/\.json$/, '');
  const data = JSON.parse(readFileSync(join(dir, file), 'utf8'));
  const out = `// مولّد من data/datasets/${file} — لا تحرّره يدوياً\nexport default ${JSON.stringify(data, null, 2)};\n`;
  writeFileSync(join(root, 'public', 'assets', 'js', 'data', name + '.js'), out);
  console.log('generated:', name);
}
