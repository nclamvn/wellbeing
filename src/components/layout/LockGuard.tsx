"use client";

import { useLock } from "@/lib/hooks/useLock";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function LockGuard({ children }: { children: React.ReactNode }) {
  const { isLocked, hasPasscode } = useLock();
  const router = useRouter();

  useEffect(() => {
    if (hasPasscode && isLocked) {
      router.replace("/lock");
    }
  }, [isLocked, hasPasscode, router]);

  if (hasPasscode && isLocked) return null;
  return <>{children}</>;
}
