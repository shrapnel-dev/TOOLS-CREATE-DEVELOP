# docs/architecture.md

## المعمارية الحالية (المرحلة 0)

المبدأ: **سجل الأدوات + قالب واحد + نواة مشتركة**. لا صفحة أداة تُبنى يدوياً بقالب خاص.

### تدفق طلب صفحة

1. `public/index.php` هو Front controller الوحيد؛ يهيّئ النواة ويرسل ترويسات الأمان.
2. `Router` يطابق المسار مع المسارات المسجّلة (`/` حالياً، `/404`).
3. `PageController` يجهّز البيانات من `ToolRegistry` (يقرأ `data/tools.json`).
4. `View` يستخرج القالب من `src/Views` داخل `layouts/app.php` مع الترويسة والتذييل.

### وحدات النواة

| الوحدة | المسؤولية |
|---|---|
| `src/Core/Router.php` | مطابقة المسارات بما فيها `{param}` |
| `src/Core/View.php` | rendering مع escaping عبر `e()` |
| `src/Core/ToolRegistry.php` | قراءة السجل والعدّادات (done / مسجّلة) |
| `src/Core/Security.php` | CSP والترويسات الأمنية وعدم التخزين |
| `src/Core/Lang.php` | نصوص `src/lang/ar.json` مع استبدال `{params}` |

### واجهة الأدوات (مخطط المرحلة 2)

ستُسجَّل أدوات JS عبر `registerTool({ slug, mount(root, ctx) })` حيث يوفّر `ctx` الإعدادات والتخزين المحلي والتوست ومنتقي الملفات والنسخ والتنزيل. هذه الواجهة **غير منفذة بعد** وتوثيقها الكامل في `docs/adding-a-tool.md` عند المرحلة 2.
