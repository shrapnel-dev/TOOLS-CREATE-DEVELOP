# المعمارية

## المبدأ

**سجل الأدوات + قالب واحد + نواة مشتركة**: الأداة سجل في `data/tools.json`، ومواصفة في `specs/`، ومنطق اختياري في `public/assets/js/tools/{slug}.js`، وحالات في `tests/js/cases/{slug}.json`.

## طلب صفحة أداة

1. `public/index.php` يستقبل الطلب ويرسل ترويسات الأمان عبر `Security`.
2. `Router` يطابق `/tools/{slug}` وغيره من المسارات.
3. `PageController` يقرأ `ToolRegistry` ويتحقق من حالة الأداة؛ الأدوات غير `done` تعيد 404.
4. `View` يرسم `src/Views/pages/tool.php` داخل `layouts/app.php` مع الترويسة والتذييل والبيانات المُهربّة.
5. `pages/tool.js` يستورد `core/tool.js` الذي يحمّل وحدة الأداة ويطبّق `mount(root, ctx)`.

## نواة JavaScript

| الملف | المسؤولية |
|---|---|
| `core/registry.js` | تحميل السجل والبحث والتطبيع العربي |
| `core/store.js` | localStorage آمن مع معالجة امتلاء التخزين |
| `core/tool-ui.js` و`core/file-ui.js` | حقول موحدة وتنفيذ ونسخ وتنزيل وزمن فعلي |
| `core/vendor.js` | تحميل محلي كسول للمكتبات المبيّضة |
| `core/image.js` و`core/pdf.js` و`core/qr.js` | دوال الصور وPDF وQR المشتركة |
| `core/sanitizer.js` | تنقية HTML/Markdown ومنع XSS |
| `core/share.js` | ترميز/فك حالة المشاركة بحد 2KB |

`ctx` يوفّر الإعدادات والتخزين والتوست والنسخ والتنزيل وتسجيل الاستخدام واسم ملف بتاريخ. الأداة لا تلمس DOM خارج `root`.

## الخادم والبيانات

PHP للتوجيه والصفحات والسجل و`sitemap.xml` ونقطة bcrypt فقط. لا قاعدة بيانات في الإصدار الأول. `data/datasets/` و`public/assets/js/data/` بيانات محلية مولدة، و`data/limits.json` يضم الحدود المركزية.

## الاختبار

`tests/js/runner.mjs` يشغّل حالات التكامل، و`tests/js/unit/` اختبارات Node، و`tests/php/run.php` نواة PHP/bcrypt. فحوص المتصفح والإضاءة والأداء ما زالت مطلوبة قبل DoD كما هو موثق في STATUS.
