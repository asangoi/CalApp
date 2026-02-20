'use client';

import { useEffect, useState } from 'react';

const CELL_HEIGHT = 64; // px per hour

function getTopPx(now: Date): number {
  const minutes = now.getHours() * 60 + now.getMinutes();
  return (minutes / 60) * CELL_HEIGHT;
}

export default function CurrentTimeIndicator() {
  const [top, setTop] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setTop(getTopPx(new Date()));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (top === null) return null;

  return (
    <div
      className="absolute left-0 right-0 z-10 flex items-center pointer-events-none"
      style={{ top }}
    >
      {/* Dot */}
      <div className="relative flex-shrink-0 w-3 h-3 -ml-1.5">
        <div className="absolute inset-0 rounded-full bg-rose-500 animate-pulse-ring" />
        <div className="absolute inset-0.5 rounded-full bg-rose-500" />
      </div>
      {/* Line */}
      <div className="flex-1 h-px bg-rose-500" />
    </div>
  );
}
