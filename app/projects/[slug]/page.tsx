import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { Metadata } from "next";
import {
  getPublishedProjects,
  getPublishedProjectBySlug,
} from "@/lib/projectsData";
import {
  buildBreadcrumbSchema,
  buildCreativeWorkSchema,
  SITE_BRAND,
} from "@/lib/seo";
import SoundToggle from "@/components/hero/SoundToggle";
import MascotEngine from "@/components/mascot/MascotEngine";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — ${project.role} Case Study`,
    description: project.lead,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      type: "article",
      url: `/projects/${slug}`,
      title: `${project.title} — Case Study | ${SITE_BRAND}`,
      description: project.lead,
      images: project.cover ? [project.cover] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Case Study | ${SITE_BRAND}`,
      description: project.lead,
      images: project.cover ? [project.cover] : [],
    },
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getPublishedProjectBySlug(slug),
    getPublishedProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const currentIndex = allProjects.findIndex((p) => p.id === slug);
  const nextProject =
    allProjects.length > 1
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;

  const desktopScreens =
    project.desktopScreens.length > 0
      ? project.desktopScreens
      : project.cover
        ? [project.cover]
        : [];

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Work", path: "/#work" },
    { name: project.title, path: `/projects/${project.id}` },
  ]);
  const creativeWorkSchema = buildCreativeWorkSchema(project);

  return (
    <main className="relative min-h-screen w-full bg-[#fbfbf8] overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkSchema) }}
      />
      {/* Top Fixed Header Navigation */}
      <nav className="grid-page pointer-events-none fixed inset-x-0 top-0 z-50 pt-4 md:pt-6">
        <div className="col-span-2 md:col-span-6">
          <Link href="/" className="button group pointer-events-auto">
            <svg
              className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M13 7H1m0 0 5-5M1 7l5 5" />
            </svg>
            All work
          </Link>
        </div>
        <div className="col-span-2 flex justify-end md:col-span-6">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="button group pointer-events-auto"
          >
            <span className="max-md:hidden">Visit {project.domain}</span>
            <span className="md:hidden">Visit site</span>
            <svg
              className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M3 11 11 3m0 0H4m7 0v7" />
            </svg>
          </a>
        </div>
      </nav>

      {/* Themed Container with CSS Variables */}
      <div
        style={
          {
            "--tint": project.tint,
            "--accent": project.accent,
            "--text": project.text,
          } as React.CSSProperties
        }
      >
        {/* 1. Case Hero Section */}
        <section
          className="case-hero bg-grid grid-page relative min-h-svh content-start pt-24 pb-[12svh] md:pt-36"
          style={{
            backgroundColor: project.tint,
            color: project.text,
          }}
          data-mascot="project"
          data-mascot-ring={project.accent}
          data-mascot-outfit={project.mascotOutfit || "coder"}
          data-mascot-gesture="wave"
        >
          <nav
            aria-label="Breadcrumb"
            className="col-span-4 md:col-span-8 mb-4 text-xs text-current/60 flex items-center gap-2"
          >
            <Link href="/" className="hover:text-current underline underline-offset-4">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/#work" className="hover:text-current underline underline-offset-4">
              Work
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-current font-medium">
              {project.title}
            </span>
          </nav>

          <h1 className="font-['Funnel_Display',sans-serif] col-span-4 text-[clamp(3.25rem,7.5vw,8rem)] leading-[0.9] font-semibold tracking-[-0.045em] capitalize md:col-span-8">
            {project.title}
          </h1>

          <dl className="col-span-4 mt-6 grid grid-cols-subgrid gap-y-4 md:col-span-8 md:mt-10 md:gap-y-5">
            <div className="col-span-2">
              <dt className="text-current/55 text-sm">Year</dt>
              <dd className="mt-1 font-medium">{project.year}</dd>
            </div>
            <div className="col-span-2 md:col-span-3">
              <dt className="text-current/55 text-sm">Role</dt>
              <dd className="mt-1 font-medium">{project.role}</dd>
            </div>
            <div className="col-span-4 md:col-span-3">
              <dt className="text-current/55 text-sm">Stack</dt>
              <dd className="mt-1 font-medium">{project.stack}</dd>
            </div>
          </dl>

          <div
            className="relative col-span-4 mt-6 block aspect-[3/2] overflow-hidden rounded-[12px] md:col-span-8 md:mt-12"
            data-cover={project.id}
            data-dither="0.2"
            data-tint={project.tint}
          >
            <Image
              src={project.cover}
              alt={`${project.title} — ${project.role} cover preview`}
              fill
              priority
              sizes="(min-width: 768px) 66vw, 100vw"
              className="case-hero__image size-full scale-[1.04] object-cover"
            />
          </div>
        </section>

        {/* 2. Narrative Section */}
        <section
          className="bg-grid grid-page gap-y-12 py-[14svh] md:gap-y-24 bg-[#fbfbf8] text-[#0b0b0c]"
          data-mascot="badge"
          data-mascot-outfit={project.mascotOutfit || "coder"}
        >
          <p className="case-reveal font-['Funnel_Display',sans-serif] col-span-4 text-[clamp(1.75rem,3.3vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.03em] md:col-span-8">
            {project.lead}
          </p>
          <div className="case-copy font-['Funnel_Display',sans-serif] col-span-4 text-[clamp(1.35rem,2vw,2.1rem)] leading-[1.2] font-medium tracking-[-0.02em] md:col-span-8 md:col-start-5 [&_a]:underline [&_a]:decoration-current/40 [&_a]:decoration-1 [&_a]:underline-offset-[0.18em] [&_a]:transition-colors [&_a:hover]:decoration-current [&_article]:flex [&_article]:flex-col [&_article]:gap-6">
            <article>
              {project.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              <p className="text-base font-normal text-[#0b0b0c]/70 pt-2">
                Interested in a similar build? Explore our{" "}
                <Link href="/services/custom-nextjs-development">
                  custom Next.js development
                </Link>{" "}
                and{" "}
                <Link href="/services">
                  website design services
                </Link>
                .
              </p>
            </article>
          </div>
        </section>

        {/* 3. Showcase Gallery: Desktop + Mobile Devices */}
        <section
          className="bg-stone bg-grid relative py-[14svh]"
          data-mascot="badge"
          data-mascot-outfit={project.mascotOutfit || "coder"}
        >
          <div className="grid-page gap-y-[var(--gutter)]">
            {/* Full-width 12-col Desktop Window Mockup */}
            <div className="relative col-span-4 md:col-span-12">
              <span className="dither absolute inset-0 translate-1.5 rounded-[12px]" />
              <div className="border-[#0b0b0c]/15 bg-[#fbfbf8] relative overflow-hidden rounded-[12px] border shadow-2xl">
                <div className="border-[#0b0b0c]/10 relative flex h-8 items-center gap-1.5 border-b px-3 md:h-9">
                  <span className="bg-[#0b0b0c]/20 size-2 rounded-full md:size-2.5" />
                  <span className="bg-[#0b0b0c]/20 size-2 rounded-full md:size-2.5" />
                  <span className="bg-[#0b0b0c]/20 size-2 rounded-full md:size-2.5" />
                  <span className="bg-[#0b0b0c]/5 text-[#0b0b0c]/60 absolute left-1/2 grid -translate-x-1/2 overflow-hidden rounded-full px-3 py-0.5 text-[11px] font-medium md:text-xs">
                    {project.domain}
                  </span>
                </div>
                <div className="relative block aspect-[16/10] overflow-hidden">
                  {desktopScreens[0] && (
                    <Image
                      src={desktopScreens[0]}
                      alt={`${project.title} custom website desktop view`}
                      fill
                      sizes="100vw"
                      className="size-full object-cover object-top"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Feature Highlight Narrative */}
            {project.featureTitle && (
              <div className="col-span-4 grid grid-cols-subgrid gap-y-5 py-[6svh] md:py-[10svh] md:col-span-12">
                <h2 className="font-['Funnel_Display',sans-serif] col-span-4 text-[clamp(1.75rem,3.3vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.03em] md:col-span-6 text-[#0b0b0c]">
                  {project.featureTitle}
                </h2>
                <p className="case-reveal font-['Funnel_Display',sans-serif] col-span-4 text-[clamp(1.25rem,2vw,2.1rem)] leading-[1.2] font-medium tracking-[-0.02em] md:col-span-6 md:col-start-7 text-[#0b0b0c]/80">
                  {project.featureDesc}
                </p>
              </div>
            )}

            {/* Side-by-side Desktop Screens (6 cols each) */}
            {desktopScreens.length > 1 && (
              <>
                <div className="relative col-span-4 md:col-span-6">
                  <span className="dither absolute inset-0 translate-1.5 rounded-[12px]" />
                  <div className="border-[#0b0b0c]/15 bg-[#fbfbf8] relative overflow-hidden rounded-[12px] border shadow-2xl">
                    <div className="border-[#0b0b0c]/10 relative flex h-8 items-center gap-1.5 border-b px-3 md:h-9">
                      <span className="bg-[#0b0b0c]/20 size-2 rounded-full md:size-2.5" />
                      <span className="bg-[#0b0b0c]/20 size-2 rounded-full md:size-2.5" />
                      <span className="bg-[#0b0b0c]/20 size-2 rounded-full md:size-2.5" />
                      <span className="bg-[#0b0b0c]/5 text-[#0b0b0c]/60 absolute left-1/2 grid -translate-x-1/2 overflow-hidden rounded-full px-3 py-0.5 text-[11px] font-medium md:text-xs">
                        {project.domain}
                      </span>
                    </div>
                    <div className="relative block aspect-[16/10] overflow-hidden">
                      <Image
                        src={desktopScreens[1]}
                        alt={`${project.title} screenshot 2`}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="size-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                <div className="relative col-span-4 md:col-span-6">
                  <span className="dither absolute inset-0 translate-1.5 rounded-[12px]" />
                  <div className="border-[#0b0b0c]/15 bg-[#fbfbf8] relative overflow-hidden rounded-[12px] border shadow-2xl">
                    <div className="border-[#0b0b0c]/10 relative flex h-8 items-center gap-1.5 border-b px-3 md:h-9">
                      <span className="bg-[#0b0b0c]/20 size-2 rounded-full md:size-2.5" />
                      <span className="bg-[#0b0b0c]/20 size-2 rounded-full md:size-2.5" />
                      <span className="bg-[#0b0b0c]/20 size-2 rounded-full md:size-2.5" />
                      <span className="bg-[#0b0b0c]/5 text-[#0b0b0c]/60 absolute left-1/2 grid -translate-x-1/2 overflow-hidden rounded-full px-3 py-0.5 text-[11px] font-medium md:text-xs">
                        {project.domain}
                      </span>
                    </div>
                    <div className="relative block aspect-[16/10] overflow-hidden">
                      <Image
                        src={desktopScreens[2] || desktopScreens[0]}
                        alt={`${project.title} screenshot 3`}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="size-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 3-Column Mobile Phone Mockups with iOS status bar & hardware buttons */}
          {project.mobileScreens && project.mobileScreens.length >= 3 && (
            <div className="grid-page mt-[10svh] items-start">
              <div className="col-span-4 grid grid-cols-3 gap-[var(--gutter)] md:col-span-12 md:grid-cols-12">
                {project.mobileScreens.slice(0, 3).map((screen, sIdx) => {
                  const colStartClasses = [
                    "md:col-start-3",
                    "md:col-start-6",
                    "md:col-start-9",
                  ][sIdx];

                  return (
                    <div
                      key={sIdx}
                      className={`[container-type:inline-size] col-span-1 md:col-span-2 ${colStartClasses}`}
                    >
                      <div className="relative">
                        <span className="dither absolute inset-0 translate-1.5 rounded-[16.6cqw]" />
                        <div className="bg-[#0b0b0c] relative rounded-[16.6cqw] p-[3.6cqw] shadow-2xl">
                          {/* Physical hardware side buttons */}
                          <span className="absolute top-[17%] right-full h-[5%] w-[0.7cqw] rounded-l-[0.6cqw] bg-[#0b0b0c]" />
                          <span className="absolute top-[25%] right-full h-[8%] w-[0.7cqw] rounded-l-[0.6cqw] bg-[#0b0b0c]" />
                          <span className="absolute top-[35%] right-full h-[8%] w-[0.7cqw] rounded-l-[0.6cqw] bg-[#0b0b0c]" />
                          <span className="absolute top-[28%] left-full h-[12%] w-[0.7cqw] rounded-r-[0.6cqw] bg-[#0b0b0c]" />

                          {/* Screen Bezel */}
                          <div className="bg-[#fbfbf8] relative isolate aspect-[390/844] overflow-hidden rounded-[13cqw]">
                            {/* Status Bar */}
                            <div className="grid h-[14cqw] grid-cols-[1fr_29.7cqw_1fr] items-center text-[4cqw] font-semibold text-[#0b0b0c] tracking-[-0.02em] px-[2cqw]">
                              <span className="justify-self-center text-[3.6cqw]">
                                9:41
                              </span>
                              <span className="bg-[#0b0b0c] h-[8.8cqw] rounded-full" />
                              <span className="flex items-center gap-[1.3cqw] justify-self-center">
                                {/* Cellular */}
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
                                {/* Wifi */}
                                <svg
                                  className="h-[2.8cqw]"
                                  viewBox="0 0 16 12"
                                  fill="currentColor"
                                  aria-hidden="true"
                                >
                                  <path d="M8 2.4c2.3 0 4.4.9 6 2.3l1.3-1.3A10.4 10.4 0 0 0 8 .5 10.4 10.4 0 0 0 .7 3.4L2 4.7a8.5 8.5 0 0 1 6-2.3Z" />
                                  <path d="M8 6c1.3 0 2.5.5 3.4 1.3l1.3-1.3A6.6 6.6 0 0 0 8 4.1 6.6 6.6 0 0 0 3.3 6l1.3 1.3C5.5 6.5 6.7 6 8 6Z" />
                                  <path d="m8 11.5 2-2a2.9 2.9 0 0 0-4 0Z" />
                                </svg>
                                {/* Battery */}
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
                                  <path
                                    d="M25 4.5v4a2.2 2.2 0 0 0 0-4Z"
                                    opacity=".4"
                                  />
                                </svg>
                              </span>
                            </div>

                            {/* Mobile Screen Screenshot */}
                            <div className="absolute inset-x-0 top-[14cqw] bottom-0">
                              <Image
                                src={screen}
                                alt={`${project.title} mobile screenshot ${sIdx + 1}`}
                                fill
                                sizes="(min-width: 768px) 16vw, 30vw"
                                className="size-full object-cover object-top"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* 4. Video Reel Section */}
        {project.videoReel && (
          <section
            className="case-clip bg-grid grid-page content-start py-[12svh] md:min-h-svh md:content-center md:py-0 bg-[#fbfbf8]"
            data-mascot="left"
            data-mascot-outfit={project.mascotOutfit || "coder"}
          >
            <div className="relative col-span-4 md:col-span-8 md:col-start-5">
              <span className="dither absolute inset-0 translate-1.5 rounded-[12px]" />
              <div className="border-[#0b0b0c]/15 bg-[#fbfbf8] relative overflow-hidden rounded-[12px] border shadow-2xl">
                <div className="border-[#0b0b0c]/10 relative flex h-8 items-center gap-1.5 border-b px-3 md:h-9">
                  <span className="bg-[#0b0b0c]/20 size-2 rounded-full md:size-2.5" />
                  <span className="bg-[#0b0b0c]/20 size-2 rounded-full md:size-2.5" />
                  <span className="bg-[#0b0b0c]/20 size-2 rounded-full md:size-2.5" />
                  <span className="bg-[#0b0b0c]/5 text-[#0b0b0c]/60 absolute left-1/2 grid -translate-x-1/2 overflow-hidden rounded-full px-3 py-0.5 text-[11px] font-medium md:text-xs">
                    {project.domain}
                  </span>
                </div>
                <div className="relative">
                  <video
                    className="block aspect-[16/10] w-full object-cover"
                    src={project.videoReel.mp4}
                    poster={project.videoReel.poster}
                    muted
                    loop
                    playsInline
                    autoPlay
                    preload="metadata"
                    aria-label={`${project.title} video reel preview`}
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 5. Next Project Teaser Banner */}
        {nextProject && (
          <section
            className="case-next bg-grid grid-page before:bg-grid relative min-h-lvh content-start pt-[14svh] pb-[18svh] before:absolute before:inset-x-0 before:bottom-[calc(100%-1px)] before:h-16 md:h-svh md:grid-rows-[auto_1fr] md:pb-[var(--margin)]"
            style={
              {
                backgroundColor: nextProject.tint,
                color: nextProject.text,
                "--next": nextProject.tint,
                "--next-text": nextProject.text,
              } as React.CSSProperties
            }
            data-mascot="project"
            data-mascot-outfit={nextProject.mascotOutfit || "coder"}
          >
            <p className="text-current/55 col-span-4 text-sm md:col-span-12">
              Next project
            </p>
            <div className="col-span-4 mt-3 flex flex-col md:col-span-8">
              <span className="font-['Funnel_Display',sans-serif] block text-[clamp(3.25rem,7.5vw,8rem)] leading-[0.9] font-semibold tracking-[-0.045em] capitalize">
                {nextProject.title}
              </span>
              <div className="mt-8 md:[container-type:size] md:mt-12 md:flex-1">
                <Link
                  href={`/projects/${nextProject.id}`}
                  className="group block md:w-[min(100cqw,150cqh)]"
                >
                  <div
                    className="relative block aspect-[3/2] overflow-hidden rounded-[12px]"
                    data-cover={nextProject.id}
                    data-dither
                    data-tint={nextProject.tint}
                    style={{ backgroundColor: nextProject.tint }}
                  >
                    {nextProject.cover && (
                      <Image
                        src={nextProject.cover}
                        alt={nextProject.title}
                        fill
                        sizes="(min-width: 768px) 66vw, 100vw"
                        className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    )}
                  </div>
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Floating Sound Toggle and Interactive Sikh Mascot */}
      <SoundToggle />
      <MascotEngine />
    </main>
  );
}

export default function ProjectDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fbfbf8]" />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
