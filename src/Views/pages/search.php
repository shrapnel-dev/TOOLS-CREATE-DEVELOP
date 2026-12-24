<h1><?= $view->e($lang->get('nav.search')) ?></h1>

<form class="search-page-form js-search" action="/search" method="get" role="search">
  <svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#icon-search"></use></svg>
  <input type="search" name="q" value="<?= $view->e($q) ?>" placeholder="<?= $view->e($lang->get('nav.search_placeholder')) ?>" aria-label="<?= $view->e($lang->get('nav.search')) ?>" autocomplete="off">
  <button class="btn btn-primary" type="submit">بحث</button>
  <div class="search-results" hidden></div>
</form>

<?php if ($q === ''): ?>
  <p class="page-sub">اكتب اسم أداة أو كلمة مفتاحية للبحث في <?= $registry->count() ?> أداة.</p>
<?php elseif ($results === []): ?>
  <div class="empty-state">
    <p>لا نتائج لـ «<?= $view->e($q) ?>».</p>
    <p>جرّب تصفح <a href="/labs"><?= $view->e($lang->get('nav.labs')) ?></a>.</p>
  </div>
<?php else: ?>
  <p class="page-sub"><?= count($results) ?> نتيجة</p>
  <div class="tools-grid">
    <?php foreach ($results as $tool): ?>
      <?php require $viewsPath . '/partials/tool-card.php'; ?>
    <?php endforeach; ?>
  </div>
<?php endif; ?>
