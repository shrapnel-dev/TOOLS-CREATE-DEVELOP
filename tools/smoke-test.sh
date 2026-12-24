#!/usr/bin/env bash
# فحص دخان محلي: يشغّل php -S ويختبر المسارات والترويسات والأصول الثابتة.
# الاستخدام: PHP_BIN=/path/to/php bash tools/smoke-test.sh
set -u

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PHP_BIN="${PHP_BIN:-php}"
SMOKE_PORT="${SMOKE_PORT:-8091}"
BASE="http://127.0.0.1:$SMOKE_PORT"

"$PHP_BIN" -S 127.0.0.1:$SMOKE_PORT -t "$ROOT/public" >/tmp/shathaya-php-server.log 2>&1 &
SERVER_PID=$!
trap 'kill $SERVER_PID 2>/dev/null' EXIT
sleep 1

fail=0
check() {
  local name="$1" expected="$2" actual="$3"
  if [ "$expected" = "$actual" ]; then
    echo "PASS: $name ($actual)"
  else
    echo "FAIL: $name — expected $expected, got $actual"
    fail=1
  fi
}

code=$(curl -s -o /tmp/home.html -w '%{http_code}' "$BASE/")
check "GET /" "200" "$code"
grep -q 'SHATHAYA LABS' /tmp/home.html && echo "PASS: home contains brand" || { echo "FAIL: home brand missing"; fail=1; }
grep -q 'lab-develop' /tmp/home.html && echo "PASS: home contains 8 labs grid" || { echo "FAIL: labs grid missing"; fail=1; }
grep -c 'lab-card' /tmp/home.html | grep -q '^8$' && echo "PASS: exactly 8 lab cards" || { echo "FAIL: lab card count"; fail=1; }

code=$(curl -s -o /tmp/404.html -w '%{http_code}' "$BASE/no-such-page")
check "GET /no-such-page" "404" "$code"
code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/tools/json-formatter")
check "GET /tools/json-formatter" "200" "$code"
code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/tools/pdf-to-images")
check "GET /tools/pdf-to-images (blocked tool stays unavailable)" "404" "$code"

for asset in assets/css/tokens.css assets/css/base.css assets/css/components.css assets/css/pages.css assets/css/fonts.css assets/js/core/theme.js assets/js/core/theme-init.js assets/js/core/store.js assets/js/core/vendor.js assets/vendor/pdf-lib.min.js assets/vendor/qrcode.js assets/vendor/jsQR.js assets/vendor/jszip.min.js assets/icons/sprite.svg assets/img/logo-full.svg assets/img/logo-simple.svg assets/img/favicon.svg assets/fonts/Cairo-arabic.woff2; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/$asset")
  check "GET /$asset" "200" "$code"
done

headers=$(curl -s -I "$BASE/")
echo "$headers" | grep -qi 'X-Content-Type-Options: nosniff' && echo "PASS: nosniff header" || { echo "FAIL: nosniff header"; fail=1; }
echo "$headers" | grep -qi 'X-Frame-Options: DENY' && echo "PASS: X-Frame-Options header" || { echo "FAIL: X-Frame-Options header"; fail=1; }
echo "$headers" | grep -qi 'Content-Security-Policy:' && echo "PASS: CSP header" || { echo "FAIL: CSP header"; fail=1; }
echo "$headers" | grep -qi 'Permissions-Policy:' && echo "PASS: Permissions-Policy header" || { echo "FAIL: Permissions-Policy header"; fail=1; }
echo "$headers" | grep -qi 'Referrer-Policy: strict-origin-when-cross-origin' && echo "PASS: Referrer-Policy header" || { echo "FAIL: Referrer-Policy header"; fail=1; }

if [ "$fail" -eq 0 ]; then
  echo "ALL SMOKE TESTS PASSED"
else
  echo "SMOKE TESTS FAILED"
fi
exit $fail
