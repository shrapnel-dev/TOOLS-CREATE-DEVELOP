import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeHtml } from '../../../public/assets/js/core/sanitizer.js';
import { normalizeAr, searchTools } from '../../../public/assets/js/core/registry.js';

test('XSS: img onerror يُزال', () => {
  assert.equal(sanitizeHtml('<img src=x onerror=alert(1)>'), '');
});
test('XSS: script يُزال مع بقاء النص آمناً', () => {
  assert.equal(sanitizeHtml('<script>alert(1)</script>'), 'alert(1)');
});
test('XSS: javascript: في رابط يُعطّل', () => {
  assert.equal(sanitizeHtml('<a href="javascript:alert(1)">x</a>'), '<a>x</a>');
});
test('XSS: svg onload يُزال', () => {
  assert.equal(sanitizeHtml('<svg onload=alert(1)>'), '');
});
test('روابط آمنة تحتفظ بـ href و rel', () => {
  assert.equal(sanitizeHtml('<a href="https://x.com" onclick="evil()">x</a>'), '<a href="https://x.com" rel="noopener noreferrer">x</a>');
});
test('وسوم غير مسموحة تُزال مع الإبقاء على المسموحة', () => {
  assert.equal(sanitizeHtml('<div><strong>x</strong></div>'), '<strong>x</strong>');
});
test('تطبيع عربي: أإآ→ا وة→ه وى→ي', () => {
  assert.equal(normalizeAr('أحمد مدرسة الهدى'), 'احمد مدرسه الهدي');
});
test('بحث: ترجيح اسم كامل', () => {
  const tools = [
    { slug: 'a', name_ar: 'منسق JSON', name_en: 'JSON Formatter', desc_ar: 'x', keywords_ar: [], keywords_en: [], status: 'done' },
    { slug: 'b', name_ar: 'آخر', name_en: 'Other', desc_ar: 'يتحدث عن JSON', keywords_ar: [], keywords_en: [], status: 'done' },
  ];
  const results = searchTools(tools, 'منسق JSON');
  assert.equal(results[0].slug, 'a');
});
