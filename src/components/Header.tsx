"use client";

import Link from "next/link";
import { Target } from "lucide-react";
import PhaseNav from "./PhaseNav";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
            <Target size={18} className="text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight">DIALED IN</span>
        </Link>
        <PhaseNav />
      </div>
    </header>
  );
}
