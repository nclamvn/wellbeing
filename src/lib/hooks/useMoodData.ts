"use client";

import { useState, useEffect } from "react";
import { getEntriesByDateRange } from "@/lib/db/entries";
import { getEmotionById } from "@/lib/constants/emotions";
import { JOURNAL_TAGS } from "@/lib/constants/tags";
import type { JournalEntry } from "@/types/entry";

export type TimeRange = "week" | "month";

interface MoodDataPoint {
  date: string;
  heaviness: number;
  label: string;
}

interface TriggerData {
  tag: string;
  label: string;
  count: number;
}

interface HelpfulData {
  item: string;
  count: number;
}

export function useMoodData(range: TimeRange = "week") {
  const [chartData, setChartData] = useState<MoodDataPoint[]>([]);
  const [triggers, setTriggers] = useState<TriggerData[]>([]);
  const [helpful, setHelpful] = useState<HelpfulData[]>([]);
  const [topEmotions, setTopEmotions] = useState<{ label: string; count: number; color: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const now = new Date();
    const from = new Date();
    if (range === "week") from.setDate(now.getDate() - 7);
    else from.setMonth(now.getMonth() - 1);

    getEntriesByDateRange(from, now).then((entries) => {
      // Chart data: group by day, average heaviness
      const byDay = new Map<string, number[]>();
      entries.forEach((e) => {
        const day = new Date(e.createdAt).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
        const arr = byDay.get(day) || [];
        arr.push(e.heavinessBefore);
        byDay.set(day, arr);
      });

      const chart: MoodDataPoint[] = [];
      byDay.forEach((values, date) => {
        const avg = values.reduce((a, b) => a + b, 0) / values.length;
        chart.push({ date, heaviness: Math.round(avg * 10) / 10, label: date });
      });
      setChartData(chart.reverse());

      // Triggers: count tags
      const tagCount = new Map<string, number>();
      entries.forEach((e) => {
        e.tags.forEach((t) => {
          tagCount.set(t, (tagCount.get(t) || 0) + 1);
        });
      });
      const triggerArr: TriggerData[] = [];
      tagCount.forEach((count, tag) => {
        const label = JOURNAL_TAGS.find((jt) => jt.id === tag)?.label ?? tag;
        triggerArr.push({ tag, label, count });
      });
      setTriggers(triggerArr.sort((a, b) => b.count - a.count).slice(0, 5));

      // What helped
      const helpCount = new Map<string, number>();
      entries.forEach((e) => {
        (e.whatHelped ?? []).forEach((h) => {
          helpCount.set(h, (helpCount.get(h) || 0) + 1);
        });
      });
      const helpArr: HelpfulData[] = [];
      helpCount.forEach((count, item) => helpArr.push({ item, count }));
      setHelpful(helpArr.sort((a, b) => b.count - a.count));

      // Top emotions
      const emotionCount = new Map<string, number>();
      entries.forEach((e) => {
        e.emotions.forEach((em) => {
          emotionCount.set(em.emotionId, (emotionCount.get(em.emotionId) || 0) + 1);
        });
      });
      const emotionArr: { label: string; count: number; color: string }[] = [];
      emotionCount.forEach((count, id) => {
        const em = getEmotionById(id);
        if (em) emotionArr.push({ label: em.label, count, color: em.color });
      });
      setTopEmotions(emotionArr.sort((a, b) => b.count - a.count).slice(0, 5));

      setLoading(false);
    });
  }, [range]);

  return { chartData, triggers, helpful, topEmotions, loading };
}
