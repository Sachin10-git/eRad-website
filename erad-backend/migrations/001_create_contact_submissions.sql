-- Requires pgcrypto (or pgcrypto-compatible gen_random_uuid) for UUID generation.
-- Neon and Supabase both have this available by default.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS contact_submissions (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name                text        NOT NULL,
  email               text        NOT NULL,
  phone               text,
  organization        text,
  service_interested  text,
  referral_source     text,
  message             text        NOT NULL,
  status              text        NOT NULL DEFAULT 'new'
                        CHECK (status IN ('new', 'read', 'replied')),
  created_at          timestamptz NOT NULL DEFAULT now()
);

-- Submissions inbox is read in recency order; index supports that without a full scan.
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at
  ON contact_submissions (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_status
  ON contact_submissions (status);
