import { SprintCycle, ChecklistItem, ReviewData } from "@/types";
import { DEFAULT_PREP_CHECKLIST } from "./constants";

const STORAGE_KEY = "dialedin_sprint";

function getDefaultSprint(): SprintCycle {
  const now = new Date();
  const endDate = new Date(now);
  endDate.setDate(endDate.getDate() + 42); // 6 weeks

  return {
    id: crypto.randomUUID(),
    name: "Sprint 1",
    startDate: now.toISOString(),
    endDate: endDate.toISOString(),
    currentPhase: "prep",
    currentWeek: 1,
    prepChecklist: DEFAULT_PREP_CHECKLIST,
    weeks: Array.from({ length: 4 }, (_, i) => ({
      weekNumber: i + 2,
      label: `Week ${i + 2}`,
      days: [],
      completionRate: 0,
    })),
    reviewNotes: {
      wins: [],
      struggles: [],
      lessonsLearned: [],
      nextCycleAdjustments: [],
      overallRating: 0,
      categoryRatings: {
        equipment: 0,
        clothing: 0,
        food: 0,
        exercise: 0,
        mindset: 0,
      },
    },
  };
}

export function loadSprint(): SprintCycle {
  if (typeof window === "undefined") return getDefaultSprint();

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return getDefaultSprint();
    }
  }
  return getDefaultSprint();
}

export function saveSprint(sprint: SprintCycle) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sprint));
}

export function updateChecklist(
  sprint: SprintCycle,
  itemId: string,
  completed: boolean
): SprintCycle {
  const updated = {
    ...sprint,
    prepChecklist: sprint.prepChecklist.map((item: ChecklistItem) =>
      item.id === itemId ? { ...item, completed } : item
    ),
  };
  saveSprint(updated);
  return updated;
}

export function updateReview(
  sprint: SprintCycle,
  review: Partial<ReviewData>
): SprintCycle {
  const updated = {
    ...sprint,
    reviewNotes: { ...sprint.reviewNotes, ...review },
  };
  saveSprint(updated);
  return updated;
}

export function resetSprint(): SprintCycle {
  const fresh = getDefaultSprint();
  saveSprint(fresh);
  return fresh;
}
