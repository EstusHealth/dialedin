"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  UtensilsCrossed,
  Dumbbell,
  CheckCircle2,
  Circle,
} from "lucide-react";

type DayEntry = {
  label: string;
  date: string;
  meals: { done: boolean };
  exercise: { done: boolean; type: string };
  focusScore: number;
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function generateWeekDays(weekNumber: number): DayEntry[] {
  return DAYS.map((day) => ({
    label: day,
    date: `Week ${weekNumber} - ${day}`,
    meals: { done: false },
    exercise: { done: false, type: "Rest" },
    focusScore: 0,
  }));
}

export default function WeekTracker() {
  const [currentWeek, setCurrentWeek] = useState(1);
  const [weeks, setWeeks] = useState<Record<number, DayEntry[]>>(() => ({
    1: generateWeekDays(1),
    2: generateWeekDays(2),
    3: generateWeekDays(3),
    4: generateWeekDays(4),
  }));

  const weekDays = weeks[currentWeek];

  function toggleMeals(dayIndex: number) {
    setWeeks((prev) => {
      const updated = [...prev[currentWeek]];
      updated[dayIndex] = {
        ...updated[dayIndex],
        meals: { done: !updated[dayIndex].meals.done },
      };
      return { ...prev, [currentWeek]: updated };
    });
  }

  function toggleExercise(dayIndex: number) {
    setWeeks((prev) => {
      const updated = [...prev[currentWeek]];
      updated[dayIndex] = {
        ...updated[dayIndex],
        exercise: {
          ...updated[dayIndex].exercise,
          done: !updated[dayIndex].exercise.done,
        },
      };
      return { ...prev, [currentWeek]: updated };
    });
  }

  function setFocusScore(dayIndex: number, score: number) {
    setWeeks((prev) => {
      const updated = [...prev[currentWeek]];
      updated[dayIndex] = { ...updated[dayIndex], focusScore: score };
      return { ...prev, [currentWeek]: updated };
    });
  }

  const completedDays = weekDays.filter(
    (d) => d.meals.done && d.exercise.done && d.focusScore > 0
  ).length;

  return (
    <div className="space-y-6">
      {/* Week selector */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentWeek((w) => Math.max(1, w - 1))}
          disabled={currentWeek === 1}
          className="rounded-lg p-2 transition-colors hover:bg-surface-elevated disabled:opacity-30"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="text-center">
          <h3 className="text-lg font-semibold">
            Execution Week {currentWeek}
          </h3>
          <p className="text-xs text-muted">
            {completedDays}/7 days tracked
          </p>
        </div>
        <button
          onClick={() => setCurrentWeek((w) => Math.min(4, w + 1))}
          disabled={currentWeek === 4}
          className="rounded-lg p-2 transition-colors hover:bg-surface-elevated disabled:opacity-30"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Progress bar */}
      <div>
        <div className="mb-1 flex justify-between text-xs text-muted">
          <span>Week Completion</span>
          <span className="font-mono text-accent">
            {Math.round((completedDays / 7) * 100)}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent to-accent-secondary transition-all duration-500"
            style={{ width: `${(completedDays / 7) * 100}%` }}
          />
        </div>
      </div>

      {/* Day grid */}
      <div className="space-y-3">
        {weekDays.map((day, index) => (
          <div
            key={day.label}
            className="rounded-xl border border-border bg-surface-elevated p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold">{day.label}</span>
              {day.meals.done && day.exercise.done && day.focusScore > 0 ? (
                <span className="flex items-center gap-1 text-xs text-success">
                  <CheckCircle2 size={14} /> Complete
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs text-muted">
                  <Circle size={14} /> Incomplete
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              {/* Meals */}
              <button
                onClick={() => toggleMeals(index)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                  day.meals.done
                    ? "bg-success/10 text-success"
                    : "bg-surface text-muted hover:text-foreground"
                }`}
              >
                <UtensilsCrossed size={14} />
                Meals
              </button>

              {/* Exercise */}
              <button
                onClick={() => toggleExercise(index)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                  day.exercise.done
                    ? "bg-success/10 text-success"
                    : "bg-surface text-muted hover:text-foreground"
                }`}
              >
                <Dumbbell size={14} />
                Training
              </button>

              {/* Focus Score */}
              <div className="ml-auto flex items-center gap-1.5">
                <Flame size={14} className="text-accent" />
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((score) => (
                    <button
                      key={score}
                      onClick={() => setFocusScore(index, score)}
                      className={`h-6 w-6 rounded text-xs font-bold transition-all ${
                        day.focusScore >= score
                          ? "bg-accent text-white"
                          : "bg-surface text-muted hover:bg-surface-elevated"
                      }`}
                    >
                      {score}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Week overview stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-2xl font-bold text-accent">
            {weekDays.filter((d) => d.meals.done).length}
            <span className="text-sm text-muted">/7</span>
          </p>
          <p className="mt-1 text-xs text-muted">Meals On Plan</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-2xl font-bold text-accent">
            {weekDays.filter((d) => d.exercise.done).length}
            <span className="text-sm text-muted">/7</span>
          </p>
          <p className="mt-1 text-xs text-muted">Training Days</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 text-center">
          <p className="text-2xl font-bold text-accent">
            {weekDays.reduce((sum, d) => sum + d.focusScore, 0) > 0
              ? (
                  weekDays.reduce((sum, d) => sum + d.focusScore, 0) /
                  weekDays.filter((d) => d.focusScore > 0).length
                ).toFixed(1)
              : "—"}
          </p>
          <p className="mt-1 text-xs text-muted">Avg Focus</p>
        </div>
      </div>
    </div>
  );
}
