<nav class="breadcrumb" aria-label="مسار التنقل">
  <a href="/"><?= $view->e($lang->get('nav.home')) ?></a>
  <span aria-hidden="true">/</span>
  <a href="/labs"><?= $view->e($lang->get('nav.labs')) ?></a>
  <span aria-hidden="true">/</span>
  <span><?= $view->e($lab['name_ar']) ?></span>
</nav>

<div class="page-head">
  <svg class="icon lab-icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#<?= $view->e($lab['icon']) ?>"></use></svg>
  <div>
    <h1><?= $view->e($lab['name_ar']) ?></h1>
    <p class="page-sub"><?= count($tools) ?> <?= $view->e($lang->get('home.registered_counter', ['count' => count($tools)])) ?></p>
  </div>
</div>

<form class="filters" method="get" action="/lab/<?= $view->e($lab['id']) ?>" id="lab-filters">
  <div class="field field-inline">
    <label for="f-kind">النوع</label>
    <select class="select" id="f-kind" name="kind">
      <option value="">الكل</option>
      <?php foreach ($kinds as $kind): ?>
        <option value="<?= $view->e($kind) ?>" <?= ($filters['kind'] ?? '') === $kind ? 'selected' : '' ?>><?= $view->e($kind) ?></option>
      <?php endforeach; ?>
    </select>
  </div>
  <div class="field field-inline">
    <label for="f-engine">المحرك</label>
    <select class="select" id="f-engine" name="engine">
      <option value="">الكل</option>
      <option value="js">داخل المتصفح (JS)</option>
      <option value="php">خادم (PHP)</option>
      <option value="lib">مكتبة محلية (LIB)</option>
    </select>
  </div>
  <button class="btn btn-secondary" type="submit">تطبيق الفلاتر</button>
</form>

<div class="tools-grid" id="tools-grid">
  <?php foreach ($tools as $tool): ?>
    <?php require $viewsPath . '/partials/tool-card.php'; ?>
  <?php endforeach; ?>
</div>
<?php if ($tools === []): ?>
  <p class="empty-state"><?= $view->e($lang->get('common.empty')) ?></p>
<?php endif; ?>
