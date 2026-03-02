"use client";

import { useState, useEffect, useCallback } from "react";
import { getSettings, updateSettings as dbUpdateSettings } from "@/lib/db/settings";
import type { AppSettings } from "@/types/settings";

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const s = await getSettings();
    setSettings(s);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const updateSettings = useCallback(
    async (updates: Partial<AppSettings>) => {
      await dbUpdateSettings(updates);
      await refresh();
    },
    [refresh]
  );

  return { settings, loading, updateSettings, refresh };
}
