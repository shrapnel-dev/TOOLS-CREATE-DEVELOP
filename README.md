# SHATHAYA LABS

> TOOLS • CREATE • DEVELOP

منصة ويب عربية (RTL أولاً) من صفحة واحدة تجمع **170 أداة عملية** موزعة على **8 مختبرات**، تعمل داخل المتصفح معظمها، بدون تسجيل وبدون إعلانات.

## المتطلبات

- PHP 8.1 أو أحدث (مُختبَر على 8.4)
- Node.js 18+ فقط لتشغيل فحوص السجل (اختياري وقت التشغيل)
- متصفح حديث

## التشغيل المحلي

```bash
php -S localhost:8080 -t public
```

ثم افتح `http://localhost:8080`. لا حاجة لأي إعداد أو خدمة خارجية؛ لا يوجد اتصال شبكة وقت التشغيل.

للأباتشي: وجّه جذر المستندات إلى `public/`؛ ملف `public/.htaccess` يحتوي إعادة التوجيه والترويسات والتخزين المؤقت.

## فحوص التشغيل

```bash
# التحقق من سجل الأدوات (العدد الكلي، عدد كل مختبر، تفرد الـ slug)
node tools/check-registry.mjs

# فحص دخان: يشغّل الخادم ويختبر المسارات والترويسات والأصول
bash tools/smoke-test.sh
```

## هيكل المجلدات

```
public/            جذر الموقع المخدوم (Front controller +Assets)
src/Core/          نواة PHP: Router, View, ToolRegistry, Security, Lang
src/Controllers/   متحكمات الصفحات
src/Views/         القوالب (layout + صفحات +partials)
src/lang/ar.json   نصوص الواجهة العربية
data/tools.json    السجل المركزي لكل الأدوات (170)
data/limits.json   حدود الأحجام المركزية
data/datasets/     بيانات محلية (OUI، نطاقات مؤقتة…)
specs/             مواصفة كل أداة قبل بنائها
tests/             اختبارات JS وPHP وE2E
tools/             سكربتات الفحص والبناء
```

## إضافة أداة جديدة

1. اكتب مواصفة في `specs/{slug}.md`.
2. أضف سجلاً في `data/tools.json` (حالة `in-progress`).
3. نفّذ المنطق في `public/assets/js/tools/{slug}.js` (أو نقطة PHP للمستثنيات).
4. أضف حالات الاختبار في `tests/js/cases/{slug}.json` وشغّلها.
5. حدّث `STATUS.md` و`TEST-LOG.md` ثم اجعل الحالة `done` فقط بعد نجاح الاختبارات الفعلية.

## حالة المشروع

انظر `STATUS.md` لحالة كل بند و`TEST-LOG.md` لسجلات التشغيل الفعلية. العمل مقسّم إلى مراحل؛ المرحلة 0 (التأسيس) هي الحالية.
