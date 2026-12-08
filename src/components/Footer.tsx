const links = [
  { href: "https://github.com/arindam31", label: "GitHub", external: true },
  { href: "https://www.linkedin.com/in/arindam-roychowdhury", label: "LinkedIn", external: true },
  { href: "mailto:thearc31@gmail.com", label: "Email", external: false },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500 dark:text-gray-400">
        <p>© {new Date().getFullYear()} Arindam Roychowdhury · Vienna, Austria</p>
        <ul className="flex gap-5">
          {links.map(({ href, label, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
