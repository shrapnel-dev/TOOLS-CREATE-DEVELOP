<h1><?= $view->e($lang->get('nav.tools')) ?></h1>

<form class="filters filters-card" method="get" action="/tools" id="tools-filters">
  <div class="field field-inline field-grow">
    <label for="t-q">بحث</label>
    <input class="input" type="search" id="t-q" name="q" value="<?= $view->e($_GET['q'] ?? '') ?>" placeholder="<?= $view->e($lang->get('nav.search_placeholder')) ?>">
  </div>
  <div class="field field-inline">
    <label for="t-lab">المختبر</label>
    <select class="select" id="t-lab" name="lab">
      <option value="">الكل</option>
      <?php foreach ($labs as $lab): ?>
        <option value="<?= $view->e($lab['id']) ?>" <?= $filters['lab'] === $lab['id'] ? 'selected' : '' ?>><?= $view->e($lab['name_ar']) ?></option>
      <?php endforeach; ?>
    </select>
  </div>
  <div class="field field-inline">
    <label for="t-kind">النوع</label>
    <select class="select" id="t-kind" name="kind">
      <option value="">الكل</option>
      <?php foreach ($kinds as $value => $label): ?>
        <option value="<?= $view->e($value) ?>" <?= $filters['kind'] === $value ? 'selected' : '' ?>><?= $view->e($label) ?></option>
      <?php endforeach; ?>
    </select>
  </div>
  <div class="field field-inline">
    <label for="t-engine">المحرك</label>
    <select class="select" id="t-engine" name="engine">
      <option value="">الكل</option>
      <option value="js" <?= $filters['engine'] === 'js' ? 'selected' : '' ?>>داخل المتصفح (JS)</option>
      <option value="php" <?= $filters['engine'] === 'php' ? 'selected' : '' ?>>خادم (PHP)</option>
      <option value="lib" <?= $filters['engine'] === 'lib' ? 'selected' : '' ?>>مكتبة محلية (LIB)</option>
    </select>
  </div>
  <div class="field field-inline">
    <label for="t-privacy">الخصوصية</label>
    <select class="select" id="t-privacy" name="privacy">
      <option value="">الكل</option>
      <option value="local" <?= $filters['privacy'] === 'local' ? 'selected' : '' ?>>يعمل دون إنترنت</option>
      <option value="server" <?= $filters['privacy'] === 'server' ? 'selected' : '' ?>>يحتاج الخادم</option>
    </select>
  </div>
  <button class="btn btn-secondary" type="submit">تطبيق</button>
</form>

<?php if (isset($_GET['q']) && trim((string) $_GET['q']) !== ''): ?>
  <?php $tools = $registry->search(trim((string) $_GET['q'])); $total = count($tools); ?>
  <p class="page-sub">نتائج البحث عن «<?= $view->e($_GET['q']) ?>»: <?= $total ?></p>
<?php else: ?>
  <p class="page-sub">إجمالي الأدوات: <?= $total ?></p>
<?php endif; ?>

<div class="tools-grid">
  <?php foreach ($tools as $tool): ?>
    <?php require $viewsPath . '/partials/tool-card.php'; ?>
  <?php endforeach; ?>
</div>
<?php if ($tools === []): ?>
  <div class="empty-state">
    <p><?= $view->e($lang->get('common.empty')) ?></p>
    <a href="/labs"><?= $view->e($lang->get('nav.labs')) ?></a>
  </div>
<?php endif; ?>

<?php $pages = max(1, (int) ceil($total / $perPage)); ?>
<?php if ($pages > 1): ?>
  <nav class="pagination" aria-label="ترقيم الصفحات">
    <?php for ($p = 1; $p <= $pages; $p++): ?>
      <a class="btn btn-ghost <?= $p === $page ? 'is-active' : '' ?>" href="/tools?page=<?= $p ?>" <?= $p === $page ? 'aria-current="page"' : '' ?>><?= $p ?></a>
    <?php endfor; ?>
  </nav>
<?php endif; ?>
