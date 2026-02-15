import Link from "next/link";
import { Wrench, Flame, BarChart3, ArrowRight } from "lucide-react";
import { PhaseConfig } from "@/types";

const iconMap = {
  Wrench,
  Flame,
  BarChart3,
};

export default function PhaseCard({
  phase,
  progress,
}: {
  phase: PhaseConfig;
  progress: number;
}) {
  const Icon = iconMap[phase.icon as keyof typeof iconMap];

  return (
    <Link
      href={`/${phase.id}`}
      className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
          <Icon size={20} className="text-accent" />
        </div>
        <span className="text-xs font-medium uppercase tracking-wider text-muted">
          {phase.weekRange}
        </span>
      </div>

      <h3 className="mb-2 text-lg font-semibold">{phase.label}</h3>
      <p className="mb-6 text-sm leading-relaxed text-muted">
        {phase.description}
      </p>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="mb-1 flex justify-between text-xs">
          <span className="text-muted">Progress</span>
          <span className="font-mono text-accent">{progress}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-accent transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center gap-1 text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
        Open <ArrowRight size={14} />
      </div>
    </Link>
  );
}
