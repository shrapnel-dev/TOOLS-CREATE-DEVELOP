<?php

declare(strict_types=1);

final class Router
{
    /** @var array<string, callable> */
    private array $routes = [];

    public function get(string $pattern, callable $handler): void
    {
        $this->routes[$pattern] = $handler;
    }

    public function dispatch(string $path): mixed
    {
        $path = '/' . trim($path, '/');
        if ($path !== '/' && array_key_exists($path, $this->routes)) {
            return ($this->routes[$path])($path);
        }
        if ($path === '/' && array_key_exists('/', $this->routes)) {
            return ($this->routes['/'])('/');
        }
        foreach ($this->routes as $pattern => $handler) {
            $regex = $this->toRegex($pattern);
            if ($regex !== null && preg_match($regex, $path, $matches) === 1) {
                return $handler($path, $matches);
            }
        }
        return null;
    }

    private function toRegex(string $pattern): ?string
    {
        if (!str_contains($pattern, '{')) {
            return null;
        }
        $regex = preg_replace('/\{([a-z_]+)\}/', '(?P<$1>[^/]+)', $pattern);
        return '#^' . $regex . '$#';
    }
}
