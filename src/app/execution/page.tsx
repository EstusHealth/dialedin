"use client";

import { Flame, Target } from "lucide-react";
import WeekTracker from "@/components/WeekTracker";

export default function ExecutionPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
            <Flame size={20} className="text-accent" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Execution</h1>
            <p className="text-sm text-muted">
              Weeks 2-5 — Follow the plan, track daily
            </p>
          </div>
        </div>
      </div>

      {/* Focus rules */}
      <div className="rounded-2xl border border-accent/20 bg-accent/5 p-6">
        <div className="mb-3 flex items-center gap-2">
          <Target size={16} className="text-accent" />
          <h3 className="text-sm font-semibold text-accent">
            Execution Rules
          </h3>
        </div>
        <ul className="space-y-2 text-sm text-muted">
          <li className="flex items-start gap-2">
            <span className="mt-0.5 text-accent">01.</span>
            Follow the meal plan. No improvising at mealtime.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 text-accent">02.</span>
            Hit every training session. Modify intensity, never skip.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 text-accent">03.</span>
            Rate your focus honestly every day. Awareness drives improvement.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 text-accent">04.</span>
            Adjust only when necessary. Don&apos;t confuse boredom with need for
            change.
          </li>
        </ul>
      </div>

      {/* Week Tracker */}
      <WeekTracker />
    </div>
  );
}
