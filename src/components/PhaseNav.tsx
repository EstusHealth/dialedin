"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wrench, Flame, BarChart3 } from "lucide-react";
import { PHASES } from "@/lib/constants";
import { Phase } from "@/types";

const iconMap = {
  Wrench,
  Flame,
  BarChart3,
};

export default function PhaseNav() {
  const pathname = usePathname();

  function getPhaseFromPath(): Phase | null {
    if (pathname === "/prep") return "prep";
    if (pathname === "/execution") return "execution";
    if (pathname === "/review") return "review";
    return null;
  }

  const currentPhase = getPhaseFromPath();

  return (
    <nav className="flex gap-1 rounded-xl bg-surface p-1">
      {PHASES.map((phase) => {
        const Icon = iconMap[phase.icon as keyof typeof iconMap];
        const isActive = currentPhase === phase.id;

        return (
          <Link
            key={phase.id}
            href={`/${phase.id}`}
            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
              isActive
                ? "bg-accent text-white shadow-lg shadow-accent/25"
                : "text-muted hover:text-foreground hover:bg-surface-elevated"
            }`}
          >
            <Icon size={16} />
            <span className="hidden sm:inline">{phase.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
