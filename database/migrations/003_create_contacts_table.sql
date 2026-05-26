-- Migration: 003_create_contacts_table.sql
-- Creates the contact_messages and gallery_images tables

CREATE TABLE IF NOT EXISTS contact_messages (
  id          UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(100)  NOT NULL,
  email       VARCHAR(255)  NOT NULL,
  subject     VARCHAR(200)  NOT NULL,
  message     TEXT          NOT NULL,
  is_read     BOOLEAN       NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_is_read ON contact_messages (is_read) WHERE is_read = FALSE;
CREATE INDEX IF NOT EXISTS idx_contact_email   ON contact_messages (email);

CREATE TABLE IF NOT EXISTS gallery_images (
  id          UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  title       VARCHAR(150)  NOT NULL,
  description TEXT          DEFAULT '',
  url         TEXT          NOT NULL,
  category    VARCHAR(20)   NOT NULL
                CHECK (category IN ('interior','coffee','food','events','team')),
  sort_order  SMALLINT      NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_gallery_category ON gallery_images (category);
CREATE INDEX IF NOT EXISTS idx_gallery_order    ON gallery_images (sort_order);
