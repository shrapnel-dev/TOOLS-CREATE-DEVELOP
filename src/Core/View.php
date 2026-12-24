<?php

declare(strict_types=1);

final class View
{
    public function __construct(private string $viewsPath)
    {
    }

    /** @param array<string,mixed> $data */
    public function render(string $viewName, array $data = []): string
    {
        $file = $this->viewsPath . '/' . str_replace('.', '/', $viewName) . '.php';
        if (!is_file($file)) {
            throw new RuntimeException("View not found: {$viewName}");
        }
        $data['viewsPath'] = $this->viewsPath;
        extract($data, EXTR_SKIP);
        ob_start();
        require $file;
        return (string) ob_get_clean();
    }

    /** @param array<string,mixed> $data */
    public function renderLayout(string $viewName, array $data = []): string
    {
        $content = $this->render($viewName, $data);
        $data['content'] = $content;
        $data['viewsPath'] = $this->viewsPath;
        return $this->render('layouts.app', $data);
    }

    public function e(?string $value): string
    {
        return htmlspecialchars($value ?? '', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }
}
