import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function NotFoundPage() {
  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      <title>Page not found · Arindam Roychowdhury</title>
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">404</p>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
          Page not found
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link
          to="/"
          className="inline-block px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          ← Back to home
        </Link>
      </main>
    </div>
  );
}
