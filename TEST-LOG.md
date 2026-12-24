# TEST-LOG — سجل التشغيل الفعلي للاختبارات

كل إدخال يمثّل أمراً نفّذ فعلاً ومخرجاتِه. بتاريخ 2026-12-24.

## البيئة

- PHP 8.4.23 CLI (بناء ثابت static-php-cli) لأنه لا توجد صلاحيات نظام لتثبيت PHP في بيئة التنفيذ.
- Node.js v22.24.0.

## 1) فحص سجل الأدوات — 2026-12-24

الأمر:

```bash
node tools/check-registry.mjs
```

المخرجات:

```text
نجح الفحص: 170 أداة، 8 مختبرات، 0 مكتملة (done).
 - develop: 30/30
 - text: 25/25
 - security: 20/20
 - images: 22/22
 - pdf: 12/12
 - design: 20/20
 - calc: 26/26
 - productivity: 15/15
```

النتيجة: نجاح.

## 2) فحص النحو PHP — 2026-12-24

الأمر:

```bash
php -l public/index.php   # + كل ملفات src/Core، src/Controllers، src/Views
```

المخرجات: `No syntax errors detected` لكل الملفات.

النتيجة: نجاح. (اكتشاف وإصلاح خلل وقت التشغيل في `View::render` أثناء فحص الدخان موثّق أدناه.)

## 3) فحص الدخان — 2026-12-24

الأمر:

```bash
PHP_BIN=/path/to/php bash tools/smoke-test.sh
```

المخرجات (التشغيل النهائي الناجح):

```text
PASS: GET / (200)
PASS: home contains brand
PASS: home contains 8 labs grid
PASS: exactly 8 lab cards
PASS: GET /no-such-page (404)
PASS: GET /tools/json-formatter (phase 0: no page yet) (404)
PASS: GET /assets/css/tokens.css (200)
PASS: GET /assets/css/base.css (200)
PASS: GET /assets/css/components.css (200)
PASS: GET /assets/css/pages.css (200)
PASS: GET /assets/css/fonts.css (200)
PASS: GET /assets/js/core/theme.js (200)
PASS: GET /assets/js/core/theme-init.js (200)
PASS: GET /assets/js/core/store.js (200)
PASS: GET /assets/icons/sprite.svg (200)
PASS: GET /assets/img/logo-full.svg (200)
PASS: GET /assets/img/logo-simple.svg (200)
PASS: GET /assets/img/favicon.svg (200)
PASS: GET /assets/fonts/Cairo-arabic.woff2 (200)
PASS: nosniff header
PASS: X-Frame-Options header
PASS: CSP header
PASS: Permissions-Policy header
PASS: Referrer-Policy header
ALL SMOKE TESTS PASSED
```

النتيجة: نجاح 25/25 فحصاً.

### أعطال اكتُشفت وأُصلحت أثناء هذا السجل

1. خلل في `View::render`: كان `extract` يتجاوز المتغير `$view` فيستبدله باسم القالب؛ ظهر fatal error في الصفحة الرئيسية. أُصلح بإعادة تسمية(parameter) الدالة. إعادة التشغيل: كل الفحوص نجحت.
2. تعارض متغيّر بيئة `PORT` في بيئة التنفيذ مع منفذ الخادم؛ سُمّي متغيّر المنفذ في السكربت `SMOKE_PORT`.

## اختبارات لم تُشغَّل بعد (لأمانة السجل)

- لا اختبارات وحدة JS أو PHP بعد (المرحلة 1+).
- لا اختبارات متصفح E2E ولا فحص بصري/قارئ شاشة.
- لا قياسات أداء بعد (المرحلة 9).
