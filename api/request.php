<?php
// Receives both request forms and mails them to the inbox from config.php (generated at build from src/data/site.json).
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
$cfg = require __DIR__ . '/config.php';

function out(bool $ok, array $extra = [], int $code = 200): never { http_response_code($code); echo json_encode(['ok' => $ok] + $extra); exit; }
function clean(string $s, int $max = 2000): string { return mb_substr(trim(str_replace("\0", '', $s)), 0, $max); }
function line(string $s): string { return preg_replace('/[\r\n]+/', ' ', clean($s, 200)); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, [], 405);
if (clean($_POST['website'] ?? '') !== '') out(true, ['ref' => 'ZIM-0000']);
$t0 = (int)($_POST['t0'] ?? 0);
if ($t0 > 0 && (time() - intdiv($t0, 1000)) < 2) out(false, [], 429);

$rate = sys_get_temp_dir() . '/zim-rate-' . md5($_SERVER['REMOTE_ADDR'] ?? '');
$hits = is_file($rate) ? array_filter(array_map('intval', file($rate, FILE_IGNORE_NEW_LINES)), fn($x) => $x > time() - 600) : [];
if (count($hits) >= 5) out(false, [], 429);
$hits[] = time(); file_put_contents($rate, implode("\n", $hits));

$kind = ($_POST['kind'] ?? '') === 'fault' ? 'fault' : 'quote';
$f = [];
foreach (['service', 'equipment', 'company', 'person', 'phone', 'email', 'country', 'address', 'message', 'lang', 'page', 'source', 'title'] as $k) $f[$k] = clean((string)($_POST[$k] ?? ''));
if ($f['message'] === '') out(false, [], 422);
if ($kind === 'fault') { if ($f['phone'] === '' || $f['address'] === '' || $f['equipment'] === '') out(false, [], 422); }
elseif ($f['phone'] === '' && $f['email'] === '') out(false, [], 422);
if ($f['email'] !== '' && !filter_var($f['email'], FILTER_VALIDATE_EMAIL)) out(false, [], 422);

$files = [];
$names = $_FILES['files']['name'] ?? [];
$allowed = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'heic', 'pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt'];
foreach ((array)$names as $i => $n) {
  if (count($files) >= 5) break;
  if (($_FILES['files']['error'][$i] ?? 1) !== UPLOAD_ERR_OK) continue;
  $size = (int)$_FILES['files']['size'][$i];
  $ext = strtolower(pathinfo((string)$n, PATHINFO_EXTENSION));
  if ($size > 10 * 1024 * 1024 || !in_array($ext, $allowed, true) || !is_uploaded_file($_FILES['files']['tmp_name'][$i])) out(false, [], 422);
  $files[] = ['name' => preg_replace('/[^\w.\- ]/u', '_', basename((string)$n)), 'data' => file_get_contents($_FILES['files']['tmp_name'][$i])];
}

$ref = 'ZIM-' . date('ymd') . '-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 4));
$label = $kind === 'fault' ? 'Gedimas' : 'Komercinė užklausa';
$svcName = $f['service'] !== '' ? $f['service'] : ($f['equipment'] !== '' ? $f['equipment'] : '-');
$rows = ['Tipas' => $label, 'Paslauga / įranga' => $svcName, 'Įmonė' => $f['company'], 'Kontaktinis asmuo' => $f['person'], 'Telefonas' => $f['phone'], 'El. paštas' => $f['email'], 'Šalis' => $f['country'], 'Objekto adresas' => $f['address'], 'Užklausa' => $f['message'], 'Užklausos šaltinis' => $f['source'] ?: 'tiesiogiai', 'Paslaugos puslapis' => $f['page'], 'Kalba' => $f['lang'], 'Priedai' => count($files) . ' vnt.', 'Numeris' => $ref];
$text = '';
foreach ($rows as $k => $v) if ($v !== '' && $v !== '-') $text .= "$k: $v\n";

$subject = ($kind === 'fault' ? 'Gedimas – ' : 'Nauja užklausa – ') . line($svcName) . " ($ref)";
$b = 'zim' . bin2hex(random_bytes(8));
$h = "From: {$cfg['from']}\r\nMIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=\"$b\"\r\n";
if ($f['email'] !== '') $h .= 'Reply-To: ' . $f['email'] . "\r\n";
$m = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n$text\r\n";
foreach ($files as $a) $m .= "--$b\r\nContent-Type: application/octet-stream; name=\"{$a['name']}\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"{$a['name']}\"\r\n\r\n" . chunk_split(base64_encode($a['data'])) . "\r\n";
$m .= "--$b--";

$sent = mail($cfg['inbox'], '=?UTF-8?B?' . base64_encode($subject) . '?=', $m, $h);
if (!$sent) out(false, [], 500);
out(true, ['ref' => $ref]);
