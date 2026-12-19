<?php
declare(strict_types=1);

/**
 * API PHP 8.x de production pour LEB-TIC (hébergement Plesk).
 * Remplace server/index.ts sur hébergement mutualisé PHP/MySQL :
 * - POST /api/rfq et /api/contact
 * - GET  /api/rfq/status/{ref}
 * - GET  /api/docs/tds/{slug} et /api/docs/coa/{lot}
 * - GET  /api/health
 */

header('X-Content-Type-Options: nosniff');

$route = trim((string) ($_GET['route'] ?? ''), '/');
$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');

if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($route === 'health' && $method === 'GET') {
    jsonResponse(200, [
        'status' => 'ok',
        'service' => 'lebtic-php-api',
        'time' => gmdate('c'),
    ]);
}

// Téléchargement sécurisé des fiches techniques PDF (ne dépend pas de MySQL)
if ($method === 'GET' && preg_match('#^docs/tds/([a-z0-9\-]+)$#', $route, $m)) {
    $slug = $m[1];
    $filePath = dirname(__DIR__) . '/docs/tds/TDS_' . $slug . '.pdf';
    streamPdf($filePath, 'TDS_' . $slug . '_AgroIndustrial_2026.pdf', 'Fiche TDS introuvable pour ce produit.');
}

if ($method === 'GET' && preg_match('#^docs/coa/([a-zA-Z0-9\-]+)$#', $route, $m)) {
    $lot = $m[1];
    $filePath = dirname(__DIR__) . '/docs/coa/COA_' . $lot . '.pdf';
    streamPdf($filePath, 'COA_' . $lot . '_Certificat_Analyse_2026.pdf', 'Certificat CoA introuvable pour ce lot.');
}

// Chargement de la configuration MySQL / Mail
$configPath = __DIR__ . '/config.php';
if (!is_file($configPath)) {
    jsonResponse(503, [
        'success' => false,
        'message' => 'Service en cours de configuration (config.php manquant).',
    ]);
}

/** @var array{db: array<string, mixed>, mail: array<string, string>, security?: array<string, string>} $config */
$config = require $configPath;

try {
    $pdo = createPdo($config['db']);
} catch (Throwable) {
    jsonResponse(503, [
        'success' => false,
        'message' => 'Base de données temporairement indisponible.',
    ]);
}

$clientIp = getClientIp();

// Consultation publique minimaliste du statut d'un dossier RFQ (aucune fuite PII)
if ($method === 'GET' && preg_match('#^rfq/status/(RFQ-\d{4}-\d{6})$#', $route, $m)) {
    checkRateLimit($pdo, 'status:' . $clientIp, 30, 60);

    $stmt = $pdo->prepare('SELECT id, status, created_at, is_sample_request FROM b2b_leads WHERE id = :id LIMIT 1');
    $stmt->execute([':id' => $m[1]]);
    $lead = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$lead) {
        jsonResponse(404, [
            'success' => false,
            'message' => 'Aucun dossier RFQ trouvé pour cette référence.',
        ]);
    }

    jsonResponse(200, [
        'success' => true,
        'reference' => $lead['id'],
        'status' => $lead['status'],
        'createdAt' => gmdate('c', strtotime((string) $lead['created_at']) ?: time()),
        'isSample' => ((int) $lead['is_sample_request']) === 1,
    ]);
}

// Soumission d'un formulaire RFQ ou Contact B2B
if ($method === 'POST' && ($route === 'rfq' || $route === 'contact')) {
    checkRateLimit($pdo, 'rfq:' . $clientIp, 5, 900);

    $rawInput = file_get_contents('php://input');
    if ($rawInput === false || strlen($rawInput) > 102400) {
        jsonResponse(413, [
            'success' => false,
            'message' => 'Requête invalide ou trop volumineuse.',
        ]);
    }

    $body = json_decode($rawInput, true);
    if (!is_array($body)) {
        jsonResponse(400, [
            'success' => false,
            'message' => 'Corps JSON invalide.',
        ]);
    }

    [$validated, $errors] = validatePayload($body);
    if ($errors !== []) {
        jsonResponse(400, [
            'success' => false,
            'message' => 'Échec de validation des données transmises.',
            'errors' => $errors,
        ]);
    }

    // Honeypot anti-bot : succès silencieux sans persistance
    if ($validated['honeypot'] !== '') {
        jsonResponse(200, [
            'success' => true,
            'reference' => generateRfqReference(),
            'message' => 'Demande reçue et enregistrée.',
        ]);
    }

    // Vérification Turnstile optionnelle si une clé secrète est configurée
    $turnstileSecret = trim((string) ($config['security']['turnstile_secret'] ?? ''));
    if ($turnstileSecret !== '' && !verifyTurnstile($turnstileSecret, $validated['turnstileToken'], $clientIp)) {
        jsonResponse(403, [
            'success' => false,
            'message' => 'Validation de sécurité Cloudflare Turnstile échouée.',
            'errors' => [['field' => 'turnstileToken', 'message' => 'Vérification cryptographique invalide.']],
        ]);
    }

    $reference = generateRfqReference();
    $createdAtSql = gmdate('Y-m-d H:i:s');
    $isSample = $validated['requestType'] === 'sample' ? 1 : 0;

    $orderVolume = match ($validated['requestType']) {
        'sample' => 'Échantillon R&D ' . ($validated['sampleSize'] ?: '500g'),
        'tech_project' => 'Projet Technologies (TIC)',
        'partnership' => 'Proposition de Partenariat',
        default => $validated['targetVolume'],
    };

    $stmt = $pdo->prepare(
        'INSERT INTO b2b_leads (
            id, created_at, company_name, contact_name, email, phone, country,
            incoterm, products_requested, order_volume, is_sample_request, status,
            vat_number, destination_port, project_description, ip_address, request_type
        ) VALUES (
            :id, :created_at, :company_name, :contact_name, :email, :phone, :country,
            :incoterm, :products_requested, :order_volume, :is_sample_request, :status,
            :vat_number, :destination_port, :project_description, :ip_address, :request_type
        )'
    );

    $stmt->execute([
        ':id' => $reference,
        ':created_at' => $createdAtSql,
        ':company_name' => $validated['companyName'],
        ':contact_name' => $validated['contactName'],
        ':email' => $validated['contactEmail'],
        ':phone' => $validated['contactPhone'],
        ':country' => $validated['country'],
        ':incoterm' => $validated['incoterm'],
        ':products_requested' => json_encode($validated['selectedProductIds'], JSON_UNESCAPED_UNICODE),
        ':order_volume' => $orderVolume,
        ':is_sample_request' => $isSample,
        ':status' => 'nouveau',
        ':vat_number' => $validated['vatNumber'],
        ':destination_port' => $validated['destinationPort'],
        ':project_description' => $validated['projectDescription'],
        ':ip_address' => $clientIp,
        ':request_type' => $validated['requestType'],
    ]);

    sendLeadEmails($config['mail'], $reference, $validated, $orderVolume);

    jsonResponse(201, [
        'success' => true,
        'reference' => $reference,
        'message' => 'Votre demande a été enregistrée et transmise à l’équipe LEB-TIC.',
    ]);
}

jsonResponse(404, [
    'success' => false,
    'message' => 'Endpoint API introuvable.',
]);

// ----------------- Fonctions utilitaires -----------------

function jsonResponse(int $status, array $payload): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function streamPdf(string $filePath, string $downloadName, string $notFoundMessage): never
{
    if (!is_file($filePath)) {
        jsonResponse(404, ['success' => false, 'message' => $notFoundMessage]);
    }

    $isInline = ($_GET['inline'] ?? '') === 'true';
    $disposition = $isInline ? 'inline' : 'attachment';

    header('Content-Type: application/pdf');
    header('Content-Disposition: ' . $disposition . '; filename="' . $downloadName . '"');
    header('Content-Length: ' . (string) filesize($filePath));
    header('Cache-Control: public, max-age=86400');
    readfile($filePath);
    exit;
}

function createPdo(array $db): PDO
{
    $dsn = sprintf(
        'mysql:host=%s;port=%d;dbname=%s;charset=%s',
        $db['host'] ?? 'localhost',
        (int) ($db['port'] ?? 3306),
        $db['name'] ?? '',
        $db['charset'] ?? 'utf8mb4'
    );

    return new PDO($dsn, (string) ($db['user'] ?? ''), (string) ($db['pass'] ?? ''), [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
}

function getClientIp(): string
{
    $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '127.0.0.1');
    return filter_var($ip, FILTER_VALIDATE_IP) ? $ip : '127.0.0.1';
}

function checkRateLimit(PDO $pdo, string $key, int $limit, int $windowSeconds): void
{
    $now = time();
    $hashedKey = hash('sha256', $key);

    $pdo->prepare('DELETE FROM api_rate_limits WHERE reset_at < :now')->execute([':now' => $now]);

    $stmt = $pdo->prepare('SELECT hits, reset_at FROM api_rate_limits WHERE rate_key = :k LIMIT 1');
    $stmt->execute([':k' => $hashedKey]);
    $row = $stmt->fetch();

    if (!$row) {
        $resetAt = $now + $windowSeconds;
        $pdo->prepare('INSERT INTO api_rate_limits (rate_key, hits, reset_at) VALUES (:k, 1, :r)')
            ->execute([':k' => $hashedKey, ':r' => $resetAt]);
        $remaining = $limit - 1;
    } else {
        $hits = (int) $row['hits'] + 1;
        $resetAt = (int) $row['reset_at'];

        if ($hits > $limit) {
            $retryAfter = max(1, $resetAt - $now);
            header('X-RateLimit-Limit: ' . $limit);
            header('X-RateLimit-Remaining: 0');
            header('X-RateLimit-Reset: ' . $resetAt);
            header('Retry-After: ' . $retryAfter);
            jsonResponse(429, [
                'success' => false,
                'error' => 'Too Many Requests',
                'message' => 'Trop de demandes envoyées. Veuillez patienter avant de réessayer.',
                'retryAfterSeconds' => $retryAfter,
            ]);
        }

        $pdo->prepare('UPDATE api_rate_limits SET hits = :h WHERE rate_key = :k')
            ->execute([':h' => $hits, ':k' => $hashedKey]);
        $remaining = max(0, $limit - $hits);
    }

    header('X-RateLimit-Limit: ' . $limit);
    header('X-RateLimit-Remaining: ' . $remaining);
    header('X-RateLimit-Reset: ' . $resetAt);
}

function sanitizeText(mixed $val, int $maxLen = 2000): string
{
    if (!is_string($val)) {
        return '';
    }
    $clean = preg_replace('#<script\b[^>]*>.*?</script>#is', '', $val) ?? '';
    $clean = strip_tags($clean);
    $clean = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $clean) ?? '';
    $clean = trim($clean);
    if (mb_strlen($clean, 'UTF-8') > $maxLen) {
        $clean = mb_substr($clean, 0, $maxLen, 'UTF-8');
    }
    return $clean;
}

function validatePayload(array $body): array
{
    $allowedTypes = ['quote', 'sample', 'contract', 'tech_project', 'partnership'];
    $requestType = (string) ($body['requestType'] ?? '');
    $errors = [];

    if (!in_array($requestType, $allowedTypes, true)) {
        $errors[] = ['field' => 'requestType', 'message' => 'Type de demande invalide.'];
    }

    $companyName = sanitizeText($body['companyName'] ?? '', 120);
    if (mb_strlen($companyName, 'UTF-8') < 2) {
        $errors[] = ['field' => 'companyName', 'message' => "Le nom de l'entreprise doit contenir au moins 2 caractères."];
    }

    $contactName = sanitizeText($body['contactName'] ?? '', 100);
    if (mb_strlen($contactName, 'UTF-8') < 2) {
        $errors[] = ['field' => 'contactName', 'message' => 'Le nom du contact doit contenir au moins 2 caractères.'];
    }

    $contactEmail = strtolower(trim((string) ($body['contactEmail'] ?? '')));
    if (!filter_var($contactEmail, FILTER_VALIDATE_EMAIL) || mb_strlen($contactEmail, 'UTF-8') > 100) {
        $errors[] = ['field' => 'contactEmail', 'message' => 'Format d’adresse e-mail invalide.'];
    } elseif (isDisposableEmail($contactEmail)) {
        $errors[] = ['field' => 'contactEmail', 'message' => 'Les adresses e-mails temporaires ou jetables ne sont pas acceptées.'];
    }

    $country = sanitizeText($body['country'] ?? '', 60);
    if (mb_strlen($country, 'UTF-8') < 2) {
        $errors[] = ['field' => 'country', 'message' => 'Le pays doit être renseigné.'];
    }

    $vatNumber = sanitizeText($body['vatNumber'] ?? '', 50);
    $contactPhone = sanitizeText($body['contactPhone'] ?? '', 30);
    $industrySector = sanitizeText($body['industrySector'] ?? 'Agro-industrie', 80);
    $targetVolume = sanitizeText($body['targetVolume'] ?? '', 120);
    $incoterm = sanitizeText($body['incoterm'] ?? '', 100);
    $destinationPort = sanitizeText($body['destinationPort'] ?? '', 120);
    $projectDescription = sanitizeText($body['projectDescription'] ?? '', 2000);
    $honeypot = sanitizeText($body['honeypot'] ?? '', 200);
    $turnstileToken = sanitizeText($body['turnstileToken'] ?? '', 2048);

    $sampleSize = (string) ($body['sampleSize'] ?? '');
    if ($sampleSize !== '' && !in_array($sampleSize, ['250g', '500g', '1kg'], true)) {
        $sampleSize = '';
    }

    $selectedProductIds = [];
    if (isset($body['selectedProductIds']) && is_array($body['selectedProductIds'])) {
        foreach (array_slice($body['selectedProductIds'], 0, 20) as $pid) {
            $cleanId = sanitizeText($pid, 80);
            if ($cleanId !== '') {
                $selectedProductIds[] = $cleanId;
            }
        }
    }

    $isAgro = in_array($requestType, ['quote', 'sample', 'contract'], true);
    if ($isAgro) {
        if ($selectedProductIds === []) {
            $errors[] = ['field' => 'selectedProductIds', 'message' => 'Veuillez sélectionner au moins un dérivé de cacao.'];
        }
        if (mb_strlen($destinationPort, 'UTF-8') < 2) {
            $errors[] = ['field' => 'destinationPort', 'message' => 'Le port ou lieu de livraison doit contenir au moins 2 caractères.'];
        }
    } elseif (mb_strlen($projectDescription, 'UTF-8') < 10) {
        $errors[] = ['field' => 'projectDescription', 'message' => 'Veuillez décrire votre projet (au moins 10 caractères).'];
    }

    return [[
        'requestType' => $requestType,
        'companyName' => $companyName,
        'vatNumber' => $vatNumber,
        'contactName' => $contactName,
        'contactEmail' => $contactEmail,
        'contactPhone' => $contactPhone,
        'country' => $country,
        'industrySector' => $industrySector,
        'targetVolume' => $targetVolume,
        'sampleSize' => $sampleSize,
        'incoterm' => $incoterm,
        'destinationPort' => $destinationPort,
        'projectDescription' => $projectDescription,
        'selectedProductIds' => $selectedProductIds,
        'honeypot' => $honeypot,
        'turnstileToken' => $turnstileToken,
    ], $errors];
}

function isDisposableEmail(string $email): bool
{
    $disposable = [
        '10minutemail.com', '10minutemail.net', 'tempmail.com', 'temp-mail.org',
        'temp-mail.io', 'mailinator.com', 'guerrillamail.com', 'guerrillamail.net',
        'guerrillamail.org', 'sharklasers.com', 'yopmail.com', 'yopmail.fr',
        'yopmail.net', 'trashmail.com', 'trashmail.net', 'dispostable.com',
        'getairmail.com', 'mohmal.com', 'burnermail.io', 'fakeinbox.com',
        'crazymailing.com', 'fakemailgenerator.com', 'throwawaymail.com',
        'mytemp.email', 'maildrop.cc', 'inboxkitten.com', 'nada.ltd', 'getnada.com',
    ];
    $parts = explode('@', $email);
    $domain = strtolower(trim($parts[1] ?? ''));
    return $domain !== '' && in_array($domain, $disposable, true);
}

function verifyTurnstile(string $secret, string $token, string $ip): bool
{
    if ($token === '' || !function_exists('curl_init')) {
        return false;
    }
    $ch = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
    if ($ch === false) {
        return false;
    }
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 5,
        CURLOPT_POSTFIELDS => http_build_query([
            'secret' => $secret,
            'response' => $token,
            'remoteip' => $ip,
        ]),
    ]);
    $res = curl_exec($ch);
    curl_close($ch);
    if (!is_string($res)) {
        return false;
    }
    $data = json_decode($res, true);
    return is_array($data) && ($data['success'] ?? false) === true;
}

function generateRfqReference(): string
{
    return 'RFQ-' . gmdate('Y') . '-' . (string) random_int(100000, 999999);
}

function sendLeadEmails(array $mailConfig, string $ref, array $lead, string $volume): void
{
    $to = (string) ($mailConfig['to'] ?? 'commercial@lebtic.ci');
    $from = (string) ($mailConfig['from'] ?? 'noreply@lebtic.ci');
    $fromName = str_replace(["\r", "\n"], '', (string) ($mailConfig['from_name'] ?? 'LEB-TIC Plateforme B2B'));
    $replyTo = str_replace(["\r", "\n"], '', $lead['contactEmail']);

    $esc = static fn(string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $products = $lead['selectedProductIds'] !== [] ? implode(', ', $lead['selectedProductIds']) : 'Aucun (TIC / Partenariat)';

    $subjectAdmin = '=?UTF-8?B?' . base64_encode("[LEB-TIC] Nouvelle demande {$ref} — {$lead['companyName']}") . '?=';
    $htmlAdmin = "
    <div style=\"font-family:Arial,sans-serif;max-width:640px;color:#221510;\">
      <h2 style=\"color:#4A2C1D;\">Nouvelle demande B2B ({$esc($ref)})</h2>
      <p><strong>Type :</strong> {$esc($lead['requestType'])}</p>
      <p><strong>Entreprise :</strong> {$esc($lead['companyName'])} ({$esc($lead['country'])})</p>
      <p><strong>Contact :</strong> {$esc($lead['contactName'])} — {$esc($lead['contactEmail'])} / {$esc($lead['contactPhone'])}</p>
      <p><strong>Produits :</strong> {$esc($products)}</p>
      <p><strong>Volume / Demande :</strong> {$esc($volume)}</p>
      <p><strong>Incoterm / Destination :</strong> {$esc($lead['incoterm'])} — {$esc($lead['destinationPort'])}</p>
      <p><strong>Description :</strong><br>" . nl2br($esc($lead['projectDescription'])) . "</p>
    </div>";

    $headersAdmin = implode("\r\n", [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=UTF-8',
        "From: {$fromName} <{$from}>",
        "Reply-To: {$replyTo}",
    ]);

    @mail($to, $subjectAdmin, $htmlAdmin, $headersAdmin, '-f' . $from);

    $subjectClient = '=?UTF-8?B?' . base64_encode("Confirmation de votre demande LEB-TIC — {$ref}") . '?=';
    $htmlClient = "
    <div style=\"font-family:Arial,sans-serif;max-width:640px;color:#221510;\">
      <h2 style=\"color:#4A2C1D;\">Demande enregistrée — Référence {$esc($ref)}</h2>
      <p>Bonjour {$esc($lead['contactName'])},</p>
      <p>Nous accusons réception de votre demande pour <strong>{$esc($lead['companyName'])}</strong>.</p>
      <p>Notre équipe commerciale vous répondra dans les meilleurs délais depuis <strong>{$esc($to)}</strong>.</p>
      <p>Vous pouvez suivre l'état de votre dossier sur notre site avec la référence : <strong>{$esc($ref)}</strong>.</p>
    </div>";

    $headersClient = implode("\r\n", [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=UTF-8',
        "From: {$fromName} <{$from}>",
        "Reply-To: {$to}",
    ]);

    @mail($replyTo, $subjectClient, $htmlClient, $headersClient, '-f' . $from);
}
