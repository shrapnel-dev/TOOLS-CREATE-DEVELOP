#!/usr/bin/env node
// مشغّل اختبارات التكامل الموحّد: يقرأ tests/js/cases/{slug}.json ويشغّل run() المصدرية لكل أداة.
// التشغيل: node tests/js/runner.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const casesDir = join(root, 'tests', 'js', 'cases');

const only = process.argv[2];
const files = readdirSync(casesDir).filter((f) => f.endsWith('.json') && (!only || f === only + '.json'));

let passed = 0;
let failed = 0;
const failures = [];

for (const file of files) {
  const suite = JSON.parse(readFileSync(join(casesDir, file), 'utf8'));
  const slug = suite.slug;
  let mod;
  try {
    mod = await import(pathToFileURL(join(root, 'public', 'assets', 'js', 'tools', slug + '.js')).href);
  } catch (error) {
    failed += suite.tests.length;
    failures.push(`${slug}: تعذر تحميل الوحدة — ${error.message}`);
    continue;
  }
  if (typeof mod.run !== 'function') {
    failed += suite.tests.length;
    failures.push(`${slug}: لا تصدّر دالة run(params) نقية`);
    continue;
  }
  for (const test of suite.tests) {
    try {
      if (test.expect.error) {
        await assert.rejects(async () => mod.run(test.params), /./);
      } else {
        const result = await mod.run(test.params);
        const text = typeof result === 'string' ? result : result.text;
        if (test.expect.text !== undefined) assert.equal(text, test.expect.text);
        for (const [key, value] of Object.entries(test.expect)) {
          if (key === 'text') continue;
          assert.deepEqual(typeof result === 'object' ? result[key] : undefined, value, `key ${key}`);
        }
      }
      passed++;
    } catch (error) {
      failed++;
      failures.push(`${slug} / ${test.name}: ${error.message.split('\n')[0]}`);
    }
  }
}

console.log(`النتائج: ${passed} ناجح، ${failed} فاشل.`);
for (const failure of failures) console.log('FAIL: ' + failure);
process.exit(failed === 0 ? 0 : 1);
