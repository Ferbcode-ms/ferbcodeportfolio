"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { AboutContent } from "@/lib/siteContent";

export default function About({ content }: { content: AboutContent }) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  const highlightSet = new Set(
    content.highlightWords
      .split(",")
      .map((w) => w.trim().toLowerCase())
      .filter(Boolean)
  );
  const words = content.biography.trim().split(/\s+/).filter(Boolean);

  useEffect(() => {
    const scope = sectionRef.current;
    if (!scope) return;

    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const wordEls = textRef.current?.querySelectorAll(".about-word");
      if (!wordEls || wordEls.length === 0) return;

      if (prefersReducedMotion) {
        gsap.set(wordEls, { opacity: 1 });
        return;
      }

      // Scroll-scrubbed word opacity matching sebg.ch
      const isDesktop = window.matchMedia("(min-width: 48rem)").matches;
      gsap.fromTo(
        wordEls,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: scope,
            start: isDesktop ? "top top" : "top 50%",
            end: isDesktop ? "bottom bottom" : "bottom 50%",
            scrub: true,
          },
        }
      );
    }, scope);

    return () => {
      ctx.revert();
    };
  }, [content.biography]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="about relative bg-[#fbfbf8] text-[#0b0b0c] md:h-[150svh]"
      data-mascot="left"
    >
      <div className="bg-grid grid-page py-[14svh] md:sticky md:top-0 md:h-svh md:content-center md:py-0">
        <p
          ref={textRef}
          className="about__text font-['Funnel_Display',sans-serif] col-span-4 text-[clamp(1.75rem,3.3vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.03em] md:col-span-7 md:col-start-6 select-none"
        >
          {words.map((word, i) => {
            const cleanWord = word.replace(/^[^\w]+|[^\w]+$/g, "").toLowerCase();
            const isHighlighted = highlightSet.has(cleanWord);
            const isLast = i === words.length - 1;

            return (
              <span
                key={`${word}-${i}`}
                className={`about-word inline-block transition-opacity ${
                  isLast ? "" : "mr-[0.25em]"
                } ${isHighlighted ? "text-[#2261e9] font-light" : ""}`}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
