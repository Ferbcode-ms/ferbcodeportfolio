import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { SERVICES_DATA } from "@/lib/servicesData";
import { getPublishedProjects } from "@/lib/projectsData";
import { getSiteContent } from "@/lib/siteContent";
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  SITE_BRAND,
} from "@/lib/seo";
import Footer from "@/components/footer/Footer";

export const metadata: Metadata = {
  title: "Custom Website Design & Next.js Development Services",
  description:
    "Explore Ferbcode's custom website design and Next.js development services for US med spas, fitness coaches, home improvement contractors, and growing service businesses.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    type: "website",
    url: "/services",
    title: `Services — Custom Website Design & Next.js Development | ${SITE_BRAND}`,
    description:
      "Bespoke website design and Next.js engineering tailored for US med spas, fitness coaches, and service businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Services — Custom Website Design & Next.js Development | ${SITE_BRAND}`,
    description:
      "Bespoke website design and Next.js engineering tailored for US med spas, fitness coaches, and service businesses.",
  },
};

async function ServicesDynamicData() {
  await connection();
  const [projects, siteContent] = await Promise.all([
    getPublishedProjects(),
    getSiteContent(),
  ]);

  const orgSchema = buildOrganizationSchema(
    siteContent.settings,
    siteContent.hero.name
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />

      {projects.length > 0 && (
        <section className="bg-stone bg-grid py-[10svh] text-[#0b0b0c]">
          <div className="grid-page gap-y-8">
            <div className="col-span-4 md:col-span-12 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#0b0b0c]/55 font-semibold">
                  Recent Work
                </p>
                <h2 className="font-display text-[clamp(1.75rem,3.3vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em] mt-2">
                  Selected client case studies
                </h2>
              </div>
              <Link href="/#work" className="button">
                View all work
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

            <div className="col-span-4 md:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.slice(0, 4).map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="group relative block rounded-[14px] border border-[#0b0b0c]/15 bg-[#ffffff] p-6 hover:border-[#2261e9] transition-colors"
                >
                  <span className="text-xs text-[#0b0b0c]/50 font-mono">
                    {project.year} · {project.stack}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] mt-2 group-hover:text-[#2261e9] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#0b0b0c]/70 mt-2 leading-relaxed">
                    {project.lead}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer
        settings={siteContent.settings}
        ownerName={siteContent.hero.name}
        availability={siteContent.hero.availability}
      />
    </>
  );
}

export default function ServicesIndexPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <main className="min-h-screen w-full bg-[#fbfbf8] text-[#0b0b0c]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Top Hero Band */}
      <section className="bg-[#2261e9] text-[#fbfbf8] bg-grid grid-page pt-8 pb-[12svh] md:pt-12">
        <div className="col-span-4 md:col-span-12 flex flex-wrap items-center justify-between gap-4 mb-12">
          <nav aria-label="Breadcrumb" className="text-xs text-[#fbfbf8]/75 flex items-center gap-2">
            <Link href="/" className="hover:text-[#fbfbf8] underline underline-offset-4">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-[#fbfbf8] font-medium">
              Services
            </span>
          </nav>

          <Link href="/#contact" className="button">
            Start a project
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

        <div className="col-span-4 md:col-span-10">
          <p className="text-xs uppercase tracking-widest text-[#fbfbf8]/75 font-semibold mb-4">
            Website Design &amp; Engineering · United States
          </p>
          <h1 className="font-display text-[clamp(2.5rem,6vw,6.25rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
            Custom websites engineered for craft, speed, and organic leads.
          </h1>
          <p className="mt-6 max-w-2xl text-base md:text-lg text-[#fbfbf8]/85 leading-relaxed">
            {SITE_BRAND} partners with US med spas, fitness coaches, home improvement contractors, and growing service businesses to replace sluggish templates with fast, bespoke Next.js websites.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-grid grid-page py-[12svh] gap-y-8">
        <div className="col-span-4 md:col-span-12">
          <h2 className="font-display text-[clamp(1.75rem,3.3vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
            Specialized website design services
          </h2>
        </div>

        <div className="col-span-4 md:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES_DATA.map((service) => (
            <article key={service.slug} className="relative">
              <span className="dither absolute inset-0 translate-1.5 rounded-[14px]" />
              <div className="relative h-full rounded-[14px] border border-[#0b0b0c]/15 bg-[#ffffff] p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#2261e9] font-semibold">
                    {service.eyebrow}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] mt-2">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#0b0b0c]/75 mt-3 leading-relaxed">
                    {service.intro}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b0b0c] hover:text-[#2261e9] transition-colors"
                  >
                    Explore {service.title}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Suspense fallback={<div className="min-h-[40svh] bg-[#0b0b0c]" />}>
        <ServicesDynamicData />
      </Suspense>
    </main>
  );
}

