import { NextRequest, NextResponse } from "next/server";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getCurrentAdmin } from "@/lib/supabase/auth";

export async function GET() {
  try {
    const admin = await getCurrentAdmin();
    if (!admin && process.env.NEXT_PUBLIC_SUPABASE_URL) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ assets: [] });
    }

    const { data, error } = await supabase
      .from("media_assets")
      .select("id, public_id, url, secure_url, format")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ assets: data || [] });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to load media" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    // Authenticate admin session
    const admin = await getCurrentAdmin();
    if (!admin && process.env.NEXT_PUBLIC_SUPABASE_URL) {
      return NextResponse.json(
        { error: "Unauthorized: Admin session required to upload media." },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Validate size (< 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File exceeds 10MB limit" },
        { status: 400 }
      );
    }

    // Validate file type
    const validTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
      "video/mp4",
      "video/webm",
    ];
    if (!validTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Unsupported file type. Only JPEG, PNG, WebP, AVIF, and MP4 are allowed." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // If Cloudinary credentials are not set, return simulated upload for dev
    if (!process.env.CLOUDINARY_CLOUD_NAME) {
      return NextResponse.json({
        success: true,
        asset: {
          public_id: `portfolio/${file.name}`,
          url: `/projects/covers/${file.name}`,
          secure_url: `/projects/covers/${file.name}`,
          format: file.name.split(".").pop(),
          width: 1920,
          height: 1080,
          bytes: file.size,
        },
        notice: "Cloudinary keys pending in .env.local; simulated asset returned.",
      });
    }

    const result = await uploadToCloudinary(buffer, "portfolio");

    // Optional: record in Supabase media_assets if configured
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      await supabase.from("media_assets").insert({
        public_id: result.public_id,
        url: result.url,
        secure_url: result.secure_url,
        format: result.format,
        width: result.width,
        height: result.height,
        bytes: result.bytes,
      });
    }

    return NextResponse.json({ success: true, asset: result });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 500 }
    );
  }
}
