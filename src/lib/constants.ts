import { PhaseConfig, ChecklistItem } from "@/types";

export const PHASES: PhaseConfig[] = [
  {
    id: "prep",
    label: "Prep & Transition",
    weekRange: "Week 1",
    description:
      "Set the foundation. Lock in your gear, food plan, training schedule, and environment. No half-measures.",
    icon: "Wrench",
  },
  {
    id: "execution",
    label: "Execution",
    weekRange: "Weeks 2-5",
    description:
      "Four weeks of locked-in work. Follow the plan, track daily, adjust only when necessary.",
    icon: "Flame",
  },
  {
    id: "review",
    label: "Review & Cooldown",
    weekRange: "Week 6",
    description:
      "Reflect on what worked, what didn't, and what changes for the next cycle.",
    icon: "BarChart3",
  },
];

export const DEFAULT_PREP_CHECKLIST: ChecklistItem[] = [
  // Equipment
  {
    id: "eq-1",
    category: "equipment",
    title: "Workstation setup verified",
    description: "Desk, chair, monitor, keyboard, mouse all dialed in",
    completed: false,
  },
  {
    id: "eq-2",
    category: "equipment",
    title: "Backup equipment ready",
    description: "Chargers, cables, backup drives, headphones",
    completed: false,
  },
  {
    id: "eq-3",
    category: "equipment",
    title: "Training gear inspected",
    description: "Shoes, gloves, bands, weights - everything in working order",
    completed: false,
  },
  {
    id: "eq-4",
    category: "equipment",
    title: "Recovery tools stocked",
    description: "Foam roller, lacrosse ball, ice packs, heating pad",
    completed: false,
  },
  // Clothing
  {
    id: "cl-1",
    category: "clothing",
    title: "Work wardrobe prepped",
    description: "5 days of clean, ready-to-go outfits laid out or planned",
    completed: false,
  },
  {
    id: "cl-2",
    category: "clothing",
    title: "Training clothes sorted",
    description: "Enough clean gym gear for the week without mid-week laundry",
    completed: false,
  },
  {
    id: "cl-3",
    category: "clothing",
    title: "Laundry schedule set",
    description: "Know exactly when laundry happens so it never blocks you",
    completed: false,
  },
  // Food
  {
    id: "fd-1",
    category: "food",
    title: "Meal plan written for Week 1",
    description: "Every meal for 7 days planned out - no decisions at mealtime",
    completed: false,
  },
  {
    id: "fd-2",
    category: "food",
    title: "Grocery list completed",
    description: "Full list ready based on meal plan",
    completed: false,
  },
  {
    id: "fd-3",
    category: "food",
    title: "Grocery shopping done",
    description: "Fridge and pantry stocked for the full week",
    completed: false,
  },
  {
    id: "fd-4",
    category: "food",
    title: "Meal prep completed",
    description: "Batch cook proteins, chop vegetables, prep containers",
    completed: false,
  },
  {
    id: "fd-5",
    category: "food",
    title: "Supplements stocked",
    description: "Vitamins, protein, creatine, whatever you use - stocked up",
    completed: false,
  },
  // Exercise
  {
    id: "ex-1",
    category: "exercise",
    title: "4-week training program written",
    description:
      "Every session planned with exercises, sets, reps, and progression",
    completed: false,
  },
  {
    id: "ex-2",
    category: "exercise",
    title: "Gym schedule locked",
    description: "Training times blocked on calendar - non-negotiable",
    completed: false,
  },
  {
    id: "ex-3",
    category: "exercise",
    title: "Rest day protocol defined",
    description: "Active recovery plan - walks, stretching, mobility work",
    completed: false,
  },
  // Mindset
  {
    id: "ms-1",
    category: "mindset",
    title: "Goals written and visible",
    description: "Clear objectives for this 6-week cycle posted where you see them",
    completed: false,
  },
  {
    id: "ms-2",
    category: "mindset",
    title: "Distractions identified and blocked",
    description: "Social media limits, notification settings, app blockers in place",
    completed: false,
  },
  {
    id: "ms-3",
    category: "mindset",
    title: "Accountability set up",
    description: "Partner, coach, or system to keep you honest",
    completed: false,
  },
  // Environment
  {
    id: "en-1",
    category: "environment",
    title: "Workspace deep cleaned",
    description: "Clean desk, organized cables, zero clutter",
    completed: false,
  },
  {
    id: "en-2",
    category: "environment",
    title: "Sleep environment optimized",
    description: "Blackout curtains, cool temp, phone out of reach",
    completed: false,
  },
];

export const CATEGORY_LABELS: Record<string, string> = {
  equipment: "Equipment",
  clothing: "Clothing",
  food: "Food & Nutrition",
  exercise: "Exercise & Training",
  mindset: "Mindset",
  environment: "Environment",
};

export const CATEGORY_ICONS: Record<string, string> = {
  equipment: "Wrench",
  clothing: "Shirt",
  food: "UtensilsCrossed",
  exercise: "Dumbbell",
  mindset: "Brain",
  environment: "Home",
};
