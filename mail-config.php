<?php
declare(strict_types=1);

if (!defined('WEDDING_MAIL_ENTRY')) {
    http_response_code(403);
    exit('Forbidden');
}

/*
 * Server-only email configuration.
 * This file is blocked from web browsers by .htaccess and the guard above.
 * Do NOT commit real SMTP passwords to a public Git repository.
 */
return [
    // Your personal email address (never sent to the browser).
    'recipient_email' => getenv('WEDDING_RECIPIENT_EMAIL') ?: 'runvirakchhay@gmail.com',
    'recipient_name'  => getenv('WEDDING_RECIPIENT_NAME') ?: 'Phat Narin & Pring Chroueb',

    // Sender header used for outgoing emails.
    // With Gmail SMTP, set this to the same Gmail address as smtp_user.
    'from_email'      => getenv('SMTP_FROM_EMAIL') ?: 'runvirakchhay@gmail.com',
    'from_name'       => getenv('SMTP_FROM_NAME') ?: 'Wedding Invitation Website',

    // Set smtp_enabled to true and fill in SMTP credentials (required on local XAMPP).
    // When false, PHP's built-in mail() is used (works on some live web hosts).
    'smtp_enabled'    => filter_var(getenv('SMTP_ENABLED') ?: 'true', FILTER_VALIDATE_BOOLEAN),
    'smtp_host'       => getenv('SMTP_HOST') ?: 'smtp.gmail.com',
    'smtp_port'       => (int) (getenv('SMTP_PORT') ?: 587),
    'smtp_secure'     => strtolower((string) (getenv('SMTP_SECURE') ?: 'tls')), // 'tls' (587) or 'ssl' (465)
    'smtp_user'       => getenv('SMTP_USER') ?: 'runvirakchhay@gmail.com',
    // Paste your 16-character Gmail App Password below (do NOT paste your normal Gmail password).
    'smtp_pass' => getenv('SMTP_PASS') ?: 'xxxx xxxx xxxx xxxx',

    // Basic spam protection settings.
    'min_submit_seconds'     => 2,
    'rate_limit_max'         => 5,   // Max submissions per IP inside window
    'rate_limit_window_secs' => 600, // 10 minutes
];
