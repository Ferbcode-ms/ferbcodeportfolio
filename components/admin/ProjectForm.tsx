"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ProjectData } from "@/lib/projectsData";
import { saveProjectAction } from "@/app/admin/actions";
import DeleteProjectModal from "./DeleteProjectModal";

interface ProjectFormProps {
  initialData?: ProjectData;
  isNew?: boolean;
}

export default function ProjectForm({ initialData, isNew = false }: ProjectFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<Partial<ProjectData>>({
    id: initialData?.id || "",
    title: initialData?.title || "",
    year: initialData?.year || "2026",
    role: initialData?.role || "Full-stack development",
    stack: initialData?.stack || "",
    tint: initialData?.tint || "#0a3149",
    accent: initialData?.accent || "#90661f",
    text: initialData?.text || "#fbfbf8",
    cover: initialData?.cover || "/projects/covers/jaeger-le-coultre.svg",
    url: initialData?.url || "https://example.com",
    domain: initialData?.domain || "example.com",
    lead: initialData?.lead || "",
    body: initialData?.body || [""],
    featureTitle: initialData?.featureTitle || "",
    featureDesc: initialData?.featureDesc || "",
    mascotOutfit: initialData?.mascotOutfit || "coder",
    status: initialData?.status || "published",
  });

  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg(false);
    setErrorMsg(null);

    const res = await saveProjectAction(formData as any);

    setSaving(false);
    if (res.success) {
      setSuccessMsg(true);
      setTimeout(() => setSuccessMsg(false), 4000);
      if (isNew && formData.id) {
        router.push(`/admin/projects/${formData.id}`);
      }
    } else {
      setErrorMsg(res.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {successMsg && (
        <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm flex items-center justify-between">
          <span>Project saved successfully! Next.js cache revalidated.</span>
          <Link
            href={`/projects/${formData.id}`}
            target="_blank"
            className="underline font-semibold"
          >
            View live page →
          </Link>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center justify-between">
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Details Card */}
      <div className="relative">
        <span className="dither absolute inset-0 translate-1 rounded-[16px]" />
        <div className="border border-[#0b0b0c]/15 bg-[#ffffff] relative rounded-[16px] p-6 sm:p-8 space-y-6 shadow-sm">
          <h2 className="font-['Funnel_Display',sans-serif] text-xl font-semibold text-[#0b0b0c] pb-2 border-b border-[#0b0b0c]/10">
            Primary Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Project Title
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="Jaeger-LeCoultre"
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                URL Slug (ID)
              </label>
              <input
                type="text"
                required
                disabled={!isNew}
                value={formData.id}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    id: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                  })
                }
                placeholder="jaeger-le-coultre"
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9] disabled:opacity-60 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Year
              </label>
              <input
                type="text"
                required
                value={formData.year}
                onChange={(e) =>
                  setFormData({ ...formData, year: e.target.value })
                }
                placeholder="2025"
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Role
              </label>
              <input
                type="text"
                required
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
                placeholder="Full-stack development"
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Technology Stack (comma separated)
              </label>
              <input
                type="text"
                required
                value={formData.stack}
                onChange={(e) =>
                  setFormData({ ...formData, stack: e.target.value })
                }
                placeholder="Laravel, Vue, Storybook"
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Live Website URL
              </label>
              <input
                type="url"
                value={formData.url}
                onChange={(e) =>
                  setFormData({ ...formData, url: e.target.value })
                }
                placeholder="https://www.jaeger-lecoultre.com"
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Display Domain
              </label>
              <input
                type="text"
                value={formData.domain}
                onChange={(e) =>
                  setFormData({ ...formData, domain: e.target.value })
                }
                placeholder="jaeger-lecoultre.com"
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Colors & Visual Themes */}
      <div className="relative">
        <span className="dither absolute inset-0 translate-1 rounded-[16px]" />
        <div className="border border-[#0b0b0c]/15 bg-[#ffffff] relative rounded-[16px] p-6 sm:p-8 space-y-6 shadow-sm">
          <h2 className="font-['Funnel_Display',sans-serif] text-xl font-semibold text-[#0b0b0c] pb-2 border-b border-[#0b0b0c]/10">
            Case Study Palette & Cover
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Background Tint
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={formData.tint}
                  onChange={(e) =>
                    setFormData({ ...formData, tint: e.target.value })
                  }
                  className="w-10 h-10 rounded-lg cursor-pointer border border-[#0b0b0c]/15 p-0 bg-transparent"
                />
                <input
                  type="text"
                  value={formData.tint}
                  onChange={(e) =>
                    setFormData({ ...formData, tint: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm font-mono uppercase"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Accent Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={formData.accent}
                  onChange={(e) =>
                    setFormData({ ...formData, accent: e.target.value })
                  }
                  className="w-10 h-10 rounded-lg cursor-pointer border border-[#0b0b0c]/15 p-0 bg-transparent"
                />
                <input
                  type="text"
                  value={formData.accent}
                  onChange={(e) =>
                    setFormData({ ...formData, accent: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm font-mono uppercase"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Text Contrast Mode
              </label>
              <select
                value={formData.text}
                onChange={(e) =>
                  setFormData({ ...formData, text: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              >
                <option value="#fbfbf8">Light text (#fbfbf8 for dark tints)</option>
                <option value="#0b0b0c">Dark text (#0b0b0c for light tints)</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Cover Image URL / Path
              </label>
              <input
                type="text"
                required
                value={formData.cover}
                onChange={(e) =>
                  setFormData({ ...formData, cover: e.target.value })
                }
                placeholder="/projects/covers/jaeger-le-coultre.svg"
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Mascot Outfit
              </label>
              <select
                value={formData.mascotOutfit}
                onChange={(e) =>
                  setFormData({ ...formData, mascotOutfit: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              >
                <option value="watchmaker">Watchmaker</option>
                <option value="gamer">Gamer</option>
                <option value="coder">Coder</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Publish Status
              </label>
              <select
                value={formData.status || "published"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as "published" | "draft",
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              >
                <option value="published">Published (Visible on website)</option>
                <option value="draft">Draft (Hidden from website)</option>
              </select>
            </div>
          </div>

          {/* Live Palette & Cover Preview */}
          <div
            className="p-6 rounded-2xl flex items-center justify-between border"
            style={{
              backgroundColor: formData.tint,
              color: formData.text,
            }}
          >
            <div>
              <p className="text-xs uppercase tracking-wider opacity-60">
                Palette Preview
              </p>
              <h4 className="font-['Funnel_Display',sans-serif] text-2xl font-bold mt-1">
                {formData.title || "Project Title"}
              </h4>
              <p className="text-xs mt-1" style={{ color: formData.accent }}>
                Accent Color Preview
              </p>
            </div>

            {formData.cover && (
              <div className="w-24 h-16 relative rounded-lg overflow-hidden border border-white/20 shrink-0">
                <Image
                  src={formData.cover}
                  alt="Cover preview"
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Editorial Narrative Section */}
      <div className="relative">
        <span className="dither absolute inset-0 translate-1 rounded-[16px]" />
        <div className="border border-[#0b0b0c]/15 bg-[#ffffff] relative rounded-[16px] p-6 sm:p-8 space-y-6 shadow-sm">
          <h2 className="font-['Funnel_Display',sans-serif] text-xl font-semibold text-[#0b0b0c] pb-2 border-b border-[#0b0b0c]/10">
            Case Study Narrative & Feature
          </h2>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
              Lead Paragraph (Large text)
            </label>
            <textarea
              rows={3}
              required
              value={formData.lead}
              onChange={(e) =>
                setFormData({ ...formData, lead: e.target.value })
              }
              placeholder="Summary explaining what the client does and the scope of work..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
              Article Body Copy
            </label>
            <textarea
              rows={4}
              required
              value={formData.body?.[0] || ""}
              onChange={(e) =>
                setFormData({ ...formData, body: [e.target.value] })
              }
              placeholder="In-depth details about what you built, architecture, stack choices..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Feature Highlight Title
              </label>
              <input
                type="text"
                value={formData.featureTitle}
                onChange={(e) =>
                  setFormData({ ...formData, featureTitle: e.target.value })
                }
                placeholder="Right to left, too."
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5">
                Feature Highlight Text
              </label>
              <textarea
                rows={2}
                value={formData.featureDesc}
                onChange={(e) =>
                  setFormData({ ...formData, featureDesc: e.target.value })
                }
                placeholder="Description of the feature highlight..."
                className="w-full px-4 py-2 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#0b0b0c]/10">
        <Link
          href="/admin/projects"
          className="text-sm font-medium text-[#0b0b0c]/60 hover:text-[#0b0b0c]"
        >
          ← Cancel and return
        </Link>

        <div className="flex items-center gap-3">
          {!isNew && formData.id && (
            <button
              type="button"
              onClick={() => setDeleteModalOpen(true)}
              className="px-4 py-2 rounded-full text-xs font-semibold text-red-600 hover:text-red-700 hover:bg-red-50 border border-red-200 transition-colors cursor-pointer"
            >
              Delete Project
            </button>
          )}

          <button
            type="submit"
            disabled={saving}
            className="admin-btn-primary cursor-pointer disabled:opacity-50"
          >
            {saving ? "Saving..." : isNew ? "Create Project" : "Save Changes"}
          </button>
        </div>
      </div>

      {!isNew && formData.id && (
        <DeleteProjectModal
          isOpen={deleteModalOpen}
          projectId={formData.id}
          projectTitle={formData.title || formData.id}
          onClose={() => setDeleteModalOpen(false)}
          onSuccess={() => {
            router.push("/admin/projects");
          }}
        />
      )}
    </form>
  );
}
