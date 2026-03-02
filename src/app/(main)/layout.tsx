"use client";

import { BottomNav } from "@/components/layout/BottomNav";
import { LockGuard } from "@/components/layout/LockGuard";
import { LockProvider } from "@/lib/hooks/useLock";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <LockProvider>
      <LockGuard>
        <div className="min-h-dvh pb-20 max-w-lg mx-auto">
          {children}
        </div>
        <BottomNav />
      </LockGuard>
    </LockProvider>
  );
}
