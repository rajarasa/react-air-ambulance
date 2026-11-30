<?php
// cPanel-ready contact handler. Accepts JSON (from the React form) or standard form posts.
// Edit $TO / $FROM before deploying. $FROM should be an address on your own domain so mail() isn't rejected as spoofed.
$TO   = 'ops@reactairambulance.com';
$FROM = 'no-reply@reactairambulance.com';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff'); 

function out($code, $arr) { http_response_code($code); echo json_encode($arr); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false, 'error' => 'Method not allowed.']);

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) $data = $_POST;

// Honeypot: bots fill the hidden field. Pretend success.
if (!empty($data['website'])) out(200, ['ok' => true]);

function clean($v, $max = 2000) {
    $v = is_string($v) ? $v : '';
    $v = trim(strip_tags($v));
    $v = str_replace(["\r", "\n"], ' ', $v); // prevents header injection
    return mb_substr($v, 0, $max);
}
function clean_ml($v, $max = 4000) {
    $v = is_string($v) ? $v : '';
    return mb_substr(trim(strip_tags($v)), 0, $max);
}

$name   = clean($data['name'] ?? '', 120);
$phone  = clean($data['phone'] ?? '', 40);
$email  = clean($data['email'] ?? '', 160);
$type   = clean($data['type'] ?? '', 120);
$loc    = clean($data['location'] ?? '', 200);
$dest   = clean($data['destination'] ?? '', 200);
$urg    = clean($data['urgency'] ?? '', 80);
$msg    = clean_ml($data['message'] ?? '');

if (mb_strlen($name) < 2)                              out(422, ['ok' => false, 'error' => 'Please enter your name.']);
if (!preg_match('/^[+\d][\d\s()-]{6,}$/', $phone))     out(422, ['ok' => false, 'error' => 'Please enter a valid phone number.']);
if (!filter_var($email, FILTER_VALIDATE_EMAIL))        out(422, ['ok' => false, 'error' => 'Please enter a valid email address.']);
if ($type === '')                                      out(422, ['ok' => false, 'error' => 'Please choose an enquiry type.']);

// Basic rate limit: 1 request / 20s per IP (file-based, fine for shared hosting).
$ip   = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$lock = sys_get_temp_dir() . '/react_contact_' . md5($ip);
if (file_exists($lock) && (time() - filemtime($lock)) < 20) out(429, ['ok' => false, 'error' => 'Please wait a moment before sending again.']);
@touch($lock);

$subject = "Website enquiry: $type ($name)";
$body = "New enquiry from the REACT Air Ambulance website\n\n"
      . "Name: $name\nPhone: $phone\nEmail: $email\nType: $type\n"
      . "Patient location: $loc\nDestination: $dest\nUrgency: $urg\n\n"
      . "Message:\n$msg\n\n---\nIP: $ip\nTime: " . date('c') . "\n";

$headers = "From: REACT Website <$FROM>\r\n"
         . "Reply-To: $name <$email>\r\n"
         . "Content-Type: text/plain; charset=utf-8\r\n";

$sent = @mail($TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers);
if (!$sent) out(500, ['ok' => false, 'error' => 'Could not send your enquiry right now.']);

out(200, ['ok' => true]);
