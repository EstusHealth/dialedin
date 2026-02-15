"use client";

import { useState, useEffect } from "react";
import { Target, Zap, Calendar } from "lucide-react";
import PhaseCard from "@/components/PhaseCard";
import SprintTimer from "@/components/SprintTimer";
import { PHASES } from "@/lib/constants";
import { loadSprint } from "@/lib/storage";
import { SprintCycle } from "@/types";

export default function Home() {
  const [sprint, setSprint] = useState<SprintCycle | null>(null);

  useEffect(() => {
    setSprint(loadSprint());
  }, []);

  if (!sprint) return null;

  const prepProgress = Math.round(
    (sprint.prepChecklist.filter((i) => i.completed).length /
      sprint.prepChecklist.length) *
      100
  );

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5">
          <Zap size={14} className="text-accent" />
          <span className="text-xs font-medium text-accent">
            6-Week Focus Sprint
          </span>
        </div>
        <h1 className="mb-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Get <span className="text-accent">Dialed In</span>
        </h1>
        <p className="mx-auto max-w-lg text-muted">
          1 week prep. 4 weeks locked in. 1 week review. Equipment, nutrition,
          training, mindset — everything set up so you can focus on what
          matters.
        </p>
      </div>

      {/* Sprint Timer */}
      <SprintTimer startDate={sprint.startDate} />

      {/* Timeline visualization */}
      <div className="rounded-2xl border border-border bg-surface p-6">
        <div className="mb-4 flex items-center gap-2">
          <Calendar size={18} className="text-accent" />
          <h2 className="text-sm font-semibold">6-Week Timeline</h2>
        </div>
        <div className="flex gap-1">
          {/* Week 1 - Prep */}
          <div className="flex-1 rounded-lg border border-accent/30 bg-accent/5 p-3 text-center">
            <p className="text-[10px] font-medium uppercase tracking-wider text-accent">
              Week 1
            </p>
            <p className="mt-1 text-xs text-muted">Prep</p>
          </div>
          {/* Weeks 2-5 - Execution */}
          {[2, 3, 4, 5].map((week) => (
            <div
              key={week}
              className="flex-1 rounded-lg border border-border bg-surface-elevated p-3 text-center"
            >
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                Week {week}
              </p>
              <p className="mt-1 text-xs text-muted">Execute</p>
            </div>
          ))}
          {/* Week 6 - Review */}
          <div className="flex-1 rounded-lg border border-border bg-surface-elevated p-3 text-center">
            <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
              Week 6
            </p>
            <p className="mt-1 text-xs text-muted">Review</p>
          </div>
        </div>
      </div>

      {/* Phase Cards */}
      <div>
        <div className="mb-4 flex items-center gap-2">
          <Target size={18} className="text-accent" />
          <h2 className="text-sm font-semibold">Phases</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {PHASES.map((phase) => {
            let progress = 0;
            if (phase.id === "prep") progress = prepProgress;
            // execution and review progress will be dynamic later
            return (
              <PhaseCard key={phase.id} phase={phase} progress={progress} />
            );
          })}
        </div>
      </div>

      {/* Quick motivational footer */}
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <p className="text-lg font-semibold">
          &ldquo;The distance between where you are and where you want to be is
          the discipline you&apos;re willing to maintain.&rdquo;
        </p>
        <p className="mt-2 text-sm text-muted">Lock in. Stay locked.</p>
      </div>
    </div>
  );
}
