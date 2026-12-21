"use client";

import { useState } from "react";
import Link from "next/link";
import { saveSiteContentAction } from "@/app/admin/actions";
import type { SiteContentData } from "@/lib/siteContent";

export default function ContentForm({
  initialContent,
}: {
  initialContent: SiteContentData;
}) {
  const [heroData, setHeroData] = useState(initialContent.hero);
  const [aboutData, setAboutData] = useState(initialContent.about);
  const [settingsData, setSettingsData] = useState(initialContent.settings);

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setErrorMsg(null);

    const [resHero, resAbout, resSettings] = await Promise.all([
      saveSiteContentAction("hero", heroData),
      saveSiteContentAction("about", aboutData),
      saveSiteContentAction("settings", settingsData),
    ]);

    setSaving(false);
    if (resHero.success && resAbout.success && resSettings.success) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } else {
      setErrorMsg(
        [!resHero.success && resHero.message, !resAbout.success && resAbout.message, !resSettings.success && resSettings.message]
          .filter(Boolean)
          .join(" ")
      );
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-['Funnel_Display',sans-serif] text-3xl font-bold tracking-[-0.03em] text-[#0b0b0c]">
          Site Content & Copy
        </h1>
        <p className="text-[#0b0b0c]/60 text-sm mt-1">
          Edit typography, headlines, biography, and public contact links without touching code.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm flex items-center justify-between">
          <span>Site content updated successfully! Next.js cache revalidated.</span>
          <Link href="/" target="_blank" className="underline font-semibold">
            View website →
          </Link>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center justify-between">
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* Hero Section Card */}
        <div className="relative">
          <span className="dither absolute inset-0 translate-1 rounded-[16px]" />
          <div className="border border-[#0b0b0c]/15 bg-[#ffffff] relative rounded-[16px] p-6 sm:p-8 space-y-6 shadow-sm">
            <h2 className="font-['Funnel_Display',sans-serif] text-xl font-semibold text-[#0b0b0c] pb-2 border-b border-[#0b0b0c]/10">
              Hero Section
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                  Developer Name
                </label>
                <input
                  type="text"
                  value={heroData.name}
                  onChange={(e) =>
                    setHeroData({ ...heroData, name: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                  Professional Title / Role
                </label>
                <input
                  type="text"
                  value={heroData.title}
                  onChange={(e) =>
                    setHeroData({ ...heroData, title: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                  Main Display Headline
                </label>
                <input
                  type="text"
                  value={heroData.headline}
                  onChange={(e) =>
                    setHeroData({ ...heroData, headline: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9] font-['Funnel_Display',sans-serif] text-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                  CTA Button Label
                </label>
                <input
                  type="text"
                  value={heroData.cta_text}
                  onChange={(e) =>
                    setHeroData({ ...heroData, cta_text: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                  CTA Button Target Anchor
                </label>
                <input
                  type="text"
                  value={heroData.cta_url}
                  onChange={(e) =>
                    setHeroData({ ...heroData, cta_url: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                  Availability Status (Footer)
                </label>
                <input
                  type="text"
                  value={heroData.availability}
                  onChange={(e) =>
                    setHeroData({ ...heroData, availability: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* About Section Card */}
        <div className="relative">
          <span className="dither absolute inset-0 translate-1 rounded-[16px]" />
          <div className="border border-[#0b0b0c]/15 bg-[#ffffff] relative rounded-[16px] p-6 sm:p-8 space-y-6 shadow-sm">
            <h2 className="font-['Funnel_Display',sans-serif] text-xl font-semibold text-[#0b0b0c] pb-2 border-b border-[#0b0b0c]/10">
              About Section & Motion Biography
            </h2>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Biography Text (Animates with ScrollTrigger)
              </label>
              <textarea
                rows={4}
                value={aboutData.biography}
                onChange={(e) =>
                  setAboutData({ ...aboutData, biography: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9] leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Highlighted Kinetic Words (comma separated)
              </label>
              <input
                type="text"
                value={aboutData.highlightWords}
                onChange={(e) =>
                  setAboutData({ ...aboutData, highlightWords: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              />
              <p className="text-xs text-[#0b0b0c]/50 mt-1">
                These words will render in the signature royal blue accent.
              </p>
            </div>
          </div>
        </div>

        {/* Public Contact & Socials */}
        <div className="relative">
          <span className="dither absolute inset-0 translate-1 rounded-[16px]" />
          <div className="border border-[#0b0b0c]/15 bg-[#ffffff] relative rounded-[16px] p-6 sm:p-8 space-y-6 shadow-sm">
            <h2 className="font-['Funnel_Display',sans-serif] text-xl font-semibold text-[#0b0b0c] pb-2 border-b border-[#0b0b0c]/10">
              Public Links & Social Profiles
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                  Public Contact Email
                </label>
                <input
                  type="email"
                  value={settingsData.email}
                  onChange={(e) =>
                    setSettingsData({ ...settingsData, email: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                  GitHub Profile URL
                </label>
                <input
                  type="url"
                  value={settingsData.github}
                  onChange={(e) =>
                    setSettingsData({ ...settingsData, github: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                  Instagram Profile URL
                </label>
                <input
                  type="url"
                  value={settingsData.instagram}
                  onChange={(e) =>
                    setSettingsData({ ...settingsData, instagram: e.target.value })
                  }
                  placeholder="https://www.instagram.com/username"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="admin-btn-primary cursor-pointer disabled:opacity-50"
          >
            {saving ? "Saving changes..." : "Save All Content Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

