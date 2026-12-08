import Header from "../components/Header";
import WorkHistorySection from "../components/WorkHistorySection";

export default function WorkExperiencePage() {
  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      <title>Work History · Arindam Roychowdhury</title>
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Work Experience
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            My professional journey since 2010 — 15+ years and counting.
          </p>
        </div>
        <WorkHistorySection showExpandAll />
      </main>
    </div>
  );
}
