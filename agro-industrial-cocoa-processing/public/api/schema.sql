-- Schéma MySQL / MariaDB pour Plesk (LEB-TIC)
-- À importer dans phpMyAdmin via Plesk > Bases de données

CREATE TABLE IF NOT EXISTS `b2b_leads` (
  `id` VARCHAR(32) NOT NULL,
  `created_at` DATETIME NOT NULL,
  `company_name` VARCHAR(120) NOT NULL,
  `contact_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(30) DEFAULT '',
  `country` VARCHAR(60) NOT NULL,
  `incoterm` VARCHAR(100) DEFAULT '',
  `products_requested` JSON NOT NULL,
  `order_volume` VARCHAR(120) DEFAULT '',
  `is_sample_request` TINYINT(1) NOT NULL DEFAULT 0,
  `status` ENUM('nouveau', 'contacté', 'devis_envoyé', 'échantillon_expédié', 'clôturé') NOT NULL DEFAULT 'nouveau',
  `vat_number` VARCHAR(50) DEFAULT '',
  `destination_port` VARCHAR(120) DEFAULT '',
  `project_description` TEXT NULL,
  `ip_address` VARCHAR(45) DEFAULT '',
  `request_type` VARCHAR(32) NOT NULL DEFAULT 'quote',
  PRIMARY KEY (`id`),
  INDEX `idx_leads_created_at` (`created_at`),
  INDEX `idx_leads_email` (`email`),
  INDEX `idx_leads_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `api_rate_limits` (
  `rate_key` VARCHAR(128) NOT NULL,
  `hits` INT UNSIGNED NOT NULL DEFAULT 1,
  `reset_at` INT UNSIGNED NOT NULL,
  PRIMARY KEY (`rate_key`),
  INDEX `idx_rate_reset` (`reset_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
