<?php
declare(strict_types=1);

/**
 * Configuration de production Plesk pour LEB-TIC.
 * Copiez ce fichier en "config.php" dans le dossier /httpdocs/api/ sur Plesk
 * et renseignez les identifiants de la base MySQL créée dans Plesk.
 */
return [
    'db' => [
        'host' => 'localhost',
        'port' => 3306,
        'name' => 'NOM_BASE_PLESK',
        'user' => 'UTILISATEUR_BASE_PLESK',
        'pass' => 'MOT_DE_PASSE_BASE_PLESK',
        'charset' => 'utf8mb4',
    ],
    'mail' => [
        'to' => 'commercial@lebtic.ci',
        'from' => 'noreply@lebtic.ci',
        'from_name' => 'LEB-TIC Plateforme B2B',
    ],
    'security' => [
        // Optionnel : clé secrète Cloudflare Turnstile si activée côté front
        'turnstile_secret' => '',
    ],
];
