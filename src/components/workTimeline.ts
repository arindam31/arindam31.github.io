import type { WorkItem } from "../data/workHistory";

// How much of each role is visible before "Show more".
export const VISIBLE_ACHIEVEMENTS = 3;
export const VISIBLE_SKILLS = 6;

export function isExpandable(work: WorkItem): boolean {
  return (
    (work.achievements?.length ?? 0) > VISIBLE_ACHIEVEMENTS ||
    (work.skills?.length ?? 0) > VISIBLE_SKILLS
  );
}
