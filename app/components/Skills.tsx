import { loadSkills } from "@/lib/content";

export default async function Skills() {
  const categories = await loadSkills();
  return (
    <div className="skills">
      {categories.map((category) => (
        <div className="skill-group" key={category.name}>
          <h3>{category.name}</h3>
          <ul>
            {category.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
