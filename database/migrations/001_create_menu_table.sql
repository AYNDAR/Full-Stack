-- Migration: 001_create_menu_table.sql
-- Creates the menu_items table

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS menu_items (
  id            UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  name          VARCHAR(100)  NOT NULL,
  description   TEXT          NOT NULL,
  price         NUMERIC(6,2)  NOT NULL CHECK (price >= 0),
  category      VARCHAR(20)   NOT NULL
                  CHECK (category IN ('espresso','filter','specialty','tea','pastry','seasonal')),
  image_url     TEXT          DEFAULT '',
  tags          TEXT[]        DEFAULT '{}',
  is_available  BOOLEAN       NOT NULL DEFAULT TRUE,
  featured      BOOLEAN       NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_menu_category   ON menu_items (category);
CREATE INDEX IF NOT EXISTS idx_menu_featured    ON menu_items (featured) WHERE featured = TRUE;
CREATE INDEX IF NOT EXISTS idx_menu_available   ON menu_items (is_available) WHERE is_available = TRUE;
