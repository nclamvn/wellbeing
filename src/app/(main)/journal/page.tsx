"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { JournalEntryCard } from "@/components/journal/JournalEntryCard";
import { useEntries } from "@/lib/hooks/useEntries";
import { Search } from "lucide-react";

export default function JournalPage() {
  const { entries, loading } = useEntries();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return entries;
    const lower = query.toLowerCase();
    return entries.filter(
      (e) =>
        e.content.toLowerCase().includes(lower) ||
        e.tags.some((t) => t.toLowerCase().includes(lower))
    );
  }, [entries, query]);

  return (
    <div>
      <Header title="Nhật ký" />

      <div className="px-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-gray" />
          <input
            type="text"
            placeholder="Tìm kiếm..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream border border-warm-gray-light/50 text-sm placeholder:text-warm-gray focus:outline-none focus:ring-2 focus:ring-sage/30"
          />
        </div>

        {/* Entries */}
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-cream rounded-xl animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-warm-gray">{query ? "Không tìm thấy kết quả" : "Chưa có nhật ký nào"}</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filtered.map((entry) => (
              <JournalEntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
