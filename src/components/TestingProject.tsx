import SkillSection from "../components/SkillsSection";

import ResultSection from "./ResultSection";


export default function TestingProject({
  title,
  description,
  skills,
  results,
  learnings,
}: {
  title: string;
  description: string;
  skills: string[];
  results: { type: "image" | "link" | "text"; content: string }[];
  learnings?: string;
}) {
  return (
    <section className="border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-6 bg-white dark:bg-gray-800 space-y-4">
      <header>
        <h3 className="text-xl font-semibold text-blue-800 dark:text-blue-300">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300">{description}</p>
      </header>

      <SkillSection skills={skills} />

      <ResultSection results={results} />

      {learnings && (
        <section>
          <h4 className="text-md font-semibold text-gray-700 dark:text-gray-200">Learnings</h4>
          <p className="text-sm text-gray-600 dark:text-gray-300">{learnings}</p>
        </section>
      )}
    </section>
  );
}
