"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) {
          setDone(true);
        }
      }}
      className="preloader-curtain fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0b0c] pointer-events-none select-none"
    >
      <div className="preloader-mark flex flex-col items-center gap-4 px-6">
        <div className="flex items-baseline font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-none tracking-[-0.04em] text-[#fbfbf8]">
          <span className="font-semibold">Ferb</span>
          <span className="font-light text-[#fbfbf8]/75">code</span>
          <span className="ml-1 inline-block size-2 rounded-full bg-[#2261e9]" />
        </div>

        <div className="h-[2px] w-32 overflow-hidden rounded-full bg-[#fbfbf8]/15">
          <div className="preloader-bar h-full w-full rounded-full bg-[#2261e9]" />
        </div>
      </div>
    </div>
  );
}
