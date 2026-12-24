<?php

declare(strict_types=1);

final class Lang
{
    /** @var array<string,mixed> */
    private array $strings;

    public function __construct(string $file, private string $locale = 'ar')
    {
        $raw = file_get_contents($file);
        if ($raw === false) {
            throw new RuntimeException("Cannot read lang file: {$file}");
        }
        $strings = json_decode($raw, true);
        if (!is_array($strings)) {
            throw new RuntimeException("Invalid lang file: {$file}");
        }
        $this->strings = $strings;
    }

    public function get(string $key, array $params = []): string
    {
        $value = $this->strings;
        foreach (explode('.', $key) as $segment) {
            if (!is_array($value) || !array_key_exists($segment, $value)) {
                return $key;
            }
            $value = $value[$segment];
        }
        if (!is_string($value)) {
            return $key;
        }
        foreach ($params as $name => $replacement) {
            $value = str_replace('{' . $name . '}', (string) $replacement, $value);
        }
        return $value;
    }

    public function dir(): string
    {
        return (string) ($this->strings['dir'] ?? 'rtl');
    }

    public function locale(): string
    {
        return $this->locale;
    }
}
