<?php

declare(strict_types=1);

final class PageController
{
    public function __construct(
        private ToolRegistry $registry,
        private View $view,
        private Lang $lang,
    ) {
    }

    private function page(string $viewName, string $title, string $description, array $extra = []): string
    {
        $extra += [
            'pageJs' => 'assets/js/pages/' . substr($viewName, strlen('pages.')) . '.js',
            'bodyAttrs' => '',
        ];
        return $this->view->renderLayout($viewName, $extra + [
            'lang' => $this->lang,
            'view' => $this->view,
            'registry' => $this->registry,
            'pageTitle' => $title . ' | SHATHAYA LABS',
            'pageDescription' => $description,
        ]);
    }

    /** @return array<string,string> */
    private function kindLabels(): array
    {
        return [
            'convert' => 'محوّل', 'format' => 'منسّق', 'generate' => 'مولّد',
            'analyze' => 'محلّل', 'edit' => 'محرّر', 'reference' => 'مرجع', 'calculate' => 'حاسبة',
        ];
    }

    public function home(): string
    {
        $registered = $this->registry->registeredCountByLab();
        $done = $this->registry->doneCountByLab();
        $labs = [];
        foreach ($this->registry->labs() as $lab) {
            $labs[] = $lab + [
                'registered' => $registered[$lab['id']] ?? 0,
                'done' => $done[$lab['id']] ?? 0,
            ];
        }
        return $this->page('pages.home', 'SHATHAYA LABS — أدوات عملية تعمل داخل متصفحك', $this->lang->get('site.description'), [
            'labs' => $labs,
            'total' => $this->registry->count(),
            'totalDone' => $this->registry->count('done'),
            'bodyClass' => 'page-home',
        ]);
    }

    public function labs(): string
    {
        $registered = $this->registry->registeredCountByLab();
        $done = $this->registry->doneCountByLab();
        $labs = [];
        foreach ($this->registry->labs() as $lab) {
            $labs[] = $lab + [
                'registered' => $registered[$lab['id']] ?? 0,
                'done' => $done[$lab['id']] ?? 0,
            ];
        }
        return $this->page('pages.labs', $this->lang->get('nav.labs'), $this->lang->get('site.description'), [
            'labs' => $labs,
            'bodyClass' => 'page-labs',
        ]);
    }

    public function lab(string $id): string
    {
        $lab = $this->registry->findLab($id);
        if ($lab === null) {
            return $this->notFound();
        }
        $filters = [
            'kind' => $_GET['kind'] ?? null,
            'engine' => $_GET['engine'] ?? null,
            'privacy' => $_GET['privacy'] ?? null,
        ];
        $tools = $this->registry->filter($id, $filters['kind'], $filters['engine'], $filters['privacy']);
        return $this->page('pages.lab', $lab['name_ar'], $lab['name_ar'] . ' — SHATHAYA LABS', [
            'lab' => $lab,
            'tools' => $tools,
            'filters' => $filters,
            'kinds' => $this->kindLabels(),
            'pageJs' => 'assets/js/core/filters.js',
            'bodyClass' => 'page-lab',
        ]);
    }

    public function toolsIndex(): string
    {
        $page = max(1, (int) ($_GET['page'] ?? 1));
        $perPage = 60;
        $lab = $_GET['lab'] ?? null;
        $kind = $_GET['kind'] ?? null;
        $engine = $_GET['engine'] ?? null;
        $privacy = $_GET['privacy'] ?? null;
        if ($lab !== null && $this->registry->findLab($lab) === null) {
            $lab = null;
        }
        $tools = $this->registry->filter($lab, $kind, $engine, $privacy);
        $total = count($tools);
        $tools = array_slice($tools, ($page - 1) * $perPage, $perPage);
        return $this->page('pages.tools', $this->lang->get('nav.tools'), $this->lang->get('site.description'), [
            'tools' => $tools,
            'total' => $total,
            'page' => $page,
            'perPage' => $perPage,
            'filters' => ['lab' => $lab, 'kind' => $kind, 'engine' => $engine, 'privacy' => $privacy],
            'labs' => $this->registry->labs(),
            'kinds' => $this->kindLabels(),
            'pageJs' => 'assets/js/core/filters.js',
            'bodyClass' => 'page-tools',
        ]);
    }

    public function search(): string
    {
        $q = trim((string) ($_GET['q'] ?? ''));
        $results = $q === '' ? [] : $this->registry->search($q);
        return $this->page('pages.search', $q === '' ? $this->lang->get('nav.search') : 'بحث: ' . $q, $this->lang->get('site.description'), [
            'q' => $q,
            'results' => $results,
            'bodyClass' => 'page-search',
        ]);
    }

    public function about(): string
    {
        return $this->page('pages.about', $this->lang->get('nav.about'), $this->lang->get('site.description'), [
            'bodyClass' => 'page-about',
        ]);
    }

    public function privacy(): string
    {
        return $this->page('pages.privacy', $this->lang->get('nav.privacy'), $this->lang->get('site.description'), [
            'bodyClass' => 'page-privacy',
        ]);
    }

    public function settings(): string
    {
        return $this->page('pages.settings', $this->lang->get('nav.settings'), $this->lang->get('site.description'), [
            'bodyClass' => 'page-settings',
        ]);
    }

    public function favorites(): string
    {
        return $this->page('pages.favorites', $this->lang->get('nav.favorites'), $this->lang->get('site.description'), [
            'bodyClass' => 'page-favorites',
        ]);
    }

    public function history(): string
    {
        return $this->page('pages.history', $this->lang->get('nav.history'), $this->lang->get('site.description'), [
            'bodyClass' => 'page-history',
        ]);
    }

    public function tool(string $slug): string
    {
        $tool = $this->registry->findBySlug($slug);
        if ($tool === null || $tool['status'] !== 'done') {
            return $this->notFound();
        }
        $lab = $this->registry->findLab($tool['lab']);
        $title = $tool['name_ar'] . ' — مجاناً وبدون تسجيل';
        $bodyAttrs = 'data-tool-slug="' . htmlspecialchars($slug, ENT_QUOTES) . '"';
        if ($slug === 'bcrypt-hash') {
            $bodyAttrs .= ' data-csrf-token="' . htmlspecialchars(BcryptController::csrfToken(), ENT_QUOTES) . '"';
        }
        return $this->page('pages.tool', $title, $tool['desc_ar'], [
            'tool' => $tool,
            'lab' => $lab,
            'related' => $this->registry->related($slug),
            'bodyClass' => 'page-tool',
            'bodyAttrs' => $bodyAttrs,
        ]);
    }

    public function sitemap(): string
    {
        $host = $_SERVER['HTTP_HOST'] ?? 'localhost:8080';
        if (!preg_match('/^[a-zA-Z0-9.:-]+$/', $host)) {
            $host = 'localhost:8080';
        }
        $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['SERVER_PORT'] ?? '') === '443');
        $base = ($https ? 'https' : 'http') . '://' . $host;
        $paths = ['/', '/labs', '/tools', '/about', '/privacy', '/settings'];
        foreach ($this->registry->labs() as $lab) {
            $paths[] = '/lab/' . $lab['id'];
        }
        foreach ($this->registry->filter(null, null, null, null, 'done') as $tool) {
            $paths[] = '/tools/' . $tool['slug'];
        }
        $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
        foreach ($paths as $path) {
            $xml .= '  <url><loc>' . htmlspecialchars($base . $path, ENT_XML1 | ENT_QUOTES, 'UTF-8') . '</loc></url>' . "\n";
        }
        $xml .= '</urlset>' . "\n";
        header('Content-Type: application/xml; charset=utf-8');
        return $xml;
    }

    public function registryJson(): string
    {
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: public, max-age=60');
        $tools = array_map(function (array $tool): array {
            unset($tool['_score']);
            return $tool;
        }, $this->registry->all());
        return json_encode(['labs' => $this->registry->labs(), 'tools' => $tools], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }

    public function notFound(): string
    {
        http_response_code(404);
        return $this->page('pages.404', $this->lang->get('common.not_found_title'), $this->lang->get('common.not_found_text'), [
            'bodyClass' => 'page-404',
        ]);
    }
}
