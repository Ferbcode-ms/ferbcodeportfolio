import { createClient } from "@supabase/supabase-js";

export interface HeroContent {
  name: string;
  title: string;
  headline: string;
  cta_text: string;
  cta_url: string;
  availability: string;
}

export interface AboutContent {
  biography: string;
  highlightWords: string;
}

export interface SettingsContent {
  email: string;
  github: string;
  instagram: string;
}

export interface SiteContentData {
  hero: HeroContent;
  about: AboutContent;
  settings: SettingsContent;
}

export const DEFAULT_SITE_CONTENT: SiteContentData = {
  hero: {
    name: "Ferb Fletcher",
    title: "Builder & Developer",
    headline: "I build things that move.",
    cta_text: "Get in touch",
    cta_url: "#contact",
    availability: "Taking on new work",
  },
  about: {
    biography:
      "I'm a builder and developer with a focus on creative engineering, based in Danville, currently building the impossible. For years I've crafted inventive, high-performance creations, and I care most about thoughtful motion and precision mechanics.",
    highlightWords: "thoughtful, motion, precision, mechanics",
  },
  settings: {
    email: "hello@sebg.ch",
    github: "https://github.com/seb-graf",
    instagram: "https://www.instagram.com/",
  },
};

export async function getSiteContent(): Promise<SiteContentData> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return DEFAULT_SITE_CONTENT;
  }

  const supabase = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data, error } = await supabase
    .from("site_content")
    .select("section, content");

  if (error || !data) {
    return DEFAULT_SITE_CONTENT;
  }

  const map = new Map<string, Record<string, unknown>>();
  for (const row of data) {
    if (row.section && row.content && typeof row.content === "object") {
      map.set(row.section, row.content as Record<string, unknown>);
    }
  }

  const str = (v: unknown, fallback: string) =>
    typeof v === "string" && v ? v : fallback;

  const heroRow = map.get("hero") || {};
  const aboutRow = map.get("about") || {};
  const settingsRow = map.get("settings") || {};

  const highlightWords =
    typeof aboutRow.highlightWords === "string"
      ? aboutRow.highlightWords
      : Array.isArray(aboutRow.highlight_words)
        ? aboutRow.highlight_words.join(", ")
        : DEFAULT_SITE_CONTENT.about.highlightWords;

  return {
    hero: {
      name: str(heroRow.name, DEFAULT_SITE_CONTENT.hero.name),
      title: str(heroRow.title, DEFAULT_SITE_CONTENT.hero.title),
      headline: str(heroRow.headline, DEFAULT_SITE_CONTENT.hero.headline),
      cta_text: str(heroRow.cta_text, DEFAULT_SITE_CONTENT.hero.cta_text),
      cta_url: str(heroRow.cta_url, DEFAULT_SITE_CONTENT.hero.cta_url),
      availability: str(
        heroRow.availability,
        DEFAULT_SITE_CONTENT.hero.availability
      ),
    },
    about: {
      biography: str(aboutRow.biography, DEFAULT_SITE_CONTENT.about.biography),
      highlightWords,
    },
    settings: {
      email: str(settingsRow.email, DEFAULT_SITE_CONTENT.settings.email),
      github: str(settingsRow.github, DEFAULT_SITE_CONTENT.settings.github),
      instagram: str(
        settingsRow.instagram,
        DEFAULT_SITE_CONTENT.settings.instagram
      ),
    },
  };
}

