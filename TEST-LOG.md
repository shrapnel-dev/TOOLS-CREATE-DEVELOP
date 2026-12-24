# TEST-LOG — سجل التشغيل الفعلي للاختبارات

آخر تشغيل مسجل: 2026-12-24 UTC. كل نتيجة أدناه مقابلة بأمر ومخرجات فعليين.

## البيئة

- Node.js v22.24.0
- PHP 8.4.23 CLI عبر `/workspace/.tools/php`
- خادم PHP المحلي و`curl` لاختبارات HTTP

## 1) تكامل أدوات JavaScript

```bash
node tests/js/runner.mjs
```

```text
النتائج: 523 ناجح، 0 فاشل.
```

النتيجة: نجاح. تشمل الدوال النقية ومعالجات pdf-lib وQR وCODE128 وحالات الإدخال المتعددة.

## 2) وحدة JavaScript

```bash
node --test tests/js/unit/sanitizer.test.mjs tests/js/unit/aes.test.mjs
node --test tests/js/unit/share.test.mjs
```

```text
sanitizer + AES: # tests 10 / # pass 10 / # fail 0
share: # tests 3 / # pass 3 / # fail 0
```

تغطي XSS وAES-GCM ومشاركة الحالة العربية والمضغوطة وحد 2KB.

## 3) وحدة PHP

```bash
/workspace/.tools/php tests/php/run.php
```

```text
PASS: bcrypt hash format
PASS: bcrypt verify correct
PASS: bcrypt verify wrong rejected
PASS: rate limit allows 30 requests
PASS: rate limit blocks 31st
Results: 5 passed, 0 failed.
```

## 4) فحص السجل

```bash
node tools/check-registry.mjs
```

```text
نجح الفحص: 170 أداة، 8 مختبرات، 168 مكتملة (done).
```

التوزيع المسجل: develop 30، text 25، security 20، images 22، pdf 12، design 20، calc 26، productivity 15. الأدوات غير المكتملة: `pdf-to-images` و`pdf-extract-text`.

## 5) فحص الدخان HTTP والترويسات

```bash
PHP_BIN=/workspace/.tools/php SMOKE_PORT=8096 bash tools/smoke-test.sh
```

```text
ALL SMOKE TESTS PASSED
```

يشمل `/` و404 و`/tools/json-formatter` و404 للأداة المحجوبة والأصول وملفات vendor والترويسات الأمنية.

## 6) فحص صفحات الأدوات عبر HTTP

تم تشغيل `php -S` ثم طلب كل slug بحالة `done`:

```text
tool_pages=168 failures=0
blocked pdf-to-images 404
blocked pdf-extract-text 404
sitemap=200
```

## 7) sitemap

```bash
curl -s http://127.0.0.1:8100/sitemap.xml
```

الناتج: XML صالح مبدوء بسطر جديد ويحتوي **182 `<url>`**: 6 صفحات عامة + 8 مختبرات + 168 أداة `done`.

## 8) bcrypt HTTP (سابق، معاد التحقق من وحدة PHP أعلاه)

- CSRF token length: 64
- POST بلا CSRF: 403
- إنشاء هاش `$2y$10$...`: نجاح
- التحقق بكلمة صحيحة: `{"valid":true}`
- التحقق بكلمة خاطئة: `{"valid":false}`
- GET `/api/bcrypt`: 405
- تحديد المعدل: 429 بعد تجاوز الحد

## اختبارات لم تُشغَّل بعد — لا نتائج مدعاة

- E2E للمتصفح والتفاعلات والبحث الفوري والمفضلة والثيم.
- فحص حقيقي RTL/LTR وجوال 360px وقارئ شاشة.
- قياسات LCP وأحجام الصفحات وزمن أدوات ثقيلة.
- تشغيل نسخة نظيفة offline بعد إزالة الشبكة.
