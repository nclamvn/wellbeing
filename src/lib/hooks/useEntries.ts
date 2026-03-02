"use client";

import { useState, useEffect, useCallback } from "react";
import { getAllEntries, getRecentEntries, searchEntries, getEntriesByDateRange } from "@/lib/db/entries";
import type { JournalEntry } from "@/types/entry";

export function useEntries() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const data = await getAllEntries();
    setEntries(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { entries, loading, refresh };
}

export function useRecentEntries(limit: number = 5) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRecentEntries(limit).then((data) => {
      setEntries(data);
      setLoading(false);
    });
  }, [limit]);

  return { entries, loading };
}
