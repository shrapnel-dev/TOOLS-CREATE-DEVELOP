<article class="prose">
  <h1>عن SHATHAYA LABS</h1>
  <p class="footer-tagline" dir="ltr">TOOLS • CREATE • DEVELOP</p>
  <p><?= $view->e($lang->get('site.description')) ?></p>

  <h2>الرؤية</h2>
  <p>منصة عربية احترافية من صفحة واحدة تجمع 170 أداة عملية موزعة على 8 مختبرات، تعمل بسرعة وبدون تسجيل وبدون إعلانات مزعجة، وأغلبها أدوات معالجة فورية داخل المتصفح حفاظاً على خصوصية المستخدم.</p>

  <h2>المختبرات</h2>
  <ul>
    <?php foreach ($registry->labs() as $lab): ?>
      <li><a href="/lab/<?= $view->e($lab['id']) ?>"><?= $view->e($lab['name_ar']) ?></a> — <?= $registry->count(null, $lab['id']) ?> أداة مسجّلة</li>
    <?php endforeach; ?>
  </ul>

  <h2>مبادئ غير قابلة للتفاوض</h2>
  <ul>
    <li>لا عنصر واجهة إلا بوظيفة تعمل فعلياً.</li>
    <li>لا رفع ملفات افتراضياً؛ المعالجة داخل المتصفح هي Default.</li>
    <li>لا حسابات ولا قاعدة بيانات ولا تتبع في الإصدار الأول.</li>
    <li>لا مكتبات خارجية وقت التشغيل إلا المبيّضة محلياً والموثقة.</li>
  </ul>
</article>
