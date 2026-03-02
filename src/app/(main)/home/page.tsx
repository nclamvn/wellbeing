"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { JournalEntryCard } from "@/components/journal/JournalEntryCard";
import { useRecentEntries } from "@/lib/hooks/useEntries";
import { getGreeting } from "@/lib/utils/date";
import { Zap, PenLine, Sun, ArrowRight } from "lucide-react";

const DAILY_PROMPTS = [
  "Hôm nay bạn mang theo cảm xúc gì?",
  "Điều gì đang chiếm nhiều suy nghĩ của bạn?",
  "Nếu cảm xúc có màu sắc, hôm nay nó là gì?",
  "Bạn đang cần điều gì nhất lúc này?",
  "Có điều gì bạn muốn nói mà chưa nói được?",
];

function getDailyPrompt(): string {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  return DAILY_PROMPTS[dayOfYear % DAILY_PROMPTS.length];
}

const SESSION_TYPES = [
  {
    href: "/session/quick-release",
    icon: Zap,
    label: "Xả nhanh",
    description: "Ghi cảm xúc → AI phản hồi",
    color: "bg-sage/10 text-sage",
  },
  {
    href: "/session/deep-write",
    icon: PenLine,
    label: "Viết sâu",
    description: "Viết tự do → AI đồng hành",
    color: "bg-lavender/10 text-lavender-dark",
  },
  {
    href: "/session/check-in",
    icon: Sun,
    label: "Check-in",
    description: "Ghi nhận nhanh cảm xúc",
    color: "bg-amber/10 text-amber-dark",
  },
];

export default function HomePage() {
  const { entries, loading } = useRecentEntries(3);

  return (
    <div className="px-4 pt-6 space-y-6">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-semibold">{getGreeting()} 🌿</h1>
        <p className="text-warm-gray mt-1 text-sm">{getDailyPrompt()}</p>
      </div>

      {/* Session CTAs */}
      <div className="space-y-2.5">
        {SESSION_TYPES.map(({ href, icon: Icon, label, description, color }) => (
          <Link key={href} href={href}>
            <Card className="flex items-center gap-4 hover:shadow-sm transition-shadow mb-2.5">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
                <Icon size={22} />
              </div>
              <div className="flex-1">
                <p className="font-medium">{label}</p>
                <p className="text-sm text-warm-gray">{description}</p>
              </div>
              <ArrowRight size={18} className="text-warm-gray-light" />
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent entries */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Gần đây</h2>
          <Link href="/journal" className="text-sm text-sage font-medium">
            Xem tất cả
          </Link>
        </div>

        {loading ? (
          <div className="space-y-2">
            {[1, 2].map((i) => (
              <div key={i} className="h-20 bg-cream rounded-xl animate-pulse" />
            ))}
          </div>
        ) : entries.length === 0 ? (
          <Card className="text-center py-8">
            <p className="text-warm-gray">Chưa có ghi chép nào</p>
            <p className="text-sm text-warm-gray mt-1">Bắt đầu phiên đầu tiên nhé!</p>
          </Card>
        ) : (
          <div className="space-y-2.5">
            {entries.map((entry) => (
              <JournalEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
