<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="SHATHAYA LABS — الرئيسية">
      <img src="<?= asset('assets/img/logo-simple.svg') ?>" alt="SHATHAYA LABS" width="250" height="48">
    </a>
    <nav class="site-nav" aria-label="التنقل الرئيسي">
      <a href="/labs"><?= $view->e($lang->get('nav.labs')) ?></a>
      <a href="/tools"><?= $view->e($lang->get('nav.tools')) ?></a>
      <a href="/favorites"><?= $view->e($lang->get('nav.favorites')) ?></a>
      <a href="/history"><?= $view->e($lang->get('nav.history')) ?></a>
      <a href="/settings"><?= $view->e($lang->get('nav.settings')) ?></a>
      <button type="button" class="btn btn-ghost btn-icon" id="theme-toggle" aria-label="<?= $view->e($lang->get('common.theme_to_dark')) ?>">
        <svg class="icon icon-sun" aria-hidden="true"><use href="/assets/icons/sprite.svg#icon-sun"></use></svg>
        <svg class="icon icon-moon" aria-hidden="true"><use href="/assets/icons/sprite.svg#icon-moon"></use></svg>
      </button>
    </nav>
    <form class="header-search js-search" action="/search" method="get" role="search" id="header-search">
      <svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#icon-search"></use></svg>
      <input type="search" name="q" id="search-input" placeholder="<?= $view->e($lang->get('nav.search_placeholder')) ?>" aria-label="<?= $view->e($lang->get('nav.search')) ?>" autocomplete="off">
      <div class="search-results" id="search-results" hidden></div>
    </form>
  </div>
</header>
