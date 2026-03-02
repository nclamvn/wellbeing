import { db } from "./database";
import type { JournalEntry } from "@/types/entry";

export async function createEntry(entry: Omit<JournalEntry, "id" | "createdAt" | "updatedAt">): Promise<number> {
  const now = new Date();
  const id = await db.entries.add({
    ...entry,
    createdAt: now,
    updatedAt: now,
  } as JournalEntry);
  return id as number;
}

export async function updateEntry(id: number, updates: Partial<JournalEntry>): Promise<void> {
  await db.entries.update(id, { ...updates, updatedAt: new Date() });
}

export async function getEntry(id: number): Promise<JournalEntry | undefined> {
  return db.entries.get(id);
}

export async function getAllEntries(): Promise<JournalEntry[]> {
  return db.entries.orderBy("createdAt").reverse().toArray();
}

export async function getRecentEntries(limit: number = 5): Promise<JournalEntry[]> {
  return db.entries.orderBy("createdAt").reverse().limit(limit).toArray();
}

export async function getEntriesByDateRange(from: Date, to: Date): Promise<JournalEntry[]> {
  return db.entries
    .where("createdAt")
    .between(from, to)
    .reverse()
    .toArray();
}

export async function searchEntries(query: string): Promise<JournalEntry[]> {
  const lower = query.toLowerCase();
  const all = await db.entries.orderBy("createdAt").reverse().toArray();
  return all.filter(
    (e) =>
      e.content.toLowerCase().includes(lower) ||
      e.tags.some((t) => t.toLowerCase().includes(lower))
  );
}

export async function deleteEntry(id: number): Promise<void> {
  await db.entries.delete(id);
}

export async function deleteAllEntries(): Promise<void> {
  await db.entries.clear();
}
