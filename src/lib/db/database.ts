import Dexie, { type EntityTable } from "dexie";
import type { JournalEntry } from "@/types/entry";
import type { AppSettings } from "@/types/settings";

class LangDatabase extends Dexie {
  entries!: EntityTable<JournalEntry, "id">;
  settings!: EntityTable<AppSettings, "id">;

  constructor() {
    super("lang-db");
    this.version(1).stores({
      entries: "++id, createdAt, sessionId, *tags, helpful",
      settings: "++id",
    });
  }
}

export const db = new LangDatabase();
