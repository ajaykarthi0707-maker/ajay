import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { getSkills } from "./portfolio";

// Page-side loader for the Skills section. It calls the same query as
// /api/skills. connection() makes it run per request (never during
// `next build`), and cache() runs the query at most once per request.
export const loadSkills = cache(async () => {
  await connection();
  return getSkills();
});
