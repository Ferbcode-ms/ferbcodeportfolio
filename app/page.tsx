import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import ProjectShowcase from "@/components/project/ProjectShowcase";
import AllWork from "@/components/work/AllWork";
import Footer from "@/components/footer/Footer";
import SoundToggle from "@/components/hero/SoundToggle";
import MascotEngine from "@/components/mascot/MascotEngine";
import { getPublishedProjects } from "@/lib/projectsData";
import { getSiteContent } from "@/lib/siteContent";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  SITE_BRAND,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: `${SITE_BRAND} — Custom Website Design & Next.js Development Agency`,
  description:
    "Ferbcode builds custom, high-converting Next.js websites for US med spas, fitness coaches, home improvement companies, and service businesses.",
  alternates: {
    canonical: "/",
  },
};

async function HomeContent() {
  await connection();
  const [projects, siteContent] = await Promise.all([
    getPublishedProjects(),
    getSiteContent(),
  ]);

  const orgSchema = buildOrganizationSchema(
    siteContent.settings,
    siteContent.hero.name
  );
  const webSiteSchema = buildWebSiteSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <Hero content={siteContent.hero} />
      <About content={siteContent.about} />
      <ProjectShowcase project={projects[0] ?? null} />
      <AllWork projects={projects} />
      <Footer
        settings={siteContent.settings}
        ownerName={siteContent.hero.name}
        availability={siteContent.hero.availability}
      />
      <SoundToggle />
      <MascotEngine />
    </>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#fbfbf8]">
      <Suspense fallback={<div className="min-h-screen bg-[#2261e9]" />}>
        <HomeContent />
      </Suspense>
    </main>
  );
}
