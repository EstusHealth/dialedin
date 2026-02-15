"use client";

import { useState } from "react";
import {
  Trophy,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Plus,
  X,
  Star,
} from "lucide-react";

type ReviewState = {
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

const CATEGORY_LABELS: Record<string, string> = {
  equipment: "Equipment",
  clothing: "Clothing",
  food: "Food & Nutrition",
  exercise: "Exercise",
  mindset: "Mindset",
};

export default function ReviewForm() {
  const [review, setReview] = useState<ReviewState>({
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
  });

  function addItem(
    field: "wins" | "struggles" | "lessonsLearned" | "nextCycleAdjustments",
    value: string
  ) {
    if (!value.trim()) return;
    setReview((prev) => ({
      ...prev,
      [field]: [...prev[field], value.trim()],
    }));
  }

  function removeItem(
    field: "wins" | "struggles" | "lessonsLearned" | "nextCycleAdjustments",
    index: number
  ) {
    setReview((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  }

  function setCategoryRating(category: string, rating: number) {
    setReview((prev) => ({
      ...prev,
      categoryRatings: {
        ...prev.categoryRatings,
        [category]: rating,
      },
    }));
  }

  const avgRating =
    Object.values(review.categoryRatings).reduce((a, b) => a + b, 0) /
    Object.values(review.categoryRatings).filter((r) => r > 0).length || 0;

  return (
    <div className="space-y-8">
      {/* Overall Rating */}
      <div className="rounded-2xl border border-border bg-surface p-6 text-center">
        <h3 className="mb-2 text-lg font-semibold">Overall Cycle Rating</h3>
        <p className="mb-4 text-sm text-muted">
          How dialed in were you this cycle?
        </p>
        <div className="flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() =>
                setReview((prev) => ({ ...prev, overallRating: star }))
              }
              className="transition-transform hover:scale-110"
            >
              <Star
                size={32}
                className={
                  review.overallRating >= star
                    ? "fill-accent text-accent"
                    : "text-border"
                }
              />
            </button>
          ))}
        </div>
        {review.overallRating > 0 && (
          <p className="mt-2 font-mono text-sm text-accent">
            {review.overallRating}/5
          </p>
        )}
      </div>

      {/* Category Ratings */}
      <div className="rounded-2xl border border-border bg-surface p-6">
        <h3 className="mb-4 text-lg font-semibold">Category Breakdown</h3>
        <div className="space-y-4">
          {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
            <div key={key} className="flex items-center gap-4">
              <span className="w-32 text-sm text-muted">{label}</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setCategoryRating(key, rating)}
                    className={`h-8 w-8 rounded-lg text-xs font-bold transition-all ${
                      review.categoryRatings[
                        key as keyof typeof review.categoryRatings
                      ] >= rating
                        ? "bg-accent text-white"
                        : "bg-surface-elevated text-muted hover:bg-border"
                    }`}
                  >
                    {rating}
                  </button>
                ))}
              </div>
              <span className="ml-auto font-mono text-xs text-muted">
                {review.categoryRatings[
                  key as keyof typeof review.categoryRatings
                ] || "—"}
                /5
              </span>
            </div>
          ))}
        </div>
        {avgRating > 0 && (
          <div className="mt-4 border-t border-border pt-4 text-center">
            <span className="text-sm text-muted">Average: </span>
            <span className="font-mono text-lg font-bold text-accent">
              {avgRating.toFixed(1)}
            </span>
          </div>
        )}
      </div>

      {/* Reflection Sections */}
      <ListSection
        title="Wins"
        subtitle="What went right this cycle?"
        icon={<Trophy size={18} className="text-success" />}
        items={review.wins}
        onAdd={(v) => addItem("wins", v)}
        onRemove={(i) => removeItem("wins", i)}
        accentColor="success"
      />

      <ListSection
        title="Struggles"
        subtitle="Where did you fall off or struggle?"
        icon={<AlertTriangle size={18} className="text-warning" />}
        items={review.struggles}
        onAdd={(v) => addItem("struggles", v)}
        onRemove={(i) => removeItem("struggles", i)}
        accentColor="warning"
      />

      <ListSection
        title="Lessons Learned"
        subtitle="Key takeaways from this cycle"
        icon={<Lightbulb size={18} className="text-accent" />}
        items={review.lessonsLearned}
        onAdd={(v) => addItem("lessonsLearned", v)}
        onRemove={(i) => removeItem("lessonsLearned", i)}
        accentColor="accent"
      />

      <ListSection
        title="Next Cycle Adjustments"
        subtitle="What will you change for the next 6 weeks?"
        icon={<ArrowRight size={18} className="text-accent-secondary" />}
        items={review.nextCycleAdjustments}
        onAdd={(v) => addItem("nextCycleAdjustments", v)}
        onRemove={(i) => removeItem("nextCycleAdjustments", i)}
        accentColor="accent-secondary"
      />
    </div>
  );
}

function ListSection({
  title,
  subtitle,
  icon,
  items,
  onAdd,
  onRemove,
  accentColor,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  items: string[];
  onAdd: (value: string) => void;
  onRemove: (index: number) => void;
  accentColor: string;
}) {
  const [inputValue, setInputValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onAdd(inputValue);
    setInputValue("");
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="mb-4 flex items-center gap-2">
        {icon}
        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="text-xs text-muted">{subtitle}</p>
        </div>
      </div>

      {items.length > 0 && (
        <div className="mb-4 space-y-2">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-2 rounded-lg bg-surface-elevated px-3 py-2"
            >
              <div
                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-${accentColor}`}
              />
              <span className="flex-1 text-sm">{item}</span>
              <button
                onClick={() => onRemove(index)}
                className="shrink-0 text-muted transition-colors hover:text-danger"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={`Add a ${title.toLowerCase().slice(0, -1)}...`}
          className="flex-1 rounded-lg border border-border bg-surface-elevated px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          disabled={!inputValue.trim()}
          className="flex items-center gap-1 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-secondary disabled:opacity-30"
        >
          <Plus size={14} />
        </button>
      </form>
    </div>
  );
}
