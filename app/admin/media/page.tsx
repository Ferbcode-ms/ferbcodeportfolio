"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface MediaApiRow {
  id: string;
  public_id?: string;
  url: string;
  secure_url?: string;
  format?: string;
}

interface MediaAssetItem {
  id: string;
  title: string;
  url: string;
  format: string;
}

export default function AdminMediaPage() {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [assets, setAssets] = useState<MediaAssetItem[]>([]);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/media/upload")
      .then((res) => (res.ok ? res.json() : { assets: [] }))
      .then((data: { assets?: MediaApiRow[] }) => {
        if (!active || !Array.isArray(data.assets)) return;
        setAssets(
          data.assets.map((a) => ({
            id: a.public_id || a.id,
            title: (a.public_id || "").split("/").pop() || "Asset",
            url: a.secure_url || a.url,
            format: a.format || "webp",
          }))
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/media/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setAssets((prev) => [
        {
          id: data.asset.public_id,
          title: file.name,
          url: data.asset.secure_url || data.asset.url,
          format: data.asset.format || "webp",
        },
        ...prev,
      ]);
    } catch (err: unknown) {
      setUploadError(
        err instanceof Error ? err.message : "Failed to upload image"
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 2400);
    });
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="font-['Funnel_Display',sans-serif] text-3xl font-bold tracking-[-0.03em] text-[#0b0b0c]">
          Media Library
        </h1>
        <p className="text-[#0b0b0c]/60 text-sm mt-1">
          Upload and manage high-resolution screenshots, covers, and video reels.
        </p>
      </div>

      {/* Upload Dropzone */}
      <div className="relative">
        <span className="dither absolute inset-0 translate-1 rounded-[16px]" />
        <div className="border-2 border-dashed border-[#0b0b0c]/20 bg-[#ffffff] relative rounded-[16px] p-8 text-center shadow-sm">
          <input
            id="media-file-input"
            type="file"
            accept="image/*,video/mp4"
            onChange={handleFileUpload}
            disabled={uploading}
            className="hidden"
          />

          <label
            htmlFor="media-file-input"
            className="cursor-pointer flex flex-col items-center justify-center gap-3"
          >
            <div className="w-12 h-12 rounded-full bg-[#fbfbf8] border border-[#0b0b0c]/15 flex items-center justify-center text-[#2261e9]">
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>

            <div>
              <p className="font-['Funnel_Display',sans-serif] text-base font-semibold text-[#0b0b0c]">
                {uploading
                  ? "Uploading to Cloudinary..."
                  : "Click or drag images to upload"}
              </p>
              <p className="text-xs text-[#0b0b0c]/50 mt-1">
                JPEG, PNG, WebP, AVIF, or MP4 up to 10MB
              </p>
            </div>
          </label>

          {uploadError && (
            <p className="text-xs text-red-600 font-medium mt-3">
              {uploadError}
            </p>
          )}
        </div>
      </div>

      {/* Asset Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-['Funnel_Display',sans-serif] text-lg font-semibold text-[#0b0b0c]">
            All Media Assets ({assets.length})
          </h2>
          <span className="text-xs text-[#0b0b0c]/50">
            Click any image to copy URL
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {assets.map((asset, i) => {
            const isCopied = copiedUrl === asset.url;

            return (
              <div
                key={i}
                onClick={() => copyToClipboard(asset.url)}
                className="group relative cursor-pointer border border-[#0b0b0c]/10 bg-white rounded-xl overflow-hidden hover:border-[#2261e9] transition-all shadow-sm"
              >
                <div className="relative aspect-[3/2] bg-[#f1f1ec]">
                  <Image
                    src={asset.url}
                    alt={asset.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {isCopied && (
                    <div className="absolute inset-0 bg-[#0b0b0c]/80 flex items-center justify-center text-white text-xs font-semibold">
                      Copied URL!
                    </div>
                  )}
                </div>

                <div className="p-3">
                  <p className="text-xs font-semibold text-[#0b0b0c] truncate">
                    {asset.title}
                  </p>
                  <p className="text-[11px] text-[#0b0b0c]/50 font-mono truncate mt-0.5">
                    {asset.url}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
