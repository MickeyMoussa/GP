"use client";

import { useEffect, useState } from "react";

type DeferredRenderProps = {
  children: React.ReactNode;
  timeoutMs?: number;
};

export default function DeferredRender({ children, timeoutMs = 1200 }: DeferredRenderProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return undefined;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let idleId: number | undefined;
    const globalWithIdle = globalThis as typeof globalThis & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const enable = () => setReady(true);

    if (globalWithIdle.requestIdleCallback) {
      idleId = globalWithIdle.requestIdleCallback(enable, { timeout: timeoutMs });
    } else {
      timeoutId = globalThis.setTimeout(enable, timeoutMs);
    }

    return () => {
      if (idleId !== undefined && globalWithIdle.cancelIdleCallback) {
        globalWithIdle.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        globalThis.clearTimeout(timeoutId);
      }
    };
  }, [ready, timeoutMs]);

  if (!ready) return null;
  return <>{children}</>;
}
