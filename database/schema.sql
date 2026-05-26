-- ============================================================
-- Aromo Coffee House — Master Schema
-- PostgreSQL 15+
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ──────────────────────────────────────────────────────────
-- MENU ITEMS
-- ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS menu_items (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name          VARCHAR(100)    NOT NULL,
  description   TEXT            NOT NULL,
  price         NUMERIC(6,2)    NOT NULL CHECK (price >= 0),
  category      VARCHAR(20)     NOT NULL
                  CHECK (category IN ('espresso','filter','specialty','tea','pastry','seasonal')),
  image_url     TEXT            DEFAULT '',
  tags          TEXT[]          DEFAULT '{}',
  is_available  BOOLEAN         NOT NULL DEFAULT TRUE,
  featured      BOOLEAN         NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

-- ──────────────────────────────────────────────────────────
-- RESERVATIONS
-- ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS reservations (
  id                UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name              VARCHAR(100)    NOT NULL,
  email             VARCHAR(255)    NOT NULL,
  phone             VARCHAR(20)     NOT NULL,
  reservation_date  DATE            NOT NULL,
  reservation_time  TIME            NOT NULL,
  guests            SMALLINT        NOT NULL CHECK (guests BETWEEN 1 AND 20),
  special_requests  TEXT            DEFAULT '',
  status            VARCHAR(20)     NOT NULL DEFAULT 'pending'
                      CHECK (status IN ('pending','confirmed','cancelled')),
  created_at        TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

-- ──────────────────────────────────────────────────────────
-- CONTACT MESSAGES
-- ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contact_messages (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(100)    NOT NULL,
  email       VARCHAR(255)    NOT NULL,
  subject     VARCHAR(200)    NOT NULL,
  message     TEXT            NOT NULL,
  is_read     BOOLEAN         NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

-- ──────────────────────────────────────────────────────────
-- GALLERY IMAGES
-- ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS gallery_images (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  title       VARCHAR(150)    NOT NULL,
  description TEXT            DEFAULT '',
  url         TEXT            NOT NULL,
  category    VARCHAR(20)     NOT NULL
                CHECK (category IN ('interior','coffee','food','events','team')),
  sort_order  SMALLINT        NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

-- Auto-update updated_at trigger
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER trg_menu_updated_at
  BEFORE UPDATE ON menu_items
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE OR REPLACE TRIGGER trg_reservations_updated_at
  BEFORE UPDATE ON reservations
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
