-- Skills schema for portfolio_db (PostgreSQL 19).
-- Only the Skills section of the portfolio is stored in the database.
-- Safe to re-run: every object is created only if missing.

BEGIN;

-- Keeps updated_at current on every UPDATE.
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

CREATE TABLE IF NOT EXISTS skill_categories (
  id         integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name       text        NOT NULL UNIQUE,
  sort_order integer     NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skills (
  id          integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  category_id integer     NOT NULL REFERENCES skill_categories (id) ON DELETE CASCADE,
  name        text        NOT NULL,
  sort_order  integer     NOT NULL DEFAULT 0,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT skills_unique_per_category UNIQUE (category_id, name)
);

-- Index on the foreign key (primary keys and UNIQUE constraints are already indexed).
CREATE INDEX IF NOT EXISTS skills_category_id_idx ON skills (category_id);

CREATE OR REPLACE TRIGGER skill_categories_set_updated_at BEFORE UPDATE ON skill_categories
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE OR REPLACE TRIGGER skills_set_updated_at BEFORE UPDATE ON skills
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

COMMIT;
