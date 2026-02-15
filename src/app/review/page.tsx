"use client";

import { BarChart3, RefreshCcw } from "lucide-react";
import ReviewForm from "@/components/ReviewForm";

export default function ReviewPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
            <BarChart3 size={20} className="text-accent" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Review & Cooldown</h1>
            <p className="text-sm text-muted">
              Week 6 — Reflect, rate, and plan the next cycle
            </p>
          </div>
        </div>
      </div>

      {/* Review purpose */}
      <div className="rounded-2xl border border-border bg-surface p-6">
        <div className="mb-3 flex items-center gap-2">
          <RefreshCcw size={16} className="text-accent" />
          <h3 className="text-sm font-semibold">Why Review Matters</h3>
        </div>
        <p className="text-sm leading-relaxed text-muted">
          The review phase is where the real growth happens. Without honest
          reflection, you repeat the same mistakes. Rate each category, capture
          your wins and struggles, and document what changes for the next cycle.
          This isn&apos;t about being hard on yourself — it&apos;s about getting
          better every 6 weeks.
        </p>
      </div>

      {/* Review Form */}
      <ReviewForm />
    </div>
  );
}
