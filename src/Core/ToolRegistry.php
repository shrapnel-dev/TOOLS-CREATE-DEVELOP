<?php

declare(strict_types=1);

final class ToolRegistry
{
    /** @var array{labs: list<array{id:string,name_ar:string,name_en:string,icon:string}>, tools: list<array<string,mixed>>} */
    private array $data;

    public function __construct(private string $path)
    {
        $raw = file_get_contents($path);
        if ($raw === false) {
            throw new RuntimeException("Cannot read registry: {$path}");
        }
        $data = json_decode($raw, true);
        if (!is_array($data) || !isset($data['labs'], $data['tools'])) {
            throw new RuntimeException("Invalid registry structure: {$path}");
        }
        $this->data = $data;
    }

    /** @return list<array<string,mixed>> */
    public function all(): array
    {
        return $this->data['tools'];
    }

    /** @return list<array{id:string,name_ar:string,name_en:string,icon:string}> */
    public function labs(): array
    {
        return $this->data['labs'];
    }

    /** @return array<string,mixed>|null */
    public function findBySlug(string $slug): ?array
    {
        foreach ($this->data['tools'] as $tool) {
            if ($tool['slug'] === $slug) {
                return $tool;
            }
        }
        return null;
    }

    /** @return array<string,mixed>|null */
    public function findLab(string $id): ?array
    {
        foreach ($this->data['labs'] as $lab) {
            if ($lab['id'] === $id) {
                return $lab;
            }
        }
        return null;
    }

    public function count(?string $status = null, ?string $lab = null): int
    {
        return count($this->filter($lab, null, null, null, $status));
    }

    /** @return array<string,int> */
    public function doneCountByLab(): array
    {
        $counts = [];
        foreach ($this->data['labs'] as $lab) {
            $counts[$lab['id']] = $this->count('done', $lab['id']);
        }
        return $counts;
    }

    /** @return array<string,int> */
    public function registeredCountByLab(): array
    {
        $counts = [];
        foreach ($this->data['labs'] as $lab) {
            $counts[$lab['id']] = $this->count(null, $lab['id']);
        }
        return $counts;
    }

    public static function normalizeAr(string $text): string
    {
        $text = mb_strtolower($text);
        $text = preg_replace('/[\x{064B}-\x{065F}\x{0670}]/u', '', $text) ?? $text;
        $text = str_replace(['أ', 'إ', 'آ', 'ة', 'ى', 'ؤ', 'ئ'], ['ا', 'ا', 'ا', 'ه', 'ي', 'و', 'ي'], $text);
        return trim(preg_replace('/\s+/u', ' ', $text) ?? $text);
    }

    /**
     * @return list<array<string,mixed>>
     * ترجيح: تطابق كامل بالاسم 10 > بداية الاسم 6 > كلمات مفتاحية 4 > الوصف 2
     */
    public function search(string $query): array
    {
        $q = self::normalizeAr($query);
        if ($q === '') {
            return [];
        }
        $scored = [];
        foreach ($this->data['tools'] as $tool) {
            $name = self::normalizeAr($tool['name_ar'] . ' ' . $tool['name_en']);
            $score = 0;
            if ($name === $q) {
                $score = 10;
            } elseif (str_starts_with($name, $q) || str_contains($name, $q)) {
                $score = 6;
            }
            foreach (array_merge($tool['keywords_ar'] ?? [], $tool['keywords_en'] ?? []) as $kw) {
                if (str_contains(self::normalizeAr($kw), $q)) {
                    $score = max($score, 4);
                }
            }
            if ($score === 0 && str_contains(self::normalizeAr($tool['desc_ar']), $q)) {
                $score = 2;
            }
            if ($score > 0) {
                $tool['_score'] = $score;
                $scored[] = $tool;
            }
        }
        usort($scored, fn($a, $b) => $b['_score'] <=> $a['_score']);
        return $scored;
    }

    /** @return list<array<string,mixed>> */
    public function filter(?string $lab = null, ?string $kind = null, ?string $engine = null, ?string $privacy = null, ?string $status = null): array
    {
        return array_values(array_filter($this->data['tools'], function (array $tool) use ($lab, $kind, $engine, $privacy, $status): bool {
            if ($lab !== null && $tool['lab'] !== $lab) {
                return false;
            }
            if ($kind !== null && $tool['kind'] !== $kind) {
                return false;
            }
            if ($engine !== null && $tool['engine'] !== $engine) {
                return false;
            }
            if ($privacy !== null && $tool['privacy'] !== $privacy) {
                return false;
            }
            if ($status !== null && $tool['status'] !== $status) {
                return false;
            }
            return true;
        }));
    }

    /** @return list<array<string,mixed>> */
    public function related(string $slug, int $limit = 4): array
    {
        $tool = $this->findBySlug($slug);
        if ($tool === null) {
            return [];
        }
        $related = $this->filter($tool['lab'], null, null, null, 'done');
        $related = array_values(array_filter($related, fn($t) => $t['slug'] !== $slug));
        return array_slice($related, 0, $limit);
    }
}
