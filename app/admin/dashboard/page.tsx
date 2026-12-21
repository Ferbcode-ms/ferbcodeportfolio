import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import { mapDbProject, type ProjectData } from "@/lib/projectsData";
import { createServerSupabaseClient } from "@/lib/supabase/server";

async function DashboardContent() {
  await connection();
  const supabase = await createServerSupabaseClient();
  const isSupabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  let totalCount = 0;
  let publishedCount = 0;
  let draftCount = 0;
  let projectsList: ProjectData[] = [];

  if (supabase) {
    const { data: dbProjects, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (!error && dbProjects) {
      projectsList = dbProjects.map(mapDbProject);
      totalCount = projectsList.length;
      publishedCount = projectsList.filter((p) => p.status === "published").length;
      draftCount = projectsList.filter((p) => p.status === "draft").length;
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-['Funnel_Display',sans-serif] text-3xl font-bold tracking-[-0.03em] text-[#0b0b0c]">
            CMS Dashboard
          </h1>
          <p className="text-[#0b0b0c]/60 text-sm mt-1">
            Manage portfolio case studies, hero copy, and media assets.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/projects/new"
            className="admin-btn-primary"
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M7 1v12M1 7h12" />
            </svg>
            Add New Project
          </Link>
        </div>
      </div>

      {/* Database Connection Notice if not configured */}
      {!isSupabaseConfigured && (
        <div className="p-4 rounded-2xl bg-[#f1f1ec] border border-[#0b0b0c]/10 text-[#0b0b0c] text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="size-2 rounded-full bg-amber-500 animate-pulse" />
            <div>
              <p className="font-semibold text-xs uppercase tracking-wider text-[#0b0b0c]/70">
                Supabase Environment Setup Pending
              </p>
              <p className="text-[#0b0b0c]/60 text-xs mt-0.5">
                The database schema is saved in{" "}
                <code className="bg-[#0b0b0c]/5 px-1 py-0.5 rounded font-mono text-[11px]">
                  supabase/schema.sql
                </code>
                . Add your keys to{" "}
                <code className="bg-[#0b0b0c]/5 px-1 py-0.5 rounded font-mono text-[11px]">
                  .env.local
                </code>{" "}
                to enable live PostgreSQL queries. Currently displaying fallback content.
              </p>
            </div>
          </div>
          <Link
            href="/admin/content"
            className="text-xs font-medium text-[#2261e9] hover:underline shrink-0"
          >
            Learn more →
          </Link>
        </div>
      )}

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="relative">
          <span className="dither absolute inset-0 translate-1 rounded-[14px]" />
          <div className="border border-[#0b0b0c]/15 bg-[#ffffff] relative rounded-[14px] p-6 shadow-sm">
            <p className="text-xs uppercase tracking-widest text-[#0b0b0c]/50 font-semibold">
              Total Projects
            </p>
            <p className="font-['Funnel_Display',sans-serif] text-4xl font-bold tracking-tight text-[#0b0b0c] mt-2">
              {totalCount}
            </p>
            <p className="text-xs text-[#0b0b0c]/50 mt-1">Portfolio case studies</p>
          </div>
        </div>

        <div className="relative">
          <span className="dither absolute inset-0 translate-1 rounded-[14px]" />
          <div className="border border-[#0b0b0c]/15 bg-[#ffffff] relative rounded-[14px] p-6 shadow-sm">
            <p className="text-xs uppercase tracking-widest text-[#0b0b0c]/50 font-semibold">
              Published
            </p>
            <p className="font-['Funnel_Display',sans-serif] text-4xl font-bold tracking-tight text-[#16a34a] mt-2">
              {publishedCount}
            </p>
            <p className="text-xs text-[#0b0b0c]/50 mt-1">Live on website</p>
          </div>
        </div>

        <div className="relative">
          <span className="dither absolute inset-0 translate-1 rounded-[14px]" />
          <div className="border border-[#0b0b0c]/15 bg-[#ffffff] relative rounded-[14px] p-6 shadow-sm">
            <p className="text-xs uppercase tracking-widest text-[#0b0b0c]/50 font-semibold">
              Drafts
            </p>
            <p className="font-['Funnel_Display',sans-serif] text-4xl font-bold tracking-tight text-amber-600 mt-2">
              {draftCount}
            </p>
            <p className="text-xs text-[#0b0b0c]/50 mt-1">Unpublished work</p>
          </div>
        </div>
      </div>

      {/* Quick Access Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/admin/projects"
          className="p-5 rounded-2xl border border-[#0b0b0c]/15 bg-white hover:border-[#2261e9] transition-colors group"
        >
          <div className="flex items-center justify-between">
            <span className="font-['Funnel_Display',sans-serif] text-base font-semibold text-[#0b0b0c] group-hover:text-[#2261e9] transition-colors">
              Manage Projects →
            </span>
          </div>
          <p className="text-xs text-[#0b0b0c]/60 mt-1">
            Edit details, colors, screenshots, and order.
          </p>
        </Link>

        <Link
          href="/admin/content"
          className="p-5 rounded-2xl border border-[#0b0b0c]/15 bg-white hover:border-[#2261e9] transition-colors group"
        >
          <div className="flex items-center justify-between">
            <span className="font-['Funnel_Display',sans-serif] text-base font-semibold text-[#0b0b0c] group-hover:text-[#2261e9] transition-colors">
              Edit Site Content →
            </span>
          </div>
          <p className="text-xs text-[#0b0b0c]/60 mt-1">
            Update Hero headline, About bio, and availability.
          </p>
        </Link>

        <Link
          href="/admin/media"
          className="p-5 rounded-2xl border border-[#0b0b0c]/15 bg-white hover:border-[#2261e9] transition-colors group"
        >
          <div className="flex items-center justify-between">
            <span className="font-['Funnel_Display',sans-serif] text-base font-semibold text-[#0b0b0c] group-hover:text-[#2261e9] transition-colors">
              Media Library →
            </span>
          </div>
          <p className="text-xs text-[#0b0b0c]/60 mt-1">
            Cloudinary asset storage and uploads.
          </p>
        </Link>
      </div>

      {/* Project Table */}
      <div className="relative">
        <span className="dither absolute inset-0 translate-1 rounded-[16px]" />
        <div className="border border-[#0b0b0c]/15 bg-[#ffffff] relative rounded-[16px] overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-[#0b0b0c]/10 flex items-center justify-between">
            <h2 className="font-['Funnel_Display',sans-serif] text-lg font-semibold text-[#0b0b0c]">
              Recent Projects
            </h2>
            <Link
              href="/admin/projects"
              className="text-xs text-[#2261e9] font-medium hover:underline"
            >
              View all ({projectsList.length})
            </Link>
          </div>

          <div className="overflow-x-auto">
            {projectsList.length === 0 ? (
              <div className="p-10 text-center space-y-2">
                <p className="text-sm text-[#0b0b0c]/60">
                  No projects in database yet.
                </p>
                <Link
                  href="/admin/projects/new"
                  className="text-xs font-medium text-[#2261e9] hover:underline inline-block"
                >
                  + Add your first project
                </Link>
              </div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="bg-[#fbfbf8] text-[#0b0b0c]/60 text-xs uppercase tracking-wider border-b border-[#0b0b0c]/10">
                  <tr>
                    <th className="py-3 px-6 font-semibold">Project</th>
                    <th className="py-3 px-4 font-semibold">Year</th>
                    <th className="py-3 px-4 font-semibold">Stack</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-6 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0b0b0c]/5">
                  {projectsList.slice(0, 8).map((project) => (
                    <tr key={project.id} className="hover:bg-[#fbfbf8]/60 transition-colors">
                      <td className="py-3.5 px-6">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-7 rounded-md overflow-hidden relative shrink-0 border border-[#0b0b0c]/10"
                            style={{ backgroundColor: project.tint }}
                          >
                            {project.cover && (
                              <Image
                                src={project.cover}
                                alt={project.title}
                                fill
                                className="object-cover"
                              />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-[#0b0b0c] text-sm leading-tight">
                              {project.title}
                            </p>
                            <p className="text-xs text-[#0b0b0c]/50 font-mono mt-0.5">
                              /{project.id}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#0b0b0c]/70">
                        {project.year}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#0b0b0c]/70 font-mono">
                        {project.stack}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                            project.status === "draft"
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-green-50 text-green-700 border-green-200"
                          }`}
                        >
                          {project.status === "draft" ? "Draft" : "Published"}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/projects/${project.id}`}
                            target="_blank"
                            className="px-2.5 py-1 rounded-md text-xs font-medium text-[#0b0b0c]/70 hover:bg-[#0b0b0c]/5 transition-colors"
                          >
                            View
                          </Link>
                          <Link
                            href={`/admin/projects/${project.id}`}
                            className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#0b0b0c] text-white hover:bg-[#2261e9] transition-colors"
                          >
                            Edit
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<div className="py-12 text-sm text-[#0b0b0c]/50">Loading dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
