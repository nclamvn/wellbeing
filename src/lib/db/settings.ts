import { db } from "./database";
import type { AppSettings } from "@/types/settings";

const DEFAULT_SETTINGS: Omit<AppSettings, "id"> = {
  responseStyle: "gentle",
  reminderEnabled: false,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export async function getSettings(): Promise<AppSettings> {
  const settings = await db.settings.toCollection().first();
  if (settings) return settings;

  const id = await db.settings.add({
    ...DEFAULT_SETTINGS,
    createdAt: new Date(),
    updatedAt: new Date(),
  } as AppSettings);
  return (await db.settings.get(id))!;
}

export async function updateSettings(updates: Partial<AppSettings>): Promise<void> {
  const settings = await getSettings();
  await db.settings.update(settings.id!, { ...updates, updatedAt: new Date() });
}
