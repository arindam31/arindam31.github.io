import { useState } from "react";
import DarkModeToggle from "./DarkModeToggle";
import { Link } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work History" },
  { to: "/skills", label: "Skills" },
  { to: "/testing-demos", label: "Testing Projects" },
  { to: "/certifications", label: "Certifications" },
  { to: "/blogs", label: "Blogs" },
  { to: "/contact", label: "Contact" },
];

const linkClass =
  "hover:text-blue-600 dark:hover:text-blue-400 transition-colors";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-700 z-50 shadow-sm">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between flex-nowrap">
        {/* Logo / Site Title */}
        <Link to="/" className="group flex flex-col leading-tight">
          <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            Arindam Roychowdhury
          </span>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
            QA Engineer &amp; Python Developer
          </span>
        </Link>

        {/* Full nav on medium+ screens */}
        <ul className="hidden md:flex space-x-5 text-sm font-medium text-gray-700 dark:text-gray-200">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className={linkClass}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <DarkModeToggle />

          {/* Hamburger on small screens */}
          <button
            className="md:hidden text-gray-700 dark:text-gray-200"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4">
          <ul className="space-y-2 text-sm font-medium text-gray-700 dark:text-gray-200">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`block ${linkClass}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
