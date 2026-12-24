<?php

declare(strict_types=1);

require dirname(__DIR__, 2) . '/src/Core/RateLimiter.php';

$passed = 0;
$failed = 0;
function check(string $name, bool $condition): void
{
    global $passed, $failed;
    if ($condition) {
        $passed++;
        echo "PASS: $name\n";
    } else {
        $failed++;
        echo "FAIL: $name\n";
    }
}

$hash = password_hash('secret-password', PASSWORD_BCRYPT, ['cost' => 10]);
check('bcrypt hash format', str_starts_with($hash, '$2y$10$'));
check('bcrypt verify correct', password_verify('secret-password', $hash));
check('bcrypt verify wrong rejected', !password_verify('wrong-password', $hash));

$ip = 'test-' . bin2hex(random_bytes(4));
$allowed = true;
for ($i = 0; $i < 30; $i++) {
    $allowed = $allowed && RateLimiter::allow($ip, 30, 60);
}
check('rate limit allows 30 requests', $allowed);
check('rate limit blocks 31st', !RateLimiter::allow($ip, 30, 60));

echo "Results: $passed passed, $failed failed.\n";
exit($failed === 0 ? 0 : 1);
