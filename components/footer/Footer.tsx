"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import type { SettingsContent } from "@/lib/siteContent";

export default function Footer({
  settings,
  ownerName,
  availability,
}: {
  settings: SettingsContent;
  ownerName: string;
  availability: string;
}) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigator.clipboard.writeText(settings.email).then(() => {
      setCopied(true);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("mascot:react", { detail: "copied" }));
      }
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2400);
    });
  };

  const handleTrickClick = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("mascot:trick"));
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[#0b0b0c] text-[#fbfbf8] bg-grid grid-page before:bg-grid before:bg-[#0b0b0c] relative min-h-lvh md:h-lvh content-start pt-[10svh] pb-[var(--margin)] before:absolute before:inset-x-0 before:bottom-[calc(100%-1px)] before:h-16 md:grid-rows-[1fr_auto] md:content-stretch md:pt-[18svh]"
      data-mascot="outro"
      data-mascot-gesture="wave"
    >
      {/* Top Section */}
      <div className="col-span-4 md:col-span-8 z-10">
        <h2 className="font-['Funnel_Display',sans-serif] text-[clamp(3rem,8vw,8.5rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-[#fbfbf8]">
          Got a project?
        </h2>
        <p className="font-['Funnel_Display',sans-serif] text-[#fbfbf8]/60 mt-4 text-[clamp(1.25rem,2vw,2rem)] tracking-[-0.02em] md:mt-6">
          {availability}
        </p>

        <div className="relative mt-5 inline-block md:mt-8">
          <a
            href={`mailto:${settings.email}`}
            onClick={handleEmailClick}
            className="font-['Funnel_Display',sans-serif] text-[#fbfbf8] decoration-[#fbfbf8]/40 hover:decoration-[#fbfbf8] inline-block text-[clamp(1.75rem,3.6vw,3.5rem)] font-light tracking-[-0.03em] underline decoration-1 underline-offset-[0.18em] transition-colors cursor-pointer"
            title="Click to copy email"
          >
            {settings.email}
          </a>

          {/* Copy Feedback Tooltip */}
          {copied && (
            <span className="absolute -bottom-8 left-0 font-['Space_Grotesk',sans-serif] text-xs tracking-normal text-[#2261e9] bg-[#fbfbf8] px-2.5 py-1 rounded-full font-medium shadow-md transition-all animate-fade-in">
              Copied to clipboard!
            </span>
          )}
        </div>
      </div>

      {/* Bottom Subgrid Links */}
      <div className="col-span-4 mt-10 grid grid-cols-subgrid gap-y-4 md:col-span-12 md:mt-0 md:gap-y-6 z-10 pb-4 md:pb-0">
        {/* Row 1: External Profiles */}
        {settings.instagram && (
          <a
            href={settings.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="font-['Funnel_Display',sans-serif] group col-span-2 flex items-center gap-2 text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none font-semibold tracking-[-0.03em] text-[#fbfbf8] md:col-span-3 hover:opacity-80 transition-opacity"
          >
            Instagram
            <svg
              className="size-[0.5em] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M3 11 11 3m0 0H4m7 0v7" />
            </svg>
          </a>
        )}

        {settings.github && (
          <a
            href={settings.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-['Funnel_Display',sans-serif] group col-span-2 flex items-center gap-2 text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none font-semibold tracking-[-0.03em] text-[#fbfbf8] md:col-span-3 hover:opacity-80 transition-opacity"
          >
            GitHub
            <svg
              className="size-[0.5em] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M3 11 11 3m0 0H4m7 0v7" />
            </svg>
          </a>
        )}

        {/* Row 2: Secondary Navigation & Actions */}
        <span className="text-[#fbfbf8]/50 col-span-2 text-[0.9375rem] md:col-span-3 md:col-start-1">
          © 2026 {ownerName}
        </span>

        <Link
          href="/services"
          className="text-[#fbfbf8]/50 hover:text-[#fbfbf8] col-span-2 text-[0.9375rem] transition-colors md:col-span-3"
        >
          Services
        </Link>

        <button
          type="button"
          onClick={handleTrickClick}
          className="text-[#fbfbf8]/50 hover:text-[#fbfbf8] col-span-2 hidden cursor-pointer text-left text-[0.9375rem] transition-colors motion-safe:block md:col-span-3"
          data-trick
        >
          Do a trick
        </button>

        {/* Row 3: US Industry & Service Links */}
        <nav
          aria-label="Website design services"
          className="col-span-4 md:col-span-12 flex flex-wrap gap-x-6 gap-y-2 pt-2 border-t border-[#fbfbf8]/10 text-xs text-[#fbfbf8]/50"
        >
          <Link
            href="/services/med-spa-website-design"
            className="hover:text-[#fbfbf8] transition-colors"
          >
            Med Spa Website Design
          </Link>
          <Link
            href="/services/fitness-website-design"
            className="hover:text-[#fbfbf8] transition-colors"
          >
            Fitness Website Design
          </Link>
          <Link
            href="/services/service-business-website-design"
            className="hover:text-[#fbfbf8] transition-colors"
          >
            Service Business Website Design
          </Link>
          <Link
            href="/services/custom-nextjs-development"
            className="hover:text-[#fbfbf8] transition-colors"
          >
            Custom Next.js Development
          </Link>
        </nav>
      </div>
    </footer>
  );
}
