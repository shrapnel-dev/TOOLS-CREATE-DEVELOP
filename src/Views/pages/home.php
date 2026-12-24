<section class="hero">
  <img class="hero-logo" src="<?= asset('assets/img/logo-full.svg') ?>" alt="SHATHAYA LABS — TOOLS CREATE DEVELOP" width="380" height="120">
  <h1><?= $view->e($lang->get('home.hero_title')) ?></h1>
  <p class="hero-subtitle"><?= $view->e($lang->get('home.hero_subtitle')) ?></p>
  <form class="hero-search js-search" action="/search" method="get" role="search">
    <svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#icon-search"></use></svg>
    <input type="search" name="q" placeholder="<?= $view->e($lang->get('nav.search_placeholder')) ?>" aria-label="<?= $view->e($lang->get('nav.search')) ?>" autocomplete="off">
    <div class="search-results" hidden></div>
  </form>
  <p class="hero-counter"><?= $view->e($lang->get('home.ready_counter', ['done' => $totalDone, 'total' => $total])) ?></p>
</section>

<section id="recent-row" aria-labelledby="recent-title" hidden>
  <h2 id="recent-title">الأكثر استخداماً لديك</h2>
  <div class="tools-grid" id="recent-list"></div>
</section>

<section id="favorites-row" aria-labelledby="fav-row-title" hidden>
  <h2 id="fav-row-title">مفضلتي</h2>
  <div class="tools-grid" id="fav-row-list"></div>
</section>

<section aria-labelledby="labs-title">
  <h2 id="labs-title"><?= $view->e($lang->get('home.labs_title')) ?></h2>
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
</section>

<p class="privacy-strip">
  <svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#icon-lock"></use></svg>
  <?= $view->e($lang->get('home.privacy_strip')) ?>
</p>
