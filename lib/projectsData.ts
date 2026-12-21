import { createClient } from "@supabase/supabase-js";

export interface ProjectData {
  id: string;
  title: string;
  year: string;
  category?: string;
  role: string;
  stack: string;
  tint: string;
  accent: string;
  text: string;
  cover: string;
  url: string;
  domain: string;
  lead: string;
  body: string[];
  featureTitle?: string;
  featureDesc?: string;
  desktopScreens: string[];
  mobileScreens: string[];
  videoReel?: {
    mp4: string;
    poster?: string;
  };
  mascotOutfit?: string;
  mascotRing?: string;
  bubbleText?: string;
  status?: "published" | "draft";
  updatedAt?: string;
}

// Keep empty fallback so only database projects are shown
export const PROJECTS_DATA: ProjectData[] = [];

export function mapDbProject(row: Record<string, unknown>): ProjectData {
  const str = (v: unknown, fallback = "") =>
    typeof v === "string" ? v : fallback;
  const strArr = (v: unknown) =>
    Array.isArray(v)
      ? v.filter((item): item is string => typeof item === "string" && Boolean(item))
      : [];

  const cover = str(row.cover) || str(row.thumbnail);
  const desktopScreens = strArr(row.desktop_screens);
  const mobileScreens = strArr(row.mobile_screens);
  const videoUrl = str(row.video_reel_url);

  return {
    id: str(row.slug) || str(row.id),
    title: str(row.title),
    year: str(row.project_year, "2026"),
    category: str(row.category, "Development"),
    role: str(row.role, "Full-stack development"),
    stack: str(row.stack),
    tint: str(row.tint, "#0a3149"),
    accent: str(row.accent, "#90661f"),
    text: str(row.text_color, "#fbfbf8"),
    cover,
    url: str(row.live_url),
    domain: str(row.domain),
    lead: str(row.lead),
    body: strArr(row.body),
    featureTitle: str(row.feature_title) || undefined,
    featureDesc: str(row.feature_desc) || undefined,
    desktopScreens,
    mobileScreens,
    videoReel: videoUrl
      ? { mp4: videoUrl, poster: str(row.video_reel_poster) || undefined }
      : undefined,
    mascotOutfit: str(row.mascot_outfit, "coder"),
    mascotRing: str(row.mascot_ring) || str(row.accent, "#2261e9"),
    bubbleText: str(row.bubble_text) || undefined,
    status: row.status === "draft" ? "draft" : "published",
    updatedAt: str(row.updated_at) || undefined,
  };
}

function createPublicSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function getPublishedProjects(): Promise<ProjectData[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data.map(mapDbProject);
}

export async function getPublishedProjectBySlug(
  slug: string
): Promise<ProjectData | null> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error || !data) return null;
  return mapDbProject(data);
}
