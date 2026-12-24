<?php

declare(strict_types=1);

define('ROOT', dirname(__DIR__));
define('PUBLIC_PATH', __DIR__);

ini_set('display_errors', '0');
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

$router = new Router();
$router->get('/', fn() => $controller->home());
$router->get('/404', fn() => $controller->notFound());

$result = $router->dispatch($path);
echo $result ?? $controller->notFound();
