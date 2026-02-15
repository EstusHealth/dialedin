"use client";

import { useState, useEffect } from "react";
import { Wrench, RotateCcw } from "lucide-react";
import ChecklistSection from "@/components/ChecklistSection";
import { loadSprint, updateChecklist, resetSprint } from "@/lib/storage";
import { SprintCycle } from "@/types";

export default function PrepPage() {
  const [sprint, setSprint] = useState<SprintCycle | null>(null);

  useEffect(() => {
    setSprint(loadSprint());
  }, []);

  if (!sprint) return null;

  const completed = sprint.prepChecklist.filter((i) => i.completed).length;
  const total = sprint.prepChecklist.length;
  const progress = Math.round((completed / total) * 100);

  function handleToggle(id: string, checked: boolean) {
    const updated = updateChecklist(sprint!, id, checked);
    setSprint(updated);
  }

  function handleReset() {
    if (
      window.confirm(
        "Reset all prep checklist items? This cannot be undone."
      )
    ) {
      const fresh = resetSprint();
      setSprint(fresh);
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
              <Wrench size={20} className="text-accent" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Prep & Transition</h1>
              <p className="text-sm text-muted">Week 1 — Set the foundation</p>
            </div>
          </div>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs text-muted transition-colors hover:border-danger hover:text-danger"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      {/* Overall progress */}
      <div className="rounded-2xl border border-border bg-surface p-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium">Overall Prep Progress</span>
          <span className="font-mono text-lg font-bold text-accent">
            {progress}%
          </span>
        </div>
        <div className="mb-2 h-3 overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent to-accent-secondary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-muted">
          {completed} of {total} items completed
        </p>
        {progress === 100 && (
          <div className="mt-3 rounded-lg bg-success/10 px-3 py-2 text-center text-sm font-medium text-success">
            Prep complete. You&apos;re ready to execute.
          </div>
        )}
      </div>

      {/* Checklist */}
      <ChecklistSection
        items={sprint.prepChecklist}
        onToggle={handleToggle}
      />
    </div>
  );
}
