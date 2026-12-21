"use client";

import { useState, useCallback, useRef, useEffect } from "react";

export default function SoundToggle() {
  const [soundPressed, setSoundPressed] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Close AudioContext when component unmounts to prevent memory/hardware leaks
  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Subtle synthesized audio feedback when toggled
  const playSoundEffect = useCallback((enable: boolean) => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      // Higher cheerful blip on enable, lower blip on mute
      const now = ctx.currentTime;
      if (enable) {
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
      } else {
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(330, now + 0.08);
      }

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.09);
    } catch {
      // Graceful fallback if Web Audio is restricted
    }
  }, []);

  const handleToggle = () => {
    const nextState = !soundPressed;
    setSoundPressed(nextState);
    playSoundEffect(nextState);
  };

  return (
    <button
      type="button"
      className="sound-toggle button !fixed right-4 bottom-4 md:right-6 md:bottom-6 !z-50 size-11 justify-center rounded-full !p-0 pointer-events-auto"
      aria-label={soundPressed ? "Mute audio effects" : "Enable audio effects"}
      aria-pressed={soundPressed}
      onClick={handleToggle}
    >
      <svg
        className="w-4 h-4 transition-transform duration-200"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{ color: "#0b0b0c" }}
      >
        <path d="M1.5 6H4l3.5-3v10L4 10H1.5z" />
        <path
          className={soundPressed ? "hidden" : "inline"}
          d="m10.5 6 4 4m0-4-4 4"
        />
        <path
          className={soundPressed ? "inline" : "hidden"}
          d="M10 5.5a3.5 3.5 0 0 1 0 5M12 3a6.5 6.5 0 0 1 0 10"
        />
      </svg>
    </button>
  );
}
