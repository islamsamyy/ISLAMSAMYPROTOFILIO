'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const ThreeBackgroundCanvas = dynamic(
  () => import('./ThreeBackgroundCanvas').then((m) => m.ThreeBackgroundCanvas),
  { ssr: false }
);

export function GlobalBackgroundClient() {
  const [enableWebGL, setEnableWebGL] = useState(false);

  useEffect(() => {
    // Skip heavy Three.js WebGL canvas on mobile phones (< 768px) or reduced-motion
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktop || prefersReduced) return;

    // Defer WebGL initialization until browser is idle so FCP/LCP stay instant
    const ric = (window as any).requestIdleCallback as
      | ((cb: () => void, opts?: { timeout: number }) => number)
      | undefined;
    if (ric) {
      const id = ric(() => setEnableWebGL(true), { timeout: 1200 });
      return () => (window as any).cancelIdleCallback?.(id);
    }
    const timer = setTimeout(() => setEnableWebGL(true), 600);
    return () => clearTimeout(timer);
  }, []);

  if (!enableWebGL) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[radial-gradient(ellipse_at_top,_rgba(0,0,0,0.035)_0%,_transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.04)_0%,_transparent_65%)]"
      />
    );
  }

  return <ThreeBackgroundCanvas className="fixed inset-0 pointer-events-none z-0 overflow-hidden" />;
}
