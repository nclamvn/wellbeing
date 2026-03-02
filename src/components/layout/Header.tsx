"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  right?: React.ReactNode;
  className?: string;
}

export function Header({ title, showBack, right, className }: HeaderProps) {
  const router = useRouter();

  return (
    <header className={cn("flex items-center justify-between px-4 py-3 min-h-[52px]", className)}>
      <div className="w-10">
        {showBack && (
          <button
            onClick={() => router.back()}
            className="p-1.5 -ml-1.5 rounded-full hover:bg-warm-gray-light/30 transition-colors"
          >
            <ArrowLeft size={22} className="text-foreground" />
          </button>
        )}
      </div>
      {title && <h1 className="text-lg font-semibold text-foreground">{title}</h1>}
      <div className="w-10 flex justify-end">{right}</div>
    </header>
  );
}
