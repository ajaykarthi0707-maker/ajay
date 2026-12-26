-- The portfolio's original skills, copied verbatim from the Skills section.
-- Safe to re-run: existing rows are left untouched.

BEGIN;

INSERT INTO skill_categories (name, sort_order)
VALUES ('Programming Languages', 1), ('Web Technologies', 2), ('Core Subjects', 3)
ON CONFLICT (name) DO NOTHING;

INSERT INTO skills (category_id, name, sort_order)
SELECT c.id, s.name, s.sort_order
FROM (VALUES
  ('Programming Languages', 'C', 1), ('Programming Languages', 'Python', 2),
  ('Programming Languages', 'Java', 3), ('Programming Languages', 'SQL', 4),
  ('Web Technologies', 'HTML', 1), ('Web Technologies', 'CSS', 2),
  ('Web Technologies', 'JavaScript', 3),
  ('Core Subjects', 'Data Structures', 1), ('Core Subjects', 'Algorithms', 2),
  ('Core Subjects', 'DBMS', 3), ('Core Subjects', 'Operating Systems', 4)
) AS s (category, name, sort_order)
JOIN skill_categories c ON c.name = s.category
ON CONFLICT ON CONSTRAINT skills_unique_per_category DO NOTHING;

COMMIT;
