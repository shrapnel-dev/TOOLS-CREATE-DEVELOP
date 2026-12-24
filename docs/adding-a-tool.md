# إضافة أداة جديدة

1. اكتب `specs/{slug}.md` وفق القالب في القسم 8.1.
2. أضف السجل في `data/tools.json` مع slug فريد وحالة `in-progress`.
3. نفّذ `run(params)` نقية في `public/assets/js/tools/{slug}.js` وواجهة `mount(root, ctx)`.
4. أضف `tests/js/cases/{slug}.json` وشغّل `node tests/js/runner.mjs`.
5. شغّل فحص السجل واختبارات PHP إن كانت النواة متأثرة.
6. حدّث `STATUS.md` و`TEST-LOG.md`؛ لا تستخدم `done` قبل تنفيذ الاختبارات الفعلية واستيفاء متطلبات المتصفح.

```bash
node tools/check-registry.mjs
node tests/js/runner.mjs
/workspace/.tools/php tests/php/run.php
```

الأدوات التي تتعامل مع ملفات تبقى محلية افتراضياً؛ لا تضف رفعاً أو API إلا بقرار موثق وموافق عليه.
