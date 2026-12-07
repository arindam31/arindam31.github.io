import { Link } from "react-router-dom";
import type { ReactNode } from "react";

interface IntroSectionProps {
  headerText: string;
  bodyText: string;
  location?: string;
  showImage?: boolean;
  showActions?: boolean;
}

// Feather-style stroke icons, sized by the parent via className.
function Icon({ children, className = "w-4 h-4" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const FileIcon = () => (
  <Icon>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </Icon>
);

const MailIcon = () => (
  <Icon>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </Icon>
);

const LinkedInIcon = () => (
  <Icon>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </Icon>
);

const GitHubIcon = () => (
  <Icon>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </Icon>
);

const PinIcon = () => (
  <Icon>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);

const primaryBtn =
  "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors";
const secondaryBtn =
  "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors";

export default function IntroSection({
  headerText,
  bodyText,
  location,
  showImage = true,
  showActions = true,
}: IntroSectionProps) {
  return (
    <section id="intro" className="py-6 sm:py-10">
      <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
        {/* Profile photo */}
        {showImage && (
          <div className="flex-shrink-0">
            <img
              src="/Profile_Pic_Arindam.jpg"
              alt="Arindam Roychowdhury"
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-full shadow-lg object-cover border-4 border-white dark:border-gray-700 ring-2 ring-blue-200 dark:ring-gray-600"
            />
          </div>
        )}

        {/* Text content */}
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {headerText}
          </h1>

          {location && (
            <p className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 mb-3">
              <PinIcon />
              {location}
            </p>
          )}

          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
            {bodyText}
          </p>

          {showActions && (
            <div className="mt-5 flex flex-wrap justify-center sm:justify-start gap-3">
              <a
                href="/Resume_ArindamRoychowdhury_Python_Developer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={primaryBtn}
              >
                <FileIcon />
                Résumé
              </a>
              <Link to="/contact" className={secondaryBtn}>
                <MailIcon />
                Contact
              </Link>
              <a
                href="https://www.linkedin.com/in/arindam-roychowdhury"
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryBtn}
              >
                <LinkedInIcon />
                LinkedIn
              </a>
              <a
                href="https://github.com/arindam31"
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryBtn}
              >
                <GitHubIcon />
                GitHub
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
