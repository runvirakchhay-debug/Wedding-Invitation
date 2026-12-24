<?php
declare(strict_types=1);

define('WEDDING_MAIL_ENTRY', true);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $payload): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function clean_header_value(string $value): string
{
    return trim((string) preg_replace('/[\r\n]+/', ' ', $value));
}

function encode_mime_header(string $value): string
{
    $clean = clean_header_value($value);
    if ($clean === '') {
        return '';
    }
    return '=?UTF-8?B?' . base64_encode($clean) . '?=';
}

function str_len(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

function check_rate_limit(int $maxRequests, int $windowSeconds, bool $record = false): bool
{
    $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
    $dir = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'wedding_note_rate';
    if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) {
        // Fail open if temp directory is unavailable on a restricted host.
        return true;
    }

    $file = $dir . DIRECTORY_SEPARATOR . hash('sha256', $ip) . '.json';
    $now = time();
    $cutoff = $now - $windowSeconds;
    $timestamps = [];

    $fp = @fopen($file, 'c+');
    if ($fp === false) {
        return true;
    }

    try {
        if (!flock($fp, LOCK_EX)) {
            return true;
        }
        $raw = stream_get_contents($fp);
        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                foreach ($decoded as $ts) {
                    if (is_int($ts) && $ts >= $cutoff) {
                        $timestamps[] = $ts;
                    }
                }
            }
        }

        if (count($timestamps) >= $maxRequests) {
            return false;
        }

        if ($record) {
            $timestamps[] = $now;
            ftruncate($fp, 0);
            rewind($fp);
            fwrite($fp, (string) json_encode($timestamps));
            fflush($fp);
        }
        return true;
    } finally {
        flock($fp, LOCK_UN);
        fclose($fp);
    }
}

function smtp_read($socket): string
{
    $response = '';
    while (!feof($socket)) {
        $line = fgets($socket, 515);
        if ($line === false) {
            break;
        }
        $response .= $line;
        if (strlen($line) >= 4 && $line[3] === ' ') {
            break;
        }
    }
    return $response;
}

function smtp_expect($socket, array $codes, string $stage): string
{
    $response = smtp_read($socket);
    $code = (int) substr($response, 0, 3);
    if (!in_array($code, $codes, true)) {
        throw new RuntimeException("SMTP error at {$stage}: unexpected response code {$code}");
    }
    return $response;
}

function smtp_command($socket, string $command, array $codes, string $stage): string
{
    if (fwrite($socket, $command . "\r\n") === false) {
        throw new RuntimeException("SMTP write failed at {$stage}");
    }
    return smtp_expect($socket, $codes, $stage);
}

function send_via_smtp(array $config, string $toEmail, string $toName, string $subject, string $body, string $replyToEmail = '', string $replyToName = ''): void
{
    $host = trim((string) ($config['smtp_host'] ?? ''));
    $port = (int) ($config['smtp_port'] ?? 587);
    $secure = strtolower((string) ($config['smtp_secure'] ?? 'tls'));
    $user = (string) ($config['smtp_user'] ?? '');
    $pass = (string) ($config['smtp_pass'] ?? '');
    if (stripos($host, 'gmail.com') !== false) {
        // Google displays 16-character App Passwords with spaces; SMTP expects no spaces.
        $pass = str_replace(' ', '', $pass);
    }
    $fromEmail = trim((string) ($config['from_email'] ?: $user));
    $fromName = clean_header_value((string) ($config['from_name'] ?? 'Wedding Invitation Website'));

    if ($host === '' || $port <= 0 || $user === '' || $pass === '' || !filter_var($fromEmail, FILTER_VALIDATE_EMAIL)) {
        throw new RuntimeException('SMTP credentials are not configured.');
    }

    $transport = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;
    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
            'allow_self_signed' => false,
        ],
    ]);

    $socket = @stream_socket_client($transport, $errno, $errstr, 12, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) {
        throw new RuntimeException("SMTP connection failed ({$errno}): {$errstr}");
    }

    stream_set_timeout($socket, 12);

    try {
        smtp_expect($socket, [220], 'greeting');
        $ehloHost = preg_replace('/[^a-zA-Z0-9.\-]/', '', (string) ($_SERVER['SERVER_NAME'] ?? 'localhost')) ?: 'localhost';
        smtp_command($socket, "EHLO {$ehloHost}", [250], 'EHLO');

        if ($secure === 'tls') {
            smtp_command($socket, 'STARTTLS', [220], 'STARTTLS');
            $cryptoMethod = STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT;
            if (defined('STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT')) {
                $cryptoMethod |= STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT;
            }
            if (!stream_socket_enable_crypto($socket, true, $cryptoMethod)) {
                throw new RuntimeException('Failed to enable TLS encryption.');
            }
            smtp_command($socket, "EHLO {$ehloHost}", [250], 'EHLO after TLS');
        }

        smtp_command($socket, 'AUTH LOGIN', [334], 'AUTH LOGIN');
        smtp_command($socket, base64_encode($user), [334], 'SMTP username');
        smtp_command($socket, base64_encode($pass), [235], 'SMTP password');

        smtp_command($socket, "MAIL FROM:<{$fromEmail}>", [250], 'MAIL FROM');
        smtp_command($socket, "RCPT TO:<{$toEmail}>", [250, 251], 'RCPT TO');
        smtp_command($socket, 'DATA', [354], 'DATA');

        $headers = [
            'Date: ' . date('r'),
            'From: ' . encode_mime_header($fromName) . " <{$fromEmail}>",
            'To: ' . ($toName !== '' ? encode_mime_header($toName) . " <{$toEmail}>" : "<{$toEmail}>"),
            'Subject: ' . encode_mime_header($subject),
            'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . $ehloHost . '>',
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: 8bit',
        ];
        if ($replyToEmail !== '' && filter_var($replyToEmail, FILTER_VALIDATE_EMAIL)) {
            $replyHeader = $replyToName !== ''
                ? encode_mime_header($replyToName) . " <{$replyToEmail}>"
                : "<{$replyToEmail}>";
            $headers[] = 'Reply-To: ' . $replyHeader;
        }

        $normalizedBody = str_replace(["\r\n", "\r"], "\n", $body);
        $normalizedBody = str_replace("\n", "\r\n", $normalizedBody);
        // RFC 5321 dot-stuffing
        $normalizedBody = (string) preg_replace('/^\./m', '..', $normalizedBody);

        $message = implode("\r\n", $headers) . "\r\n\r\n" . $normalizedBody . "\r\n.";
        if (fwrite($socket, $message . "\r\n") === false) {
            throw new RuntimeException('Failed to write email body.');
        }
        smtp_expect($socket, [250], 'DATA end');
        @fwrite($socket, "QUIT\r\n");
    } finally {
        fclose($socket);
    }
}

function send_via_php_mail(array $config, string $toEmail, string $subject, string $body, string $replyToEmail = '', string $replyToName = ''): void
{
    $host = preg_replace('/[^a-zA-Z0-9.\-]/', '', (string) ($_SERVER['SERVER_NAME'] ?? 'localhost')) ?: 'localhost';
    $fromEmail = trim((string) ($config['from_email'] ?: "noreply@{$host}"));
    $fromName = clean_header_value((string) ($config['from_name'] ?? 'Wedding Invitation Website'));

    if (!filter_var($fromEmail, FILTER_VALIDATE_EMAIL)) {
        $fromEmail = 'noreply@example.com';
    }

    $headers = [
        'From: ' . encode_mime_header($fromName) . " <{$fromEmail}>",
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
    ];
    if ($replyToEmail !== '' && filter_var($replyToEmail, FILTER_VALIDATE_EMAIL)) {
        $replyHeader = $replyToName !== ''
            ? encode_mime_header($replyToName) . " <{$replyToEmail}>"
            : "<{$replyToEmail}>";
        $headers[] = 'Reply-To: ' . $replyHeader;
    }

    $normalizedBody = str_replace(["\r\n", "\r"], "\n", $body);
    $sent = @mail($toEmail, encode_mime_header($subject), $normalizedBody, implode("\r\n", $headers));
    if (!$sent) {
        throw new RuntimeException('PHP mail() could not send the message. Configure SMTP in mail-config.php.');
    }
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'code' => 'method_not_allowed', 'error' => 'Method not allowed.']);
}

$configPath = __DIR__ . DIRECTORY_SEPARATOR . 'mail-config.php';
if (!is_file($configPath)) {
    error_log('Missing mail-config.php');
    respond(500, ['ok' => false, 'code' => 'config_error', 'error' => 'Email service is not configured yet.']);
}
$config = require $configPath;

$recipientEmail = trim((string) ($config['recipient_email'] ?? ''));
$recipientName = clean_header_value((string) ($config['recipient_name'] ?? ''));
if ($recipientEmail === '' || !filter_var($recipientEmail, FILTER_VALIDATE_EMAIL)) {
    error_log('Invalid recipient_email in mail-config.php');
    respond(500, ['ok' => false, 'code' => 'config_error', 'error' => 'Email service is not configured yet.']);
}

// Honeypot spam check: silently pretend success so bots do not retry.
$honeypot = trim((string) ($_POST['website'] ?? ''));
if ($honeypot !== '') {
    respond(200, ['ok' => true, 'message' => 'Thank you for your note!']);
}

// Minimum form fill-time spam check.
$minSeconds = max(0, (int) ($config['min_submit_seconds'] ?? 2));
$loadedAtRaw = trim((string) ($_POST['form_loaded_at'] ?? ''));
if ($loadedAtRaw !== '' && ctype_digit($loadedAtRaw)) {
    $elapsed = time() - (int) $loadedAtRaw;
    if ($elapsed >= 0 && $elapsed < $minSeconds) {
        respond(429, ['ok' => false, 'code' => 'too_fast', 'error' => 'Please take a moment before sending your message.']);
    }
}

// Basic per-IP rate limiting.
$maxRequests = max(1, (int) ($config['rate_limit_max'] ?? 5));
$windowSeconds = max(60, (int) ($config['rate_limit_window_secs'] ?? 600));
if (!check_rate_limit($maxRequests, $windowSeconds)) {
    respond(429, ['ok' => false, 'code' => 'rate_limited', 'error' => 'Too many messages sent recently. Please try again in a few minutes.']);
}

$formType = (string) ($_POST['form_type'] ?? 'note');

if ($formType === 'rsvp') {
    $name = clean_header_value((string) ($_POST['name'] ?? ''));
    $email = clean_header_value((string) ($_POST['email'] ?? ''));
    $attendance = (string) ($_POST['attendance'] ?? 'yes');
    $guestCount = (string) ($_POST['guestCount'] ?? '1');
    $note = trim((string) ($_POST['note'] ?? ''));

    if ($name === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        respond(422, ['ok' => false, 'code' => 'validation_error', 'error' => 'Please enter your name and a valid email address.']);
    }
    if (str_len($name) > 100 || str_len($note) > 2000) {
        respond(422, ['ok' => false, 'code' => 'validation_error', 'error' => 'Your name or note is too long.']);
    }

    $attendanceText = $attendance === 'yes' ? 'Joyfully accepts' : 'Regretfully declines';
    $guestsText = $attendance === 'yes' ? (string) max(1, min(20, (int) $guestCount)) : '0';
    $subject = "Wedding RSVP from {$name}";
    $body = "You received a new RSVP from your wedding invitation website.\n\n"
        . "Name: {$name}\n"
        . "Email: {$email}\n"
        . "Attendance: {$attendanceText}\n"
        . "Number of guests: {$guestsText}\n\n"
        . "Wish / Note:\n" . ($note !== '' ? $note : '(No note written)') . "\n\n"
        . "Sent at: " . date('Y-m-d H:i:s T') . "\n";
    $replyToEmail = $email;
    $replyToName = $name;
    $successMessage = 'Thank you! Your RSVP has been sent.';
} else {
    $guestName = clean_header_value((string) ($_POST['guestName'] ?? ''));
    $message = trim((string) ($_POST['message'] ?? ''));

    if ($guestName === '' || $message === '') {
        respond(422, ['ok' => false, 'code' => 'validation_error', 'error' => 'Please fill in both your name and your message.']);
    }
    if (str_len($guestName) > 100) {
        respond(422, ['ok' => false, 'code' => 'validation_error', 'error' => 'Please enter a shorter name (max 100 characters).']);
    }
    if (str_len($message) > 2000) {
        respond(422, ['ok' => false, 'code' => 'validation_error', 'error' => 'Please keep your message under 2,000 characters.']);
    }

    $subject = "Wedding Note from {$guestName}";
    $body = "You received a personal wedding note from your invitation website.\n\n"
        . "Guest Name: {$guestName}\n\n"
        . "Message:\n{$message}\n\n"
        . "Sent at: " . date('Y-m-d H:i:s T') . "\n";
    $replyToEmail = '';
    $replyToName = '';
    $successMessage = "Thank you, {$guestName}! Your note has been sent.";
}

try {
    $smtpEnabled = !empty($config['smtp_enabled']);
    if ($smtpEnabled) {
        send_via_smtp($config, $recipientEmail, $recipientName, $subject, $body, $replyToEmail, $replyToName);
    } else {
        send_via_php_mail($config, $recipientEmail, $subject, $body, $replyToEmail, $replyToName);
    }
    check_rate_limit($maxRequests, $windowSeconds, true);
    respond(200, ['ok' => true, 'message' => $successMessage]);
} catch (Throwable $e) {
    error_log('Wedding mail send error: ' . $e->getMessage());
    respond(500, [
        'ok' => false,
        'code' => 'send_failed',
        'error' => 'Sorry, your message could not be sent right now. Please try again in a moment.',
    ]);
}
