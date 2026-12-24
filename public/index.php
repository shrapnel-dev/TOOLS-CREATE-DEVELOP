<?php

declare(strict_types=1);

define('ROOT', dirname(__DIR__));
define('PUBLIC_PATH', __DIR__);

ini_set('display_errors', getenv('APP_DEBUG') ? '1' : '0');
ini_set('log_errors', '1');

spl_autoload_register(function (string $class): void {
    foreach (['Core', 'Controllers'] as $dir) {
        $file = ROOT . '/src/' . $dir . '/' . $class . '.php';
        if (is_file($file)) {
            require $file;
            return;
        }
    }
});

function asset(string $path): string
{
    $file = PUBLIC_PATH . '/' . $path;
    $version = is_file($file) ? (string) filemtime($file) : '0';
    return '/' . $path . '?v=' . $version;
}

$registry = new ToolRegistry(ROOT . '/data/tools.json');
$view = new View(ROOT . '/src/Views');
$lang = new Lang(ROOT . '/src/lang/ar.json');
$controller = new PageController($registry, $view, $lang);

Security::sendHeaders();

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';

if ($path === '/api/bcrypt') {
  BcryptController::handle();
  return;
}

$router = new Router();
$router->get('/', fn() => $controller->home());
$router->get('/labs', fn() => $controller->labs());
$router->get('/lab/{lab}', fn($path, $m) => $controller->lab($m['lab']));
$router->get('/tools', fn() => $controller->toolsIndex());
$router->get('/tools/{slug}', fn($path, $m) => $controller->tool($m['slug']));
$router->get('/search', fn() => $controller->search());
$router->get('/about', fn() => $controller->about());
$router->get('/privacy', fn() => $controller->privacy());
$router->get('/settings', fn() => $controller->settings());
$router->get('/favorites', fn() => $controller->favorites());
$router->get('/history', fn() => $controller->history());
$router->get('/registry.json', fn() => $controller->registryJson());
$router->get('/sitemap.xml', fn() => $controller->sitemap());
$router->get('/404', fn() => $controller->notFound());

$result = $router->dispatch($path);
echo $result ?? $controller->notFound();
