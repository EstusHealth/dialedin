export type Phase = "prep" | "execution" | "review";

export type PhaseConfig = {
  id: Phase;
  label: string;
  weekRange: string;
  description: string;
  icon: string;
};

export type ChecklistCategory =
  | "equipment"
  | "clothing"
  | "food"
  | "exercise"
  | "mindset"
  | "environment";

export type ChecklistItem = {
  id: string;
  category: ChecklistCategory;
  title: string;
  description?: string;
  completed: boolean;
  notionId?: string;
};

export type WeekDay = {
  date: string;
  meals: MealPlan;
  exercise: ExercisePlan;
  focusScore?: number;
  notes?: string;
};

export type MealPlan = {
  breakfast: string;
  lunch: string;
  dinner: string;
  snacks: string[];
};

export type ExercisePlan = {
  type: string;
  duration: string;
  intensity: "low" | "medium" | "high";
  completed: boolean;
};

export type WeekProgress = {
  weekNumber: number;
  label: string;
  days: WeekDay[];
  completionRate: number;
};

export type SprintCycle = {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  currentPhase: Phase;
  currentWeek: number;
  prepChecklist: ChecklistItem[];
  weeks: WeekProgress[];
  reviewNotes: ReviewData;
};

export type ReviewData = {
  wins: string[];
  struggles: string[];
  lessonsLearned: string[];
  nextCycleAdjustments: string[];
  overallRating: number;
  categoryRatings: {
    equipment: number;
    clothing: number;
    food: number;
    exercise: number;
    mindset: number;
  };
};

export type NotionFeedItem = {
  id: string;
  title: string;
  content: string;
  category: ChecklistCategory;
  source: "notion";
  lastSynced: string;
};
