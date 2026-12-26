import { jsonFrom } from "@/lib/api";
import { getSkills } from "@/lib/portfolio";

export async function GET() {
  return jsonFrom("skills", getSkills);
}
