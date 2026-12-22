"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectData } from "@/lib/projectsData";

export default function ProjectShowcase({
  project,
}: {
  project: ProjectData | null;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const hostRef = useRef<HTMLSpanElement>(null);
  const viewBtnRef = useRef<HTMLAnchorElement>(null);
  const desktopScreensRef = useRef<HTMLDivElement>(null);
  const mobileScreensRef = useRef<HTMLDivElement>(null);
  const phoneFlipRef = useRef<HTMLDivElement>(null);
  const [activeLine, setActiveLine] = useState(0);

  useEffect(() => {
    const scope = sectionRef.current;
    if (!project || !scope) return;
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // 1. Chapter Entry Transition (as section enters viewport)
      if (!prefersReducedMotion) {
        const entryTl = gsap.timeline({
          scrollTrigger: {
            trigger: scope,
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        });

        if (hostRef.current) {
          entryTl.fromTo(
            hostRef.current,
            { yPercent: 120, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.3 },
            0.4
          );
        }

        if (titleRef.current) {
          entryTl.fromTo(
            titleRef.current,
            { yPercent: 60, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
            0.5
          );
        }

        if (viewBtnRef.current) {
          entryTl.fromTo(
            viewBtnRef.current,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.3 },
            0.7
          );
        }
      }

      // 2. Responsive Line Triggers orchestrating screen slides and device switching
      const lineElements = scope.querySelectorAll<HTMLElement>("[data-line]");
      if (!lineElements || lineElements.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 48rem) and (orientation: landscape)",
          isMobile: "(max-width: 47.99rem), (orientation: portrait)",
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean; isMobile: boolean };

          lineElements.forEach((lineEl) => {
            const d = Number(lineEl.dataset.line);

            ScrollTrigger.create({
              trigger: lineEl,
              start: isDesktop ? "top 60%" : "top bottom",
              end: isDesktop ? "bottom 40%" : "bottom 20%",
              onEnter: () => {
                setActiveLine(d);
                applyStep(d);
                if (typeof window !== "undefined") {
                  const gesture = d === 0 ? "wave" : d === 1 ? "think" : "thumbs";
                  window.dispatchEvent(new CustomEvent("mascot:gesture", { detail: gesture }));
                }
              },
              onEnterBack: () => {
                setActiveLine(d);
                applyStep(d);
                if (typeof window !== "undefined") {
                  const gesture = d === 0 ? "wave" : d === 1 ? "think" : "thumbs";
                  window.dispatchEvent(new CustomEvent("mascot:gesture", { detail: gesture }));
                }
              },
            });
          });
        }
      );

      function applyStep(step: number) {
        const dur = prefersReducedMotion ? 0.2 : 0.8;

        // Desktop slide transitions: 0 -> 0%, 1 -> -100%, 2 -> -200%
        if (desktopScreensRef.current) {
          gsap.to(desktopScreensRef.current, {
            yPercent: -100 * step,
            duration: dur,
            ease: "power2.inOut",
            overwrite: "auto",
          });
        }

        // Mobile screen slide transitions: 0 -> 0%, 1 -> -100%, 2 -> -200%
        if (mobileScreensRef.current) {
          gsap.to(mobileScreensRef.current, {
            yPercent: -100 * step,
            duration: dur,
            ease: "power2.inOut",
            overwrite: "auto",
          });
        }

        // 3D Phone flip on step 1 (Arabic/alternative languages)
        if (phoneFlipRef.current && !prefersReducedMotion) {
          gsap.to(phoneFlipRef.current, {
            rotateY: step === 1 ? 180 : 0,
            duration: 1.1,
            ease: "back.out(1.4)",
            overwrite: "auto",
          });
        }

        // Device toggle for mobile viewport: step 1 focuses phone (--device: 1), step 0 & 2 focus browser (--device: 0)
        if (stageRef.current) {
          const targetDevice = step === 1 ? 1 : 0;
          const currentDev = parseFloat(
            stageRef.current.style.getPropertyValue("--device") || "0"
          );
          const devObj = { val: isNaN(currentDev) ? 0 : currentDev };
          gsap.to(devObj, {
            val: targetDevice,
            duration: dur,
            ease: "power2.inOut",
            overwrite: "auto",
            onUpdate: () => {
              stageRef.current?.style.setProperty(
                "--device",
                devObj.val.toFixed(3)
              );
            },
          });
        }
      }
    }, scope);

    return () => {
      ctx.revert();
    };
  }, [project]);

  if (!project) {
    return null;
  }

  const desktopSlides = [
    project.desktopScreens[0] || project.cover,
    project.desktopScreens[1] || project.desktopScreens[0] || project.cover,
    project.desktopScreens[2] || project.desktopScreens[0] || project.cover,
  ].filter(Boolean);

  const mobileSlides = [
    project.mobileScreens[0] || project.cover,
    project.mobileScreens[1] || project.mobileScreens[0] || project.cover,
    project.mobileScreens[2] || project.mobileScreens[0] || project.cover,
  ].filter(Boolean);

  const mobileFlipSlide = project.mobileScreens[3] || mobileSlides[0] || project.cover;

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="tour__chapter bg-grid relative select-none"
      style={
        {
          "--side": 1,
          "--tint": project.tint,
          backgroundColor: project.tint,
          color: project.text,
        } as React.CSSProperties
      }
      data-mascot="left"
      data-mascot-outfit={project.mascotOutfit || "coder"}
    >
      {/* Pinned Stage during chapter scroll */}
      <div
        ref={stageRef}
        className="tour__stage grid-page sticky top-0 h-svh grid-rows-[auto_1fr] overflow-hidden pt-10 pb-[40svh] md:landscape:pt-[max(clamp(1.5rem,7svh,4.5rem),100svh-49vw-9rem)] md:landscape:pb-0"
        style={{ "--device": 0 } as React.CSSProperties}
      >
        {/* Title and View Project Button */}
        <div className="tour__title col-span-full row-start-1 flex flex-wrap items-end justify-between gap-x-6 gap-y-5 md:landscape:col-span-7 md:landscape:col-start-6 z-20">
          <h2
            ref={titleRef}
            className="font-['Funnel_Display',sans-serif] text-[2.25rem] leading-[0.9] font-semibold tracking-[-0.025em] md:text-[min(7vw-1.6rem,6.5rem)]"
          >
            {project.title}
          </h2>
          <Link
            ref={viewBtnRef}
            href={`/projects/${project.id}`}
            className="button outline-none focus-visible:ring-2 focus-visible:ring-[#2261e9] focus-visible:ring-offset-2"
          >
            View project
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M1 7h12m0 0L8 2m5 5-5 5" />
            </svg>
          </Link>
        </div>

        {/* Presentation Stage: Desktop Browser + Floating 3D Phone */}
        <div className="tour__span col-span-full row-start-2 mt-4 md:mt-12 md:landscape:col-span-8">
          <div className="tour__frame relative">
            {/* Desktop Browser Window Mockup */}
            <div className="relative tour__browser">
              <span className="dither absolute inset-0 translate-1.5 rounded-[12px]" />
              <div className="border-[#0b0b0c]/15 bg-[#fbfbf8] relative overflow-hidden rounded-[12px] border shadow-2xl">
                {/* Window header with macOS dots and URL bar */}
                <div className="border-[#0b0b0c]/10 relative flex h-8 items-center gap-1.5 border-b px-3 md:h-9">
                  <span className="bg-[#0b0b0c]/20 w-2.5 h-2.5 rounded-full" />
                  <span className="bg-[#0b0b0c]/20 w-2.5 h-2.5 rounded-full" />
                  <span className="bg-[#0b0b0c]/20 w-2.5 h-2.5 rounded-full" />
                  <span className="bg-[#0b0b0c]/5 text-[#0b0b0c]/70 absolute left-1/2 -translate-x-1/2 overflow-hidden rounded-full px-3 py-0.5 text-[11px] font-medium md:text-xs">
                    <span ref={hostRef} className="inline-block">
                      {project.domain || project.id}
                    </span>
                  </span>
                </div>
                {/* Desktop Viewport content */}
                <div className="tour__screen relative isolate aspect-[16/10] max-h-[calc(100svh-7vw-11.9rem)] w-full overflow-hidden max-md:max-h-[calc(75cqh-2rem)] md:portrait:max-h-[calc(100cqh-7rem)]">
                  <div
                    ref={desktopScreensRef}
                    className="screens relative flex size-full flex-col"
                  >
                    {desktopSlides.map((src, i) => (
                      <div key={i} className="size-full shrink-0 relative aspect-[16/10]">
                        <Image
                          src={src}
                          alt={`${project.title} — ${project.role} desktop preview ${i + 1}`}
                          fill
                          sizes="(min-width: 768px) 66vw, 100vw"
                          className="object-cover object-top"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Phone Mockup */}
            <div className="tour__phone [container-type:inline-size] absolute z-20 [perspective:100cqw]">
              <div
                ref={phoneFlipRef}
                className="tour__flip relative"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                {/* 3D Depth Layered Backing (Internal core slices) */}
                <div
                  className="absolute inset-0 rounded-[16.6cqw] bg-[#3a3a3c]"
                  style={{ transform: "translateZ(-1cqw)" }}
                />
                <div
                  className="absolute inset-0 rounded-[16.6cqw] bg-[#3a3a3c]"
                  style={{ transform: "translateZ(0cqw)" }}
                />
                <div
                  className="absolute inset-0 rounded-[16.6cqw] bg-[#3a3a3c]"
                  style={{ transform: "translateZ(1cqw)" }}
                />

                {/* Phone Front Face */}
                <div
                  className="[container-type:inline-size] relative"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "translateZ(2.5cqw)",
                  }}
                >
                  <div className="relative">
                    <span className="dither absolute inset-0 translate-1.5 rounded-[16.6cqw]" />
                    <div className="bg-[#0b0b0c] relative rounded-[16.6cqw] p-[3.6cqw] shadow-2xl">
                      {/* Physical side buttons */}
                      <span className="absolute top-[17%] right-full h-[5%] w-[0.7cqw] rounded-l-[0.6cqw] bg-[#0b0b0c]" />
                      <span className="absolute top-[25%] right-full h-[8%] w-[0.7cqw] rounded-l-[0.6cqw] bg-[#0b0b0c]" />
                      <span className="absolute top-[35%] right-full h-[8%] w-[0.7cqw] rounded-l-[0.6cqw] bg-[#0b0b0c]" />
                      <span className="absolute top-[28%] left-full h-[12%] w-[0.7cqw] rounded-r-[0.6cqw] bg-[#0b0b0c]" />

                      {/* Screen Glass Bezel */}
                      <div className="bg-[#fbfbf8] relative isolate aspect-[390/844] overflow-hidden rounded-[13cqw]">
                        {/* iOS Status Bar */}
                        <div className="grid h-[14cqw] grid-cols-[1fr_29.7cqw_1fr] items-center text-[4cqw] font-semibold text-[#0b0b0c] tracking-[-0.02em] px-[2cqw]">
                          <span className="justify-self-center text-[3.6cqw]">
                            9:41
                          </span>
                          <span className="bg-[#0b0b0c] h-[8.8cqw] rounded-full" />
                          <span className="flex items-center gap-[1.3cqw] justify-self-center">
                            {/* Signal Bars */}
                            <svg
                              className="h-[2.8cqw]"
                              viewBox="0 0 18 12"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <rect y="7.5" width="3" height="4.5" rx="1" />
                              <rect x="5" y="5" width="3" height="7" rx="1" />
                              <rect
                                x="10"
                                y="2.5"
                                width="3"
                                height="9.5"
                                rx="1"
                              />
                              <rect x="15" width="3" height="12" rx="1" />
                            </svg>
                            {/* Battery icon */}
                            <svg
                              className="h-[3cqw]"
                              viewBox="0 0 27 13"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <rect
                                x=".5"
                                y=".5"
                                width="23"
                                height="12"
                                rx="3.5"
                                fill="none"
                                stroke="currentColor"
                                opacity=".35"
                              />
                              <rect
                                x="2"
                                y="2"
                                width="20"
                                height="9"
                                rx="2"
                              />
                            </svg>
                          </span>
                        </div>

                        {/* Mobile Screen Slides */}
                        <div className="absolute inset-x-0 top-[14cqw] bottom-0 overflow-hidden">
                          <div
                            ref={mobileScreensRef}
                            className="screens relative flex size-full flex-col"
                          >
                            {mobileSlides.map((src, i) => (
                              <div key={i} className="size-full shrink-0 relative aspect-[390/725]">
                                <Image
                                  src={src}
                                  alt={`${project.title} responsive mobile preview ${i + 1}`}
                                  fill
                                  sizes="(min-width: 768px) 18vw, 35vw"
                                  className="object-cover object-top"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phone Back Face (Rotated 180deg for 3D flip, Japanese version) */}
                <div
                  className="[container-type:inline-size] absolute inset-0"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg) translateZ(2.5cqw)",
                  }}
                >
                  <div className="relative size-full">
                    <span className="dither absolute inset-0 translate-1.5 rounded-[16.6cqw]" />
                    <div className="bg-[#0b0b0c] relative rounded-[16.6cqw] p-[3.6cqw] shadow-2xl size-full">
                      {/* Physical side buttons (reversed on back) */}
                      <span className="absolute top-[17%] left-full h-[5%] w-[0.7cqw] rounded-r-[0.6cqw] bg-[#0b0b0c]" />
                      <span className="absolute top-[25%] left-full h-[8%] w-[0.7cqw] rounded-r-[0.6cqw] bg-[#0b0b0c]" />
                      <span className="absolute top-[35%] left-full h-[8%] w-[0.7cqw] rounded-r-[0.6cqw] bg-[#0b0b0c]" />
                      <span className="absolute top-[28%] right-full h-[12%] w-[0.7cqw] rounded-l-[0.6cqw] bg-[#0b0b0c]" />

                      <div className="bg-[#fbfbf8] relative isolate aspect-[390/844] overflow-hidden rounded-[13cqw]">
                        {/* iOS Status Bar */}
                        <div className="grid h-[14cqw] grid-cols-[1fr_29.7cqw_1fr] items-center text-[4cqw] font-semibold text-[#0b0b0c] tracking-[-0.02em] px-[2cqw]">
                          <span className="justify-self-center text-[3.6cqw]">
                            9:41
                          </span>
                          <span className="bg-[#0b0b0c] h-[8.8cqw] rounded-full" />
                          <span className="flex items-center gap-[1.3cqw] justify-self-center">
                            <svg
                              className="h-[2.8cqw]"
                              viewBox="0 0 18 12"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <rect y="7.5" width="3" height="4.5" rx="1" />
                              <rect x="5" y="5" width="3" height="7" rx="1" />
                              <rect
                                x="10"
                                y="2.5"
                                width="3"
                                height="9.5"
                                rx="1"
                              />
                              <rect x="15" width="3" height="12" rx="1" />
                            </svg>
                            <svg
                              className="h-[3cqw]"
                              viewBox="0 0 27 13"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <rect
                                x=".5"
                                y=".5"
                                width="23"
                                height="12"
                                rx="3.5"
                                fill="none"
                                stroke="currentColor"
                                opacity=".35"
                              />
                              <rect
                                x="2"
                                y="2"
                                width="20"
                                height="9"
                                rx="2"
                              />
                            </svg>
                          </span>
                        </div>
                        {/* Flipped Screen Content */}
                        <div className="absolute inset-x-0 top-[14cqw] bottom-0 overflow-hidden">
                          {mobileFlipSlide && (
                            <Image
                              src={mobileFlipSlide}
                              alt={`${project.title} mobile preview`}
                              fill
                              sizes="(min-width: 768px) 18vw, 35vw"
                              className="object-cover object-top"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Narrative tour lines scrolling past pinned stage */}
      <div
        className="tour__lines grid-page pointer-events-none relative overflow-x-clip -mt-[100svh] pt-[100svh] pb-[8svh] md:landscape:pt-[60svh] md:landscape:pb-[52svh]"
        data-side="left"
      >
        {/* Stop 0 */}
        <div
          className="col-span-full min-h-[36svh] md:landscape:col-span-4 md:landscape:min-h-[42svh] md:landscape:col-start-1"
          data-line="0"
        >
          <div
            className={`tour__bubble text-[#0b0b0c] transition-all duration-300 ${
              activeLine === 0 ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <span className="tour__tail tour__tail--shadow" />
            <span className="tour__tail" />
            <p className="font-['Funnel_Display',sans-serif] text-[clamp(1.125rem,2vw,2.125rem)] leading-[1.1] font-semibold tracking-[-0.02em]">
              {project.bubbleText || (
                <>
                  This is <span style={{ color: project.accent }}>{project.title}</span>.{" "}
                  {project.role}
                  {project.stack ? ` with ${project.stack}` : ""}.
                </>
              )}
            </p>
          </div>
        </div>

        {/* Stop 1 */}
        <div
          className="col-span-full min-h-[36svh] md:landscape:col-span-4 md:landscape:min-h-[42svh] md:landscape:col-start-1"
          data-line="1"
          data-flip="true"
        >
          <div
            className={`tour__bubble text-[#0b0b0c] transition-all duration-300 ${
              activeLine === 1 ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <span className="tour__tail tour__tail--shadow" />
            <span className="tour__tail" />
            <p className="font-['Funnel_Display',sans-serif] text-[clamp(1.125rem,2vw,2.125rem)] leading-[1.1] font-semibold tracking-[-0.02em]">
              {project.lead || project.featureTitle || project.title}
            </p>
          </div>
        </div>

        {/* Stop 2 */}
        <div
          className="col-span-full min-h-[36svh] md:landscape:col-span-4 md:landscape:min-h-[42svh] md:landscape:col-start-1"
          data-line="2"
        >
          <div
            className={`tour__bubble text-[#0b0b0c] transition-all duration-300 ${
              activeLine === 2 ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <span className="tour__tail tour__tail--shadow" />
            <span className="tour__tail" />
            <p className="font-['Funnel_Display',sans-serif] text-[clamp(1.125rem,2vw,2.125rem)] leading-[1.1] font-semibold tracking-[-0.02em]">
              {project.featureDesc || project.body[0] || `Built in ${project.year}.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
