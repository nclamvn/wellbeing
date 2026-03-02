"use client";

import { cn } from "@/lib/utils/cn";

interface TagProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  color?: string;
  className?: string;
}

export function Tag({ label, selected, onClick, color, className }: TagProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
        selected
          ? "bg-sage text-white shadow-sm"
          : "bg-cream text-warm-gray border border-warm-gray-light hover:border-sage hover:text-sage",
        className
      )}
      style={selected && color ? { backgroundColor: color } : undefined}
    >
      {label}
    </button>
  );
}
