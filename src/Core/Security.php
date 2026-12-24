<?php

declare(strict_types=1);

final class Security
{
    public static function sendHeaders(): void
    {
        $headers = [
            'X-Content-Type-Options' => 'nosniff',
            'X-Frame-Options' => 'DENY',
            'Referrer-Policy' => 'strict-origin-when-cross-origin',
            'Permissions-Policy' => 'camera=(), microphone=(), geolocation=()',
            'Content-Security-Policy' => implode('; ', [
                "default-src 'self'",
                "script-src 'self'",
                "style-src 'self'",
                "font-src 'self'",
                "img-src 'self' data: blob:",
                "connect-src 'self'",
                "form-action 'self'",
                "base-uri 'self'",
                "frame-ancestors 'none'",
            ]),
        ];
        foreach ($headers as $name => $value) {
            header($name . ': ' . $value);
        }
    }

    public static function noStore(): void
    {
        header('Cache-Control: no-store');
    }
}
