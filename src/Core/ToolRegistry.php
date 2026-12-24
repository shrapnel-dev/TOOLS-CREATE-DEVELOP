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

    public function count(?string $status = null, ?string $lab = null): int
    {
        $count = 0;
        foreach ($this->data['tools'] as $tool) {
            if ($status !== null && $tool['status'] !== $status) {
                continue;
            }
            if ($lab !== null && $tool['lab'] !== $lab) {
                continue;
            }
            $count++;
        }
        return $count;
    }

    /** @return array<string,int> عدد الأدوات الجاهزة (done) لكل مختبر */
    public function doneCountByLab(): array
    {
        $counts = [];
        foreach ($this->data['labs'] as $lab) {
            $counts[$lab['id']] = $this->count('done', $lab['id']);
        }
        return $counts;
    }

    /** @return array<string,int> عدد الأدوات المسجلة لكل مختبر */
    public function registeredCountByLab(): array
    {
        $counts = [];
        foreach ($this->data['labs'] as $lab) {
            $counts[$lab['id']] = $this->count(null, $lab['id']);
        }
        return $counts;
    }
}
