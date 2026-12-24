<!doctype html>
<html lang="<?= $view->e($lang->locale()) ?>" dir="<?= $view->e($lang->dir()) ?>">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= $view->e($pageTitle) ?></title>
  <meta name="description" content="<?= $view->e($pageDescription) ?>">
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="<?= asset('assets/css/fonts.css') ?>">
  <link rel="stylesheet" href="<?= asset('assets/css/tokens.css') ?>">
  <link rel="stylesheet" href="<?= asset('assets/css/base.css') ?>">
  <link rel="stylesheet" href="<?= asset('assets/css/components.css') ?>">
  <link rel="stylesheet" href="<?= asset('assets/css/pages.css') ?>">
  <script src="<?= asset('assets/js/core/theme-init.js') ?>"></script>
</head>
<body class="<?= $view->e($bodyClass ?? '') ?>">
<?php require $viewsPath . '/partials/header.php'; ?>
<main id="main" class="container">
<?= $content ?>
</main>
<?php require $viewsPath . '/partials/footer.php'; ?>
<script src="<?= asset('assets/js/core/theme.js') ?>" defer></script>
</body>
</html>
