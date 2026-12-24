# SHATHAYA LABS

> TOOLS • CREATE • DEVELOP

منصة ويب عربية (RTL أولاً) تجمع **170 أداة** في **8 مختبرات**، بعمل محلي افتراضياً وبدون تسجيل أو إعلانات أو قاعدة بيانات.

## المتطلبات

- PHP 8.1+ (مُختبَر على 8.4)
- Node.js 18+ لتشغيل فحوص التطوير فقط
- متصفح حديث لدعم Canvas وWebCrypto ووحدات ES

## التشغيل المحلي

```bash
php -S localhost:8080 -t public
```

افتح `http://localhost:8080`. لا تحتاج إلى خدمة خارجية أو إعداد قاعدة بيانات. الأصول والمكتبات والخطوط محلية داخل `public/`.

## الوضع الحالي بصراحة

- السجل: **170 أداة، 168 `done` و2 `todo`**.
- المحجوبتان: `pdf-to-images` و`pdf-extract-text` لأن pdf-lib لا يوفر الرسم أو استخراج النص؛ تحتاجان مكتبة إضافية وموافقة موثقة.
- اختبارات التكامل الحالية: **523 ناجح، 0 فاشل**، إضافة إلى اختبارات وحدة JS/PHP وHTTP.
- اختبارات المتصفح وRTL RTL والجوال وقياسات الأداء لم تُشغَّل بعد؛ انظر `STATUS.md` و`TEST-LOG.md`.

## فحوص التطوير

```bash
node tools/check-registry.mjs
node tests/js/runner.mjs
node --test tests/js/unit/sanitizer.test.mjs tests/js/unit/aes.test.mjs tests/js/unit/share.test.mjs
php tests/php/run.php
PHP_BIN=/path/to/php bash tools/smoke-test.sh
```

## هيكل المجلدات

```text
public/             الجذر المخدوم، الأصول والمكتبات المبيّضة المحلية
src/Core/           Router, View, ToolRegistry, Security, Lang
src/Controllers/    الصفحات وbcrypt
src/Views/          القوالب العربية RTL
data/               السجل والحدود والبيانات المحلية
specs/              مواصفة كل أداة
tests/              وحدة وتكامل واختبارات PHP
tools/              فحص السجل والبيانات وفحص الدخان
docs/               المعمارية والإضافة والأمن والأداء
```

## إضافة أداة

اتبع `docs/adding-a-tool.md`: مواصفة ← سجل ← تنفيذ ← حالات ← تشغيل فعلي ← تحديث STATUS/TEST-LOG. لا تضع حالة `done` قبل وجود دليل تشغيل.

## الخصوصية

لا حسابات ولا تتبع ولا رفع افتراضي للملفات. `bcrypt-hash` هي النقطة الخادمية الوحيدة المحمية بـCSRF وتحديد المعدل وعدم تسجيل المدخلات. التفاصيل في `docs/security.md` و`DECISIONS.md`.
