"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, BookOpen, BarChart3, Sparkles, Settings } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const NAV_ITEMS = [
  { href: "/home", label: "Trang chủ", icon: Home },
  { href: "/journal", label: "Nhật ký", icon: BookOpen },
  { href: "/insights", label: "Insights", icon: BarChart3 },
  { href: "/toolbox", label: "Công cụ", icon: Sparkles },
  { href: "/settings", label: "Cài đặt", icon: Settings },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-cream/95 backdrop-blur-sm border-t border-warm-gray-light/30 safe-bottom z-40">
      <div className="max-w-lg mx-auto flex items-center justify-around py-2">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors min-w-[56px]",
                active ? "text-sage" : "text-warm-gray hover:text-sage-dark"
              )}
            >
              <Icon size={22} strokeWidth={active ? 2.2 : 1.8} />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
