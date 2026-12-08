// src/components/DarkModeToggle.tsx
import { useState } from "react";

// The initial theme is applied by an inline script in index.html before
// first paint, so read it from the <html> class instead of localStorage.
export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="p-2 text-sm bg-gray-200 dark:bg-gray-700 dark:text-white rounded"
    >
      {isDark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
