"use client";

import { useState, useEffect } from "react";
import { Timer } from "lucide-react";

export default function SprintTimer({
  startDate,
}: {
  startDate: string;
}) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const start = new Date(startDate);
  const endDate = new Date(start);
  endDate.setDate(endDate.getDate() + 42); // 6 weeks

  const totalMs = endDate.getTime() - start.getTime();
  const elapsedMs = now.getTime() - start.getTime();
  const progress = Math.max(0, Math.min(100, (elapsedMs / totalMs) * 100));

  const daysRemaining = Math.max(
    0,
    Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  );

  const currentWeek = Math.min(
    6,
    Math.max(1, Math.ceil(elapsedMs / (7 * 24 * 60 * 60 * 1000)))
  );

  let phaseName = "Prep & Transition";
  if (currentWeek >= 2 && currentWeek <= 5) phaseName = "Execution";
  if (currentWeek === 6) phaseName = "Review & Cooldown";

  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="mb-4 flex items-center gap-2">
        <Timer size={18} className="text-accent" />
        <h3 className="text-sm font-semibold">Sprint Progress</h3>
      </div>

      <div className="mb-6 grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-2xl font-bold text-accent">{daysRemaining}</p>
          <p className="text-xs text-muted">Days Left</p>
        </div>
        <div>
          <p className="text-2xl font-bold">
            {currentWeek}<span className="text-sm text-muted">/6</span>
          </p>
          <p className="text-xs text-muted">Current Week</p>
        </div>
        <div>
          <p className="text-2xl font-bold font-mono text-accent">
            {Math.round(progress)}%
          </p>
          <p className="text-xs text-muted">Complete</p>
        </div>
      </div>

      {/* Week blocks */}
      <div className="mb-2 flex gap-1">
        {[1, 2, 3, 4, 5, 6].map((week) => (
          <div
            key={week}
            className={`h-2 flex-1 rounded-full transition-all ${
              week < currentWeek
                ? "bg-accent"
                : week === currentWeek
                ? "bg-accent/50"
                : "bg-border"
            }`}
          />
        ))}
      </div>
      <div className="flex justify-between text-[10px] text-muted">
        <span>Prep</span>
        <span>Execution</span>
        <span>Review</span>
      </div>

      <div className="mt-4 rounded-lg bg-surface-elevated px-3 py-2 text-center">
        <span className="text-xs text-muted">Current Phase: </span>
        <span className="text-xs font-semibold text-accent">{phaseName}</span>
      </div>
    </div>
  );
}
