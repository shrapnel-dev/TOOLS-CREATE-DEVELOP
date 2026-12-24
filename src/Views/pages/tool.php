<nav class="breadcrumb" aria-label="مسار التنقل">
  <a href="/"><?= $view->e($lang->get('nav.home')) ?></a>
  <span aria-hidden="true">/</span>
  <a href="/lab/<?= $view->e($lab['id']) ?>"><?= $view->e($lab['name_ar']) ?></a>
  <span aria-hidden="true">/</span>
  <span><?= $view->e($tool['name_ar']) ?></span>
</nav>

<header class="tool-head">
  <div class="tool-head-main">
    <svg class="icon lab-icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#<?= $view->e($lab['icon']) ?>"></use></svg>
    <div>
      <h1><?= $view->e($tool['name_ar']) ?></h1>
      <p class="page-sub"><?= $view->e($tool['desc_ar']) ?></p>
      <div class="tool-card-meta">
        <?php if ($tool['privacy'] === 'local'): ?>
          <span class="badge badge-local">🔒 <?= $view->e($lang->get('tool.local_badge')) ?></span>
        <?php else: ?>
          <span class="badge badge-server">☁ <?= $view->e($lang->get('tool.server_badge')) ?></span>
        <?php endif; ?>
        <a class="badge" href="/lab/<?= $view->e($lab['id']) ?>"><?= $view->e($lab['name_ar']) ?></a>
      </div>
    </div>
  </div>
  <div class="tool-head-actions">
    <button type="button" class="btn btn-ghost btn-icon" id="tool-favorite" aria-label="<?= $view->e($lang->get('tool.favorite_add')) ?>" aria-pressed="false" data-slug="<?= $view->e($tool['slug']) ?>" data-share-state="<?= !empty($tool['share_state']) ? 'true' : 'false' ?>">
      <svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#icon-star"></use></svg>
    </button>
    <button type="button" class="btn btn-secondary" id="tool-copy-link">
      <svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#icon-link"></use></svg>
      <?= $view->e($lang->get('tool.copy')) ?> الرابط
    </button>
  </div>
</header>

<div id="tool-root" class="tool-root" data-slug="<?= $view->e($tool['slug']) ?>" data-share-state="<?= !empty($tool['share_state']) ? 'true' : 'false' ?>"></div>

<?php if ($related !== []): ?>
  <section class="related" aria-labelledby="related-title">
    <h2 id="related-title"><?= $view->e($lang->get('tool.related')) ?></h2>
    <div class="tools-grid">
      <?php foreach ($related as $tool): ?>
        <?php require $viewsPath . '/partials/tool-card.php'; ?>
      <?php endforeach; ?>
    </div>
  </section>
<?php endif; ?>

<aside class="privacy-note">
  <svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#icon-lock"></use></svg>
  <?php if ($tool['privacy'] === 'local'): ?>
    <p>هذه الأداة تعمل بالكامل داخل متصفحك. مدخلاتك وملفاتك لا تخرج من جهازك.</p>
  <?php else: ?>
    <p>هذه الأداة تعالج على الخادم بمعالجة مؤقتة وحذف فوري، ولا يبقى أي أثر لمدخلاتك.</p>
  <?php endif; ?>
</aside>
