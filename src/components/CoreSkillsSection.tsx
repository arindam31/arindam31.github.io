import { Link } from "react-router-dom";
import { coreSkills } from "../data/skills";

export default function CoreSkillsSection() {
  return (
    <section id="skills" className="mb-12">
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Core Skills
        </h2>
        <Link
          to="/skills"
          className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
        >
          See all skills →
        </Link>
      </div>

      <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {coreSkills.map((skill) => (
          <li
            key={skill.title}
            className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 shadow-sm"
          >
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              {skill.title}
            </p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 leading-snug">
              {skill.detail}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
