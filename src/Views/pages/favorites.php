<div class="page-head">
  <h1><?= $view->e($lang->get('nav.favorites')) ?></h1>
  <div class="page-actions">
    <button type="button" class="btn btn-secondary" id="fav-export">تصدير JSON</button>
    <label class="btn btn-secondary" for="fav-import">استيراد JSON</label>
    <input type="file" id="fav-import" accept="application/json" hidden>
  </div>
</div>

<div id="favorites-list" class="tools-grid" aria-live="polite"></div>
<div class="empty-state" id="favorites-empty" hidden>
  <p>لا مفضلات بعد. أضف أدوات بنجمة من بطاقاتها أو من صفحة الأداة.</p>
  <a class="btn btn-primary" href="/tools">تصفح كل الأدوات</a>
</div>
