import { WorkItem } from "../data/workHistory";
import { VISIBLE_ACHIEVEMENTS, VISIBLE_SKILLS, isExpandable } from "./workTimeline";

interface WorkPlaceProps {
  work: WorkItem;
  isCurrent?: boolean;
  expanded: boolean;
  onToggle: () => void;
}

export default function WorkPlace({ work, isCurrent = false, expanded, onToggle }: WorkPlaceProps) {
  const achievements = work.achievements ?? [];
  const skills = work.skills ?? [];

  const shownAchievements = expanded ? achievements : achievements.slice(0, VISIBLE_ACHIEVEMENTS);
  const shownSkills = expanded ? skills : skills.slice(0, VISIBLE_SKILLS);
  const hiddenAchievements = achievements.length - shownAchievements.length;
  const hiddenSkills = skills.length - shownSkills.length;

  return (
    <li className="relative pl-6 sm:pl-8 pb-10 last:pb-0">
      {/* Timeline dot, centred on the rail */}
      <span
        aria-hidden="true"
        className={
          isCurrent
            ? "absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-2 border-blue-600 ring-4 ring-blue-100 dark:ring-blue-900/60"
            : "absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-gray-50 dark:bg-gray-900 border-2 border-gray-400 dark:border-gray-500"
        }
      />

      {/* Title + period */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 gap-y-1">
        <h3
          className={`text-lg font-semibold ${
            isCurrent ? "text-blue-700 dark:text-blue-300" : "text-gray-900 dark:text-white"
          }`}
        >
          {work.title}
        </h3>
        <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
          {work.period}
        </span>
      </div>

      <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
        {work.company} · {work.location}
      </p>

      {work.description && (
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{work.description}</p>
      )}

      {shownAchievements.length > 0 && (
        <ul className="mt-3 list-disc list-outside ml-5 space-y-1 text-sm text-gray-700 dark:text-gray-200">
          {shownAchievements.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}

      {skills.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {shownSkills.map((skill) => (
            <li
              key={skill.title}
              className="px-2 py-0.5 text-xs font-medium rounded-md bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700"
            >
              {skill.title}
            </li>
          ))}
          {hiddenSkills > 0 && (
            <li className="px-2 py-0.5 text-xs font-medium text-gray-500 dark:text-gray-400">
              +{hiddenSkills}
            </li>
          )}
        </ul>
      )}

      {isExpandable(work) && (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
        >
          {expanded
            ? "Show less"
            : hiddenAchievements > 0
              ? `Show ${hiddenAchievements} more`
              : "Show more"}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`}
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      )}
    </li>
  );
}
