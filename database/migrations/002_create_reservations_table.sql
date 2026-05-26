-- Migration: 002_create_reservations_table.sql
-- Creates the reservations table

CREATE TABLE IF NOT EXISTS reservations (
  id                UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name              VARCHAR(100)  NOT NULL,
  email             VARCHAR(255)  NOT NULL,
  phone             VARCHAR(20)   NOT NULL,
  reservation_date  DATE          NOT NULL,
  reservation_time  TIME          NOT NULL,
  guests            SMALLINT      NOT NULL CHECK (guests BETWEEN 1 AND 20),
  special_requests  TEXT          DEFAULT '',
  status            VARCHAR(20)   NOT NULL DEFAULT 'pending'
                      CHECK (status IN ('pending','confirmed','cancelled')),
  created_at        TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reservations_date   ON reservations (reservation_date);
CREATE INDEX IF NOT EXISTS idx_reservations_email  ON reservations (email);
CREATE INDEX IF NOT EXISTS idx_reservations_status ON reservations (status);
