import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { SERVICES_DATA, getServiceBySlug } from "@/lib/servicesData";
import { getPublishedProjects } from "@/lib/projectsData";
import { getSiteContent } from "@/lib/siteContent";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
  SITE_BRAND,
} from "@/lib/seo";
import Footer from "@/components/footer/Footer";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      type: "website",
      url: `/services/${service.slug}`,
      title: `${service.metaTitle} | ${SITE_BRAND}`,
      description: service.metaDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.metaTitle} | ${SITE_BRAND}`,
      description: service.metaDescription,
    },
  };
}

async function ServiceRelatedData() {
  await connection();
  const [projects, siteContent] = await Promise.all([
    getPublishedProjects(),
    getSiteContent(),
  ]);

  return (
    <>
      {projects.length > 0 && (
        <section className="bg-grid grid-page py-[10svh] gap-y-6 bg-[#fbfbf8] text-[#0b0b0c]">
          <div className="col-span-4 md:col-span-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#0b0b0c]/55 font-semibold">
                Proof of Craft
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.05] font-semibold tracking-[-0.03em] mt-2">
                Featured production work
              </h2>
            </div>
            <Link href="/#work" className="button">
              All projects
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
            {projects.slice(0, 2).map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group block rounded-[14px] border border-[#0b0b0c]/15 bg-[#ffffff] p-6 hover:border-[#2261e9] transition-colors"
              >
                <span className="text-xs font-mono text-[#0b0b0c]/50">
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

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = SERVICES_DATA.filter((s) => s.slug !== service.slug);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);

  const serviceSchema = buildServiceSchema({
    title: service.title,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    serviceType: service.serviceType,
  });

  const faqSchema = buildFaqSchema(service.faqs);

  return (
    <main className="min-h-screen w-full bg-[#fbfbf8] text-[#0b0b0c]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Band */}
      <section className="bg-[#2261e9] text-[#fbfbf8] bg-grid grid-page pt-8 pb-[12svh] md:pt-12">
        <div className="col-span-4 md:col-span-12 flex flex-wrap items-center justify-between gap-4 mb-12">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-[#fbfbf8]/75 flex items-center gap-2"
          >
            <Link href="/" className="hover:text-[#fbfbf8] underline underline-offset-4">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/services"
              className="hover:text-[#fbfbf8] underline underline-offset-4"
            >
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-[#fbfbf8] font-medium">
              {service.title}
            </span>
          </nav>

          <Link href="/#contact" className="button">
            {service.ctaLabel}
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
            {service.eyebrow} · {service.audience}
          </p>
          <h1 className="font-display text-[clamp(2.35rem,5.5vw,5.75rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
            {service.h1}
          </h1>
          <p className="mt-6 max-w-2xl text-base md:text-lg text-[#fbfbf8]/85 leading-relaxed">
            {service.intro}
          </p>
        </div>
      </section>

      {/* Strategic Highlights */}
      <section className="bg-grid grid-page py-[12svh] gap-y-8">
        <div className="col-span-4 md:col-span-12">
          <h2 className="font-display text-[clamp(1.75rem,3.3vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
            {service.highlightsTitle}
          </h2>
        </div>

        <div className="col-span-4 md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-[14px] border border-[#0b0b0c]/15 bg-[#ffffff] p-6 sm:p-7"
            >
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="text-sm text-[#0b0b0c]/75 mt-3 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Deliverables & FAQs */}
      <section className="bg-stone bg-grid grid-page py-[12svh] gap-y-12">
        <div className="col-span-4 md:col-span-5">
          <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
            {service.deliverablesTitle}
          </h2>
          <ul className="mt-6 space-y-3 text-sm sm:text-base text-[#0b0b0c]/80 list-disc pl-5">
            {service.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href="/#contact" className="button">
              {service.ctaLabel}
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
        </div>

        <div className="col-span-4 md:col-span-6 md:col-start-7">
          <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
            Frequently asked questions
          </h2>
          <div className="mt-6 space-y-4">
            {service.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-[12px] border border-[#0b0b0c]/15 bg-[#ffffff] p-5"
              >
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">
                  {faq.question}
                </h3>
                <p className="text-sm text-[#0b0b0c]/75 mt-2 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services Internal Linking */}
      <section className="bg-grid grid-page py-[10svh] gap-y-6 border-t border-[#0b0b0c]/10">
        <div className="col-span-4 md:col-span-12">
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">
            More website design &amp; development services
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="px-4 py-2 rounded-full border border-[#0b0b0c]/15 bg-[#ffffff] text-sm font-medium hover:border-[#2261e9] hover:text-[#2261e9] transition-colors"
              >
                {rel.title} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="min-h-[40svh] bg-[#0b0b0c]" />}>
        <ServiceRelatedData />
      </Suspense>
    </main>
  );
}

