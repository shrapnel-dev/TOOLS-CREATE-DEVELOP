<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="SHATHAYA LABS — الرئيسية">
      <img src="<?= asset('assets/img/logo-simple.svg') ?>" alt="SHATHAYA LABS" width="250" height="48">
    </a>
    <nav class="site-nav" aria-label="التنقل الرئيسي">
      <a href="/"><?= $view->e($lang->get('nav.home')) ?></a>
      <button type="button" class="btn btn-ghost btn-icon" id="theme-toggle" aria-label="<?= $view->e($lang->get('common.theme_to_dark')) ?>">
        <svg class="icon icon-sun" aria-hidden="true"><use href="/assets/icons/sprite.svg#icon-sun"></use></svg>
        <svg class="icon icon-moon" aria-hidden="true"><use href="/assets/icons/sprite.svg#icon-moon"></use></svg>
      </button>
    </nav>
  </div>
</header>
