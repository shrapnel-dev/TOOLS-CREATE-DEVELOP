<?php

declare(strict_types=1);

final class BcryptController
{
    public static function startSession(): void
    {
        if (session_status() !== PHP_SESSION_ACTIVE) {
            session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax']);
            session_start();
        }
    }

    public static function csrfToken(): string
    {
        self::startSession();
        if (empty($_SESSION['csrf']) || !is_string($_SESSION['csrf'])) {
            $_SESSION['csrf'] = bin2hex(random_bytes(32));
        }
        return $_SESSION['csrf'];
    }

    private static function respond(int $status, array $payload): void
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        Security::noStore();
        echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    }

    public static function handle(): void
    {
        if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
            self::respond(405, ['error' => 'الطريقة غير مسموحة.']);
            return;
        }
        self::startSession();
        $ip = $_SERVER['REMOTE_ADDR'] ?? 'cli';
        if (!RateLimiter::allow($ip, 30, 60)) {
            self::respond(429, ['error' => 'طلبات كثيرة في وقت قصير. انتظر لحظة ثم أعد المحاولة.']);
            return;
        }
        $token = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
        if (!is_string($token) || !hash_equals(self::csrfToken(), $token)) {
            self::respond(403, ['error' => 'الجلسة غير صالحة (CSRF). أعد تحميل الصفحة ثم أعد المحاولة.']);
            return;
        }
        $password = $_POST['password'] ?? '';
        if (!is_string($password) || strlen($password) > 200) {
            self::respond(422, ['error' => 'كلمة المرور يجب ألا تزيد عن 200 حرف.']);
            return;
        }
        $mode = $_POST['mode'] ?? 'hash';
        if ($mode === 'hash') {
            $rounds = (int) ($_POST['rounds'] ?? 12);
            if ($rounds < 10 || $rounds > 14) {
                self::respond(422, ['error' => 'عدد الجولات يجب أن يكون بين 10 و 14.']);
                return;
            }
            $hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => $rounds]);
            self::respond(200, ['hash' => $hash]);
            return;
        }
        if ($mode === 'verify') {
            $hash = $_POST['hash'] ?? '';
            if (!is_string($hash) || $hash === '') {
                self::respond(422, ['error' => 'أدخل الهاش للتحقق منه.']);
                return;
            }
            self::respond(200, ['valid' => password_verify($password, $hash)]);
            return;
        }
        self::respond(422, ['error' => 'وضع غير معروف.']);
    }
}
