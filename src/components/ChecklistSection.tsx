"use client";

import {
  Wrench,
  Shirt,
  UtensilsCrossed,
  Dumbbell,
  Brain,
  Home,
  Check,
} from "lucide-react";
import { ChecklistItem, ChecklistCategory } from "@/types";
import { CATEGORY_LABELS } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  equipment: Wrench,
  clothing: Shirt,
  food: UtensilsCrossed,
  exercise: Dumbbell,
  mindset: Brain,
  environment: Home,
};

export default function ChecklistSection({
  items,
  onToggle,
}: {
  items: ChecklistItem[];
  onToggle: (id: string, completed: boolean) => void;
}) {
  const categories = Array.from(new Set(items.map((item) => item.category)));

  return (
    <div className="space-y-8">
      {categories.map((category) => {
        const categoryItems = items.filter(
          (item) => item.category === category
        );
        const completed = categoryItems.filter((item) => item.completed).length;
        const total = categoryItems.length;
        const Icon = iconMap[category];

        return (
          <div key={category}>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                <Icon size={16} className="text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold">
                  {CATEGORY_LABELS[category]}
                </h3>
                <p className="text-xs text-muted">
                  {completed}/{total} completed
                </p>
              </div>
              <div className="text-right">
                <span className="font-mono text-sm text-accent">
                  {total > 0 ? Math.round((completed / total) * 100) : 0}%
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {categoryItems.map((item) => (
                <ChecklistRow
                  key={item.id}
                  item={item}
                  onToggle={onToggle}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ChecklistRow({
  item,
  onToggle,
}: {
  item: ChecklistItem;
  onToggle: (id: string, completed: boolean) => void;
}) {
  return (
    <button
      onClick={() => onToggle(item.id, !item.completed)}
      className="flex w-full items-start gap-3 rounded-xl border border-border bg-surface-elevated p-4 text-left transition-all hover:border-accent/30"
    >
      <div
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
          item.completed
            ? "border-accent bg-accent"
            : "border-muted"
        }`}
      >
        {item.completed && <Check size={12} className="text-white" />}
      </div>
      <div className="min-w-0 flex-1">
        <p
          className={`text-sm font-medium ${
            item.completed ? "text-muted line-through" : ""
          }`}
        >
          {item.title}
        </p>
        {item.description && (
          <p className="mt-0.5 text-xs text-muted">{item.description}</p>
        )}
      </div>
    </button>
  );
}
