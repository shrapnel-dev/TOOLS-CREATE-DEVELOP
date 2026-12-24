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
        $total = $this->registry->count();
        $totalDone = $this->registry->count('done');

        return $this->view->renderLayout('pages.home', [
            'lang' => $this->lang,
            'view' => $this->view,
            'pageTitle' => 'SHATHAYA LABS — أدوات عملية تعمل داخل متصفحك',
            'pageDescription' => $this->lang->get('site.description'),
            'labs' => $labs,
            'total' => $total,
            'totalDone' => $totalDone,
            'bodyClass' => 'page-home',
        ]);
    }

    public function notFound(): string
    {
        http_response_code(404);
        return $this->view->renderLayout('pages.404', [
            'lang' => $this->lang,
            'view' => $this->view,
            'pageTitle' => $this->lang->get('common.not_found_title') . ' | SHATHAYA LABS',
            'pageDescription' => $this->lang->get('common.not_found_text'),
            'bodyClass' => 'page-404',
        ]);
    }
}
