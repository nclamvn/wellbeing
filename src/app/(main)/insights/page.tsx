"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { MoodChart } from "@/components/insights/MoodChart";
import { useMoodData, type TimeRange } from "@/lib/hooks/useMoodData";
import { cn } from "@/lib/utils/cn";

export default function InsightsPage() {
  const [range, setRange] = useState<TimeRange>("week");
  const { chartData, triggers, helpful, topEmotions, loading } = useMoodData(range);

  return (
    <div>
      <Header title="Insights" />

      <div className="px-4 space-y-5">
        {/* Range toggle */}
        <div className="flex gap-2 bg-cream rounded-xl p-1">
          {(["week", "month"] as TimeRange[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-lg transition-colors",
                range === r ? "bg-sage text-white" : "text-warm-gray hover:text-foreground"
              )}
            >
              {r === "week" ? "7 ngày" : "30 ngày"}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-cream rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* Mood chart */}
            <Card>
              <p className="text-sm font-medium mb-3">Mức nặng nề theo ngày</p>
              <MoodChart data={chartData} />
            </Card>

            {/* Top emotions */}
            {topEmotions.length > 0 && (
              <Card>
                <p className="text-sm font-medium mb-3">Cảm xúc thường gặp</p>
                <div className="space-y-2">
                  {topEmotions.map((e) => (
                    <div key={e.label} className="flex items-center gap-3">
                      <span
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: e.color }}
                      />
                      <span className="text-sm flex-1">{e.label}</span>
                      <span className="text-xs text-warm-gray">{e.count} lần</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Triggers */}
            {triggers.length > 0 && (
              <Card>
                <p className="text-sm font-medium mb-3">Chủ đề thường gặp</p>
                <div className="space-y-2">
                  {triggers.map((t) => (
                    <div key={t.tag} className="flex items-center justify-between">
                      <span className="text-sm">{t.label}</span>
                      <span className="text-xs text-warm-gray bg-cream px-2 py-0.5 rounded-full">
                        {t.count}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* What helped */}
            {helpful.length > 0 && (
              <Card>
                <p className="text-sm font-medium mb-3">Điều giúp ích</p>
                <div className="space-y-2">
                  {helpful.map((h) => (
                    <div key={h.item} className="flex items-center justify-between">
                      <span className="text-sm">{h.item}</span>
                      <span className="text-xs text-warm-gray bg-cream px-2 py-0.5 rounded-full">
                        {h.count}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {chartData.length === 0 && topEmotions.length === 0 && (
              <div className="text-center py-12">
                <p className="text-warm-gray">Chưa có đủ dữ liệu</p>
                <p className="text-sm text-warm-gray mt-1">Hãy bắt đầu ghi chép để xem insights!</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
