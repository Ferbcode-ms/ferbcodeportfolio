import type { ProjectData } from "./projectsData";
import type { SettingsContent } from "./siteContent";

export const SITE_BRAND = "Ferbcode";

export function getSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
    "https://sebg.ch";

  return configured.replace(/\/+$/, "");
}

export function buildOrganizationSchema(
  settings: SettingsContent,
  founderName?: string
) {
  const siteUrl = getSiteUrl();
  const sameAs = [settings.github, settings.instagram].filter(
    (u) => u && /^https?:\/\//i.test(u) && u !== "https://www.instagram.com/"
  );

  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteUrl}/#organization`,
    name: SITE_BRAND,
    url: siteUrl,
    description:
      "Custom website design and Next.js development agency building high-converting websites for US med spas, fitness coaches, home improvement, and service businesses.",
    ...(founderName ? { founder: { "@type": "Person", name: founderName } } : {}),
    ...(settings.email ? { email: settings.email } : {}),
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    knowsAbout: [
      "Custom Website Design",
      "Next.js Development",
      "Med Spa Website Design",
      "Fitness Website Design",
      "Service Business Website Design",
      "Technical SEO",
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: SITE_BRAND,
    url: siteUrl,
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildServiceSchema(service: {
  title: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}${service.path}#service`,
    name: service.title,
    serviceType: service.serviceType,
    description: service.description,
    url: `${siteUrl}${service.path}`,
    provider: {
      "@id": `${siteUrl}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildCreativeWorkSchema(project: ProjectData) {
  const siteUrl = getSiteUrl();
  const projectUrl = `${siteUrl}/projects/${project.id}`;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${projectUrl}#work`,
    name: project.title,
    description: project.lead || `${project.title} — ${project.role}`,
    url: projectUrl,
    ...(project.cover
      ? {
          image: project.cover.startsWith("http")
            ? project.cover
            : `${siteUrl}${project.cover}`,
        }
      : {}),
    datePublished: project.year,
    creator: {
      "@id": `${siteUrl}/#organization`,
    },
    ...(project.url ? { mainEntityOfPage: project.url } : {}),
  };
}

