"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getCurrentAdmin } from "@/lib/supabase/auth";

export interface SaveProjectInput {
  id: string;
  title: string;
  year: string;
  category?: string;
  role?: string;
  stack?: string;
  tint?: string;
  accent?: string;
  text?: string;
  cover?: string;
  url?: string;
  domain?: string;
  lead?: string;
  body?: string[];
  featureTitle?: string;
  featureDesc?: string;
  mascotOutfit?: string;
  status?: "published" | "draft";
}

export async function saveProjectAction(data: SaveProjectInput): Promise<{
  success: boolean;
  message: string;
}> {
  try {
    if (!data.id || !data.title) {
      return { success: false, message: "Project title and URL slug are required." };
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return {
        success: true,
        message: "Saved in preview mode (Supabase credentials not set in environment).",
      };
    }

    const admin = await getCurrentAdmin();
    // If Supabase is connected, enforce admin authentication
    if (!admin) {
      return { success: false, message: "Unauthorized: Admin privileges required." };
    }

    const payload = {
      slug: data.id,
      title: data.title,
      project_year: data.year || "2026",
      category: data.category || "Development",
      role: data.role || "Full-stack development",
      stack: data.stack || "",
      tint: data.tint || "#0a3149",
      accent: data.accent || "#90661f",
      text_color: data.text || "#fbfbf8",
      thumbnail: data.cover || "/projects/covers/jaeger-le-coultre.svg",
      cover: data.cover || "/projects/covers/jaeger-le-coultre.svg",
      lead: data.lead || "",
      body: data.body || [],
      feature_title: data.featureTitle || "",
      feature_desc: data.featureDesc || "",
      live_url: data.url || "",
      domain: data.domain || "",
      mascot_outfit: data.mascotOutfit || "coder",
      status: data.status || "published",
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase
      .from("projects")
      .upsert(payload, { onConflict: "slug" });

    if (error) {
      console.error("Supabase project upsert error:", error);
      return { success: false, message: error.message };
    }

    // Revalidate public portfolio cache
    revalidatePath("/");
    revalidatePath(`/projects/${data.id}`);
    revalidatePath("/admin/projects");
    revalidatePath("/admin/dashboard");

    return { success: true, message: "Project saved and static cache revalidated successfully." };
  } catch (err: any) {
    console.error("saveProjectAction error:", err);
    return { success: false, message: err?.message || "Failed to save project." };
  }
}

export async function deleteProjectAction(slug: string): Promise<{
  success: boolean;
  message: string;
}> {
  try {
    if (!slug) {
      return { success: false, message: "Project slug is required." };
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return { success: true, message: "Project deleted in preview mode." };
    }

    const admin = await getCurrentAdmin();
    if (!admin) {
      return { success: false, message: "Unauthorized." };
    }

    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slug);
    const { error } = isUuid
      ? await supabase.from("projects").delete().or(`id.eq.${slug},slug.eq.${slug}`)
      : await supabase.from("projects").delete().eq("slug", slug);

    if (error) {
      return { success: false, message: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/projects");
    revalidatePath("/admin/dashboard");

    return { success: true, message: "Project deleted successfully." };
  } catch (err: any) {
    return { success: false, message: err?.message || "Failed to delete project." };
  }
}

export async function saveSiteContentAction(
  section: string,
  content: Record<string, any>
): Promise<{ success: boolean; message: string }> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return {
        success: true,
        message: "Site content updated (preview mode).",
      };
    }

    const admin = await getCurrentAdmin();
    if (!admin) {
      return { success: false, message: "Unauthorized." };
    }

    const { error } = await supabase.from("site_content").upsert(
      {
        section,
        content,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "section" }
    );

    if (error) {
      return { success: false, message: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin/content");

    return { success: true, message: "Content updated and cache revalidated." };
  } catch (err: any) {
    return { success: false, message: err?.message || "Failed to update content." };
  }
}
