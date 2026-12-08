import Header from "../components/Header";
import SkillSection from "../components/SkillsSection";

export default function SkillsPage() {
  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      <title>Skills · Arindam Roychowdhury</title>
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Skills
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Tools and technologies I have used across my work and projects.
          </p>
        </div>
        <SkillSection showHeader={false} />
      </main>
    </div>
  );
}
