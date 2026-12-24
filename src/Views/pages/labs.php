<h1><?= $view->e($lang->get('nav.labs')) ?></h1>
<div class="labs-grid">
  <?php foreach ($labs as $lab): ?>
    <a class="lab-card lab-card-link" href="/lab/<?= $view->e($lab['id']) ?>">
      <svg class="icon lab-icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#<?= $view->e($lab['icon']) ?>"></use></svg>
      <h3><?= $view->e($lab['name_ar']) ?></h3>
      <p class="lab-counts">
        <span><?= $view->e($lang->get('home.registered_counter', ['count' => $lab['registered']])) ?></span>
        <span><?= $view->e($lang->get('home.ready_now', ['count' => $lab['done']])) ?></span>
      </p>
    </a>
  <?php endforeach; ?>
</div>
