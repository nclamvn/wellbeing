import { db } from "./database";

export async function exportAllData(): Promise<string> {
  const entries = await db.entries.toArray();
  const settings = await db.settings.toArray();

  return JSON.stringify(
    { exportedAt: new Date().toISOString(), entries, settings },
    null,
    2
  );
}

export async function deleteAllData(): Promise<void> {
  await db.entries.clear();
  await db.settings.clear();
}
