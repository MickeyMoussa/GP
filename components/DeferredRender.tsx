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

    let timeoutId: number | undefined;
    let idleId: number | undefined;

    const enable = () => setReady(true);

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(enable, { timeout: timeoutMs });
    } else {
      timeoutId = window.setTimeout(enable, timeoutMs);
    }

    return () => {
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [ready, timeoutMs]);

  if (!ready) return null;
  return <>{children}</>;
}
