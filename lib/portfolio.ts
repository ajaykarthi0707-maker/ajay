import "server-only";
import { query } from "./db";

// Only the Skills section is stored in PostgreSQL; every other section's
// content lives directly in the page components.

export type SkillCategory = { name: string; skills: string[] };

export async function getSkills(): Promise<SkillCategory[]> {
  return query<SkillCategory>(
    `SELECT c.name,
            COALESCE(array_agg(s.name ORDER BY s.sort_order, s.id)
                     FILTER (WHERE s.id IS NOT NULL), '{}') AS skills
       FROM skill_categories c
       LEFT JOIN skills s ON s.category_id = c.id
      GROUP BY c.id
      ORDER BY c.sort_order, c.id`,
  );
}
