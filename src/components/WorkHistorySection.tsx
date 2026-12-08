import { useState } from "react";
import { Link } from "react-router-dom";
import { workHistory } from "../data/workHistory";
import WorkPlace from "./WorkPlace";
import { isExpandable } from "./workTimeline";

interface WorkHistorySectionProps {
  limit?: number;
  showHeader?: boolean;
  showExpandAll?: boolean;
}

export default function WorkExperienceSection({
  limit,
  showHeader = false,
  showExpandAll = false,
}: WorkHistorySectionProps) {
  const worksToShow = limit ? workHistory.slice(0, limit) : workHistory;
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  const expandableIdx = worksToShow
    .map((work, idx) => (isExpandable(work) ? idx : -1))
    .filter((idx) => idx >= 0);
  const allExpanded =
    expandableIdx.length > 0 && expandableIdx.every((idx) => expanded.has(idx));

  const toggle = (idx: number) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });

  const toggleAll = () =>
    setExpanded(allExpanded ? new Set() : new Set(expandableIdx));

  return (
    <div id="work-experience" className="space-y-6">
      {(showHeader || (showExpandAll && expandableIdx.length > 0)) && (
        <div className="flex items-baseline justify-between">
          {showHeader ? (
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Work Experience
            </h2>
          ) : (
            <span />
          )}
          {showExpandAll && expandableIdx.length > 0 && (
            <button
              type="button"
              onClick={toggleAll}
              className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              {allExpanded ? "Collapse all" : "Expand all"}
            </button>
          )}
        </div>
      )}

      <ol className="relative ml-2 border-l-2 border-gray-200 dark:border-gray-700">
        {worksToShow.map((work, idx) => (
          <WorkPlace
            key={`${work.company}-${work.period}`}
            work={work}
            isCurrent={idx === 0}
            expanded={expanded.has(idx)}
            onToggle={() => toggle(idx)}
          />
        ))}
      </ol>

      {limit && limit < workHistory.length && (
        <div className="text-right">
          <Link
            to="/work"
            className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
          >
            See all work experience →
          </Link>
        </div>
      )}
    </div>
  );
}
