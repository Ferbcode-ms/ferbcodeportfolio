export interface ServicePageData {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  serviceType: string;
  audience: string;
  highlightsTitle: string;
  highlights: Array<{
    title: string;
    description: string;
  }>;
  deliverablesTitle: string;
  deliverables: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  ctaLabel: string;
}

export const SERVICES_DATA: ServicePageData[] = [
  {
    slug: "med-spa-website-design",
    title: "Med Spa Website Design",
    metaTitle: "Med Spa & Aesthetic Clinic Website Design",
    metaDescription:
      "Custom med spa and aesthetic clinic website design built in Next.js. Fast treatment pages, high-trust consultation funnels, and local US SEO structure.",
    eyebrow: "Medical Aesthetics & Wellness",
    h1: "Med spa website design built to convert consultations.",
    intro:
      "Aesthetic clinic visitors judge clinical quality by your digital presence before they ever book. We design and engineer custom med spa websites that pair calm editorial polish with fast treatment navigation and friction-free booking.",
    serviceType: "Med Spa Website Design and Development",
    audience: "US med spas, laser clinics, and cosmetic dermatology practices",
    highlightsTitle: "Why aesthetic clinics outgrow template sites",
    highlights: [
      {
        title: "Treatment-first information architecture",
        description:
          "Dedicated, scannable pages for injectables, laser resurfacing, body contouring, and facials structured around real patient questions and booking intent.",
      },
      {
        title: "Mobile speed for paid & local search",
        description:
          "Most aesthetic inquiries happen on phones. Self-hosted fonts, optimized before-and-after imagery, and zero bloat keep mobile Core Web Vitals crisp.",
      },
      {
        title: "Frictionless consultation paths",
        description:
          "Clear booking CTAs and seamless integrations with existing practice scheduling tools without cluttered popups or jarring third-party widgets.",
      },
    ],
    deliverablesTitle: "What every med spa build includes",
    deliverables: [
      "Custom visual design tailored to your clinic's positioning",
      "Individual SEO-structured treatment & service pages",
      "Optimized gallery and high-DPI device rendering",
      "Direct booking or HIPAA-conscious inquiry handoff",
      "Technical SEO, schema markup, and clean URL structure",
      "CMS editing for updating treatments, pricing, and seasonal offers",
    ],
    faqs: [
      {
        question: "Can you integrate our existing med spa booking software?",
        answer:
          "Yes. We connect cleanly with platforms like Boulevard, Zenoti, Aesthetic Record, Vagaro, or Jane App through direct booking links or clean embedded flows without slowing down your main pages.",
      },
      {
        question: "How do you handle before-and-after photo galleries cleanly?",
        answer:
          "We serve responsive AVIF/WebP images via Cloudinary or Next.js Image optimization with explicit dimensions so galleries load fast on mobile without layout shift.",
      },
      {
        question: "Why build a med spa site on Next.js instead of a generic theme?",
        answer:
          "Custom Next.js builds load faster, avoid bloated plugin scripts, give full control over treatment-page schema and metadata, and create a noticeably higher-end brand impression.",
      },
    ],
    ctaLabel: "Discuss your med spa website",
  },
  {
    slug: "fitness-website-design",
    title: "Fitness Website Design",
    metaTitle: "Fitness & Personal Trainer Website Design",
    metaDescription:
      "Custom fitness website design for personal trainers, online coaches, and boutique studios in the US. Built for mobile speed, authority, and client signups.",
    eyebrow: "Coaching, Gyms & Performance",
    h1: "Fitness website design for coaches and studios that command authority.",
    intro:
      "Whether you run 1-on-1 personal training, hybrid coaching, or a boutique studio, your website should turn social traffic and local searches into qualified applications—not bounce visitors on slow page builders.",
    serviceType: "Fitness and Personal Trainer Website Design",
    audience: "US personal trainers, online fitness coaches, and boutique gyms",
    highlightsTitle: "Engineered for high-intent coaching leads",
    highlights: [
      {
        title: "Clear program & tier positioning",
        description:
          "Present 1-on-1 coaching, group training, or online nutrition programs with clarity so prospects self-qualify before booking an intro call.",
      },
      {
        title: "Instant mobile load from Instagram & YouTube",
        description:
          "Prospects tapping from a bio link leave in seconds if a page stalls. Next.js server rendering delivers near-instant first paint on cellular connections.",
      },
      {
        title: "Authentic motion without distraction",
        description:
          "Purposeful scroll choreography and clean typography highlight client transformations and coaching methodology without heavy video lag.",
      },
    ],
    deliverablesTitle: "Built for fitness founders",
    deliverables: [
      "Conversion-focused homepage & coaching offer breakdown",
      "Application, discovery call, or studio trial funnel integration",
      "Mobile-first responsive layout tuned for social link traffic",
      "CMS control for updating testimonials, programs, and pricing",
      "Structured metadata and schema for coaching & local visibility",
      "Clean analytics-ready event hooks for lead tracking",
    ],
    faqs: [
      {
        question: "Can I update coaching packages and client stories myself?",
        answer:
          "Yes. We pair the site with a streamlined CMS so you can update copy, packages, and featured client work without touching code.",
      },
      {
        question: "Do you support Calendly, TrueCoach, or Stripe checkout links?",
        answer:
          "Yes. We wire your CTAs directly into your preferred booking calendar, coaching platform, or payment flow.",
      },
      {
        question: "Will a custom site help me rank locally as a personal trainer?",
        answer:
          "A fast, semantically structured site with dedicated service copy, clean metadata, and accurate local service signals gives you a stronger technical foundation for US local and organic search.",
      },
    ],
    ctaLabel: "Start your fitness website",
  },
  {
    slug: "service-business-website-design",
    title: "Service Business Website Design",
    metaTitle: "Website Design for Service & Home Improvement Businesses",
    metaDescription:
      "Professional website design services for US home improvement contractors and high-ticket service businesses. Built to generate quote requests and local trust.",
    eyebrow: "Home Improvement & Local Services",
    h1: "Website design for service businesses that win higher-value jobs.",
    intro:
      "Homeowners and commercial buyers compare contractors online in seconds. We build custom websites for remodeling, landscaping, roofing, and specialized US service businesses that project craftsmanship and convert visitors into estimate requests.",
    serviceType: "Service Business Website Design",
    audience: "US home improvement companies, contractors, and B2C/B2B service firms",
    highlightsTitle: "Turn project craftsmanship into inbound estimates",
    highlights: [
      {
        title: "Showcase real project work clearly",
        description:
          "Fast case study pages and crisp before/after photography let prospective clients inspect the quality of your finished work.",
      },
      {
        title: "Service-by-service search clarity",
        description:
          "Structured sections for each core service and geographic service area help homeowners confirm you handle their project right away.",
      },
      {
        title: "Direct estimate & phone conversion",
        description:
          "Clear quote CTAs, click-to-call actions, and low-friction inquiry forms built for mobile users on the go.",
      },
    ],
    deliverablesTitle: "What you get with a service business build",
    deliverables: [
      "Bespoke layout designed around your real project photography",
      "Dedicated project case studies to prove workmanship",
      "Clear service breakdown and trust-building process overview",
      "Fast mobile performance and low-CLS image rendering",
      "Technical SEO foundation with schema and XML sitemaps",
      "Easy CMS publishing for adding newly completed jobs",
    ],
    faqs: [
      {
        question: "How does a custom website help a home improvement business?",
        answer:
          "Most competitors use identical, slow templates. A tailored, fast website showcasing your actual work builds immediate credibility and supports higher average project sizes.",
      },
      {
        question: "Can we add new completed projects over time?",
        answer:
          "Yes. You can publish new project case studies from the admin CMS anytime, and they automatically update your portfolio grid and XML sitemap.",
      },
      {
        question: "Do you build lead forms that connect to our CRM?",
        answer:
          "Yes. Inquiries can route to email, webhooks, or CRMs like Jobber, Housecall Pro, or HubSpot depending on your workflow.",
      },
    ],
    ctaLabel: "Request a service website quote",
  },
  {
    slug: "custom-nextjs-development",
    title: "Custom Next.js Development",
    metaTitle: "Custom Next.js Development Services & Web Engineering",
    metaDescription:
      "Senior Next.js development services for US businesses and creative brands. App Router architecture, Core Web Vitals optimization, GSAP motion, and headless CMS.",
    eyebrow: "Full-Stack Web Engineering",
    h1: "Custom Next.js development services built for speed and craft.",
    intro:
      "When templates hit their ceiling, custom Next.js engineering unlocks sub-second page transitions, bespoke interactive motion, and clean full-stack architecture backed by Supabase, Cloudinary, and modern TypeScript.",
    serviceType: "Custom Next.js Web Development",
    audience: "US founders, agencies, and growing companies needing bespoke web apps",
    highlightsTitle: "Production engineering without the bloat",
    highlights: [
      {
        title: "Next.js App Router & Server Components",
        description:
          "Server-first rendering keeps client JavaScript minimal while delivering instant HTML, clean metadata, and predictable caching.",
      },
      {
        title: "Core Web Vitals & Technical SEO baked in",
        description:
          "Self-hosted fonts, optimized AVIF/WebP delivery, semantic HTML, and structured JSON-LD shipped as part of the core build—not bolted on later.",
      },
      {
        title: "Interactive motion & tailored CMS",
        description:
          "Smooth GSAP and WebGL polish paired with practical Supabase + Cloudinary admin workflows so your team stays in control of content.",
      },
    ],
    deliverablesTitle: "Engineering capabilities",
    deliverables: [
      "Next.js App Router & TypeScript architecture",
      "Custom GSAP scroll choreography and interactive UI",
      "Supabase PostgreSQL + Auth + RLS content systems",
      "Cloudinary media pipelines with responsive image delivery",
      "Technical SEO: sitemaps, canonicals, schema, and metadata API",
      "Production deployment and Core Web Vitals verification",
    ],
    faqs: [
      {
        question: "Why choose Next.js for a marketing or portfolio website?",
        answer:
          "Next.js combines server-rendered SEO crawlability, automatic image and font optimization, and React interactivity—giving you both top search performance and app-grade polish.",
      },
      {
        question: "Can you upgrade or optimize an existing Next.js codebase?",
        answer:
          "Yes. We audit existing App Router or Pages Router codebases to resolve Core Web Vitals bottlenecks, metadata gaps, and CMS issues without unnecessary rewrites.",
      },
      {
        question: "Do we own the full source code and infrastructure?",
        answer:
          "Yes. Everything is built in clean, documented TypeScript and deployed to your own Vercel, Supabase, and Cloudinary accounts.",
      },
    ],
    ctaLabel: "Start a Next.js build",
  },
];

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}

