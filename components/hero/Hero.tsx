"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { HeroContent } from "@/lib/siteContent";

export default function Hero({ content }: { content: HeroContent }) {
  const heroRef = useRef<HTMLElement>(null);
  const headlineWords = content.headline.trim().split(/\s+/).filter(Boolean);

  useEffect(() => {
    const scope = heroRef.current;
    if (!scope) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Entrance animations matching sebg.ch timing
    const ctx = gsap.context(() => {
      const words = scope.querySelectorAll(".reveal-word");
      const buttons = scope.querySelectorAll(".reveal-btn");

      if (prefersReducedMotion) {
        if (words) gsap.set(words, { yPercent: 0, opacity: 1 });
        if (buttons) gsap.set(buttons, { yPercent: 0, opacity: 1 });
        return;
      }

      // Reveal words in hero__name and headline
      if (words && words.length > 0) {
        gsap.from(words, {
          yPercent: 115,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.07,
          delay: 0.2,
        });
      }

      // Reveal CTA button
      if (buttons && buttons.length > 0) {
        gsap.from(buttons, {
          yPercent: 60,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          delay: 0.2,
          clearProps: "translate,opacity",
        });
      }
    }, scope);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      data-mascot="hero"
      data-mascot-gesture="wave"
      className="hero bg-[#2261e9] text-[#fbfbf8] bg-grid grid-page relative h-svh min-h-[600px] grid-rows-[auto_1fr] pt-5 pb-[var(--margin)] md:pt-6 select-none overflow-hidden"
    >
      {/* Top Left: Name and Title */}
      <div className="hero__name font-['Funnel_Display',sans-serif] col-span-2 self-center text-[clamp(1.125rem,2.2vw,2.25rem)] leading-[1.05] tracking-[-0.03em] whitespace-nowrap md:col-span-6 z-20">
        <span className="block font-semibold overflow-hidden">
          <span className="inline-block reveal-word">{content.name}</span>
        </span>
        <span className="block font-light overflow-hidden">
          <span className="inline-block reveal-word">{content.title}</span>
        </span>
      </div>

      {/* Top Right: Call to action button */}
      <div className="col-span-2 flex justify-end md:col-span-6 z-20">
        <a
          href={content.cta_url || "#contact"}
          className="button reveal-btn"
          onClick={(e) => {
            const target = content.cta_url || "#contact";
            if (target.startsWith("#")) {
              e.preventDefault();
              const contact = document.querySelector(target);
              if (contact) contact.scrollIntoView({ behavior: "smooth" });
            }
          }}
        >
          {content.cta_text}
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M7 1v12m0 0 5-5m-5 5L2 8" />
          </svg>
        </a>
      </div>

      {/* Main Display Headline */}
      <h1 className="font-['Funnel_Display',sans-serif] col-span-4 self-start pt-3 sm:pt-6 text-[clamp(2.5rem,8vw,10.5rem)] leading-[0.9] font-semibold tracking-[-0.045em] md:col-span-8 md:self-end md:pt-0 z-20 pointer-events-none">
        {headlineWords.map((word, idx) => {
          const isLast = idx === headlineWords.length - 1;
          return (
            <span
              key={`${word}-${idx}`}
              className={`inline-block overflow-hidden ${isLast ? "" : "mr-[0.25em]"}`}
            >
              <span
                className={`inline-block reveal-word ${isLast ? "font-light" : ""}`}
              >
                {word}
              </span>
            </span>
          );
        })}
      </h1>
    </section>
  );
}
