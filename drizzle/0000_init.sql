CREATE TABLE IF NOT EXISTS "leads" (
  "id" text PRIMARY KEY NOT NULL,
  "name" text NOT NULL,
  "email" text NOT NULL,
  "phone" text,
  "message" text,
  "status" text DEFAULT 'new' NOT NULL,
  "source" text DEFAULT 'website' NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);
CREATE INDEX IF NOT EXISTS "leads_created_at_idx" ON "leads" ("created_at");

CREATE TABLE IF NOT EXISTS "site_content" (
  "id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
  "ro" jsonb NOT NULL,
  "en" jsonb NOT NULL,
  "info" jsonb NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "admin_users" (
  "id" text PRIMARY KEY NOT NULL,
  "email" text NOT NULL UNIQUE,
  "password_hash" text NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);

-- Consimțământ + sincronizare Odoo CRM (2026-11)
ALTER TABLE "leads"
  ADD COLUMN IF NOT EXISTS "service" text,
  ADD COLUMN IF NOT EXISTS "lang" text,
  ADD COLUMN IF NOT EXISTS "consent_at" timestamp,
  ADD COLUMN IF NOT EXISTS "consent_text_version" text,
  ADD COLUMN IF NOT EXISTS "odoo_id" integer,
  ADD COLUMN IF NOT EXISTS "odoo_synced_at" timestamp,
  ADD COLUMN IF NOT EXISTS "odoo_error" text,
  ADD COLUMN IF NOT EXISTS "odoo_attempts" integer DEFAULT 0 NOT NULL;
CREATE INDEX IF NOT EXISTS "leads_odoo_pending_idx" ON "leads" ("created_at") WHERE "odoo_id" IS NULL;
