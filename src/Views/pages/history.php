<div class="page-head">
  <h1><?= $view->e($lang->get('nav.history')) ?></h1>
  <button type="button" class="btn btn-secondary" id="history-clear">مسح السجل</button>
</div>

<div id="history-list" class="tools-grid" aria-live="polite"></div>
<div class="empty-state" id="history-empty" hidden>
  <p>لا سجل استخدام بعد. استخدام أي أداة فعلي سيظهر هنا على جهازك فقط.</p>
  <a class="btn btn-primary" href="/tools">تصفح كل الأدوات</a>
</div>
