<?php

declare(strict_types=1);

final class RateLimiter
{
    public static function allow(string $ip, int $max = 30, int $windowSeconds = 60): bool
    {
        $file = sys_get_temp_dir() . '/shathaya-rl-' . hash('sha256', $ip) . '.json';
        $fp = fopen($file, 'c+');
        if ($fp === false) {
            return true;
        }
        flock($fp, LOCK_EX);
        $raw = stream_get_contents($fp);
        $data = $raw ? json_decode($raw, true) : null;
        $now = time();
        $times = is_array($data) && isset($data['times']) && is_array($data['times']) ? $data['times'] : [];
        $times = array_values(array_filter($times, fn($t) => is_int($t) && $t > $now - $windowSeconds));
        if (count($times) >= $max) {
            flock($fp, LOCK_UN);
            fclose($fp);
            return false;
        }
        $times[] = $now;
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, json_encode(['times' => $times]));
        fflush($fp);
        flock($fp, LOCK_UN);
        fclose($fp);
        return true;
    }
}
