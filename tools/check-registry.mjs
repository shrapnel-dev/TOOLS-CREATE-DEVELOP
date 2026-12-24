#!/usr/bin/env node
// فحص آلي لاتساق سجل الأدوات: العدد الكلي، عدد كل مختبر، تفرد الـ slug والـ id، وصحة الحقول.
// التشغيل: node tools/check-registry.mjs
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'data', 'tools.json'), 'utf8'));

const EXPECTED_TOTAL = 170;
const EXPECTED_PER_LAB = {
  develop: 30,
  text: 25,
  security: 20,
  images: 22,
  pdf: 12,
  design: 20,
  calc: 26,
  productivity: 15,
};
const ENGINES = new Set(['js', 'php', 'lib']);
const PRIVACY = new Set(['local', 'server']);
const STATUSES = new Set(['todo', 'in-progress', 'done']);
const KINDS = new Set(['convert', 'format', 'generate', 'analyze', 'edit', 'reference', 'calculate']);
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const errors = [];
const tools = data.tools;
const labIds = new Set(data.labs.map((l) => l.id));

if (tools.length !== EXPECTED_TOTAL) {
  errors.push(`العدد الكلي ${tools.length} ≠ المتوقع ${EXPECTED_TOTAL}`);
}

const perLab = {};
for (const t of tools) perLab[t.lab] = (perLab[t.lab] || 0) + 1;
for (const [lab, expected] of Object.entries(EXPECTED_PER_LAB)) {
  if (perLab[lab] !== expected) {
    errors.push(`مختبر ${lab}: العدد ${perLab[lab] || 0} ≠ المتوقع ${expected}`);
  }
}
for (const lab of Object.keys(perLab)) {
  if (!EXPECTED_PER_LAB[lab]) errors.push(`مختبر غير معروف في السجل: ${lab}`);
}

const slugs = new Set();
const ids = new Set();
const required = ['id', 'slug', 'name_ar', 'name_en', 'desc_ar', 'lab', 'kind', 'engine', 'privacy', 'status'];
for (const t of tools) {
  for (const field of required) {
    if (typeof t[field] !== 'string' || t[field].length === 0) {
      errors.push(`${t.id || '؟'}: الحقل ${field} ناقص أو فارغ`);
    }
  }
  if (slugs.has(t.slug)) errors.push(`slug مكرر: ${t.slug}`);
  slugs.add(t.slug);
  if (ids.has(t.id)) errors.push(`id مكرر: ${t.id}`);
  ids.add(t.id);
  if (!SLUG_RE.test(t.slug)) errors.push(`${t.id}: صيغة slug غير صحيحة: ${t.slug}`);
  if (!labIds.has(t.lab)) errors.push(`${t.id}: مختبر غير موجود: ${t.lab}`);
  if (!KINDS.has(t.kind)) errors.push(`${t.id}: نوع kind غير مجاز: ${t.kind}`);
  if (!ENGINES.has(t.engine)) errors.push(`${t.id}: محرك engine غير مجاز: ${t.engine}`);
  if (!PRIVACY.has(t.privacy)) errors.push(`${t.id}: خصوصية privacy غير مجاز: ${t.privacy}`);
  if (!STATUSES.has(t.status)) errors.push(`${t.id}: حالة status غير مجاز: ${t.status}`);
  if (typeof t.share_state !== 'boolean') errors.push(`${t.id}: share_state يجب أن يكون boolean`);
  if (typeof t.fav_enabled !== 'boolean') errors.push(`${t.id}: fav_enabled يجب أن يكون boolean`);
  if (!Array.isArray(t.keywords_ar) || t.keywords_ar.length === 0) errors.push(`${t.id}: keywords_ar فارغة`);
  if (!Array.isArray(t.keywords_en) || t.keywords_en.length === 0) errors.push(`${t.id}: keywords_en فارغة`);
  if (t.privacy === 'server' && t.engine !== 'php') {
    errors.push(`${t.id}: الأداة خادمية (privacy=server) لكن محركها ليس php`);
  }
}

for (const tool of tools) {
  if (!existsSync(join(root, 'specs', tool.slug + '.md'))) {
    errors.push(`${tool.id}: مواصفة specs/${tool.slug}.md ناقصة`);
  }
  if (tool.status !== 'done') continue;
  if (tool.slug !== 'bcrypt-hash') {
    if (!existsSync(join(root, 'public', 'assets', 'js', 'tools', tool.slug + '.js'))) {
      errors.push(`${tool.id}: ملف الأداة public/assets/js/tools/${tool.slug}.js ناقص`);
    }
    const casesPath = join(root, 'tests', 'js', 'cases', tool.slug + '.json');
    if (!existsSync(casesPath)) {
      errors.push(`${tool.id}: حالات tests/js/cases/${tool.slug}.json ناقصة`);
    } else {
      try {
        const suite = JSON.parse(readFileSync(casesPath, 'utf8'));
        if (suite.slug !== tool.slug || !Array.isArray(suite.tests) || suite.tests.length === 0) {
          errors.push(`${tool.id}: ملف حالات التكامل غير صالح`);
        }
      } catch (error) {
        errors.push(`${tool.id}: JSON لحالات التكامل غير صالح: ${error.message}`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error('فشل فحص السجل:');
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}

const done = tools.filter((t) => t.status === 'done').length;
console.log(`نجح الفحص: ${tools.length} أداة، ${data.labs.length} مختبرات، ${done} مكتملة (done).`);
for (const [lab, expected] of Object.entries(EXPECTED_PER_LAB)) {
  console.log(` - ${lab}: ${perLab[lab]}/${expected}`);
}
