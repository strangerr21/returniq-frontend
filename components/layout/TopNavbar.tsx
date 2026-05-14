"use client";

import { Sparkles } from "lucide-react";

interface TopNavbarProps {
  title: string;
  subtitle?: string;
}

export function TopNavbar({ title, subtitle }: TopNavbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-100 bg-white/90 backdrop-blur-xl px-8">
      <div className="flex items-center gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">{title}</h1>
          {subtitle && (
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-brand-400" />
              <p className="text-[11px] text-gray-400 font-medium">{subtitle}</p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
