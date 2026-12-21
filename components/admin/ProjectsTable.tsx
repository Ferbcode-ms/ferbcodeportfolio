"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import DeleteProjectModal from "./DeleteProjectModal";

interface ProjectItem {
  id: string;
  slug?: string;
  title: string;
  year?: string;
  project_year?: string;
  role?: string;
  stack?: string;
  cover: string;
  tint?: string;
  category?: string;
  status?: string;
}

interface ProjectsTableProps {
  initialProjects: ProjectItem[];
}

export default function ProjectsTable({ initialProjects }: ProjectsTableProps) {
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [search, setSearch] = useState("");
  const [projectToDelete, setProjectToDelete] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filtered = projects.filter((p) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return (
      p.title?.toLowerCase().includes(q) ||
      p.role?.toLowerCase().includes(q) ||
      p.stack?.toLowerCase().includes(q) ||
      p.year?.toLowerCase().includes(q) ||
      p.id?.toLowerCase().includes(q)
    );
  });

  const handleDeleteSuccess = (deletedId: string, title: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== deletedId && p.slug !== deletedId));
    setToastMessage(`Project "${title}" was deleted.`);
    setTimeout(() => setToastMessage(null), 4000);
    router.refresh();
  };

  return (
    <div className="space-y-4">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-3.5 rounded-xl bg-green-50 border border-green-200 text-green-800 text-xs font-medium flex items-center justify-between animate-fade-in shadow-xs">
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-green-600 hover:text-green-800 cursor-pointer ml-3 font-semibold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Projects List Card */}
      <div className="relative">
        <span className="dither absolute inset-0 translate-1 rounded-[16px]" />
        <div className="border border-[#0b0b0c]/15 bg-[#ffffff] relative rounded-[16px] overflow-hidden shadow-sm">
          {/* Header with Search */}
          <div className="p-4 border-b border-[#0b0b0c]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#0b0b0c]/60">
            <div className="flex items-center gap-2">
              <span className="font-medium text-[#0b0b0c]">
                Showing {filtered.length} of {projects.length} case studies
              </span>
            </div>

            <div className="relative w-full sm:w-64">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#0b0b0c]/15 text-xs text-[#0b0b0c] placeholder:text-[#0b0b0c]/40 focus:outline-none focus:border-[#2261e9]"
              />
              <svg
                className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#0b0b0c]/40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#0b0b0c]/40 hover:text-[#0b0b0c] text-xs cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* List Content */}
          {filtered.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto text-gray-400">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h3 className="font-['Funnel_Display',sans-serif] text-base font-semibold text-[#0b0b0c]">
                {search ? "No matching projects" : "No projects in admin panel"}
              </h3>
              <p className="text-xs text-[#0b0b0c]/50 max-w-sm mx-auto">
                {search
                  ? "Try adjusting your search query to find the project you're looking for."
                  : "All projects have been removed or none have been created yet."}
              </p>
              {!search && (
                <Link
                  href="/admin/projects/new"
                  className="admin-btn-primary inline-flex mt-2 text-xs"
                >
                  + Add New Project
                </Link>
              )}
            </div>
          ) : (
            <div className="divide-y divide-[#0b0b0c]/5">
              {filtered.map((project, idx) => (
                <div
                  key={project.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#fbfbf8]/60 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono text-[#0b0b0c]/40 w-5">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div
                      className="w-16 h-11 rounded-lg overflow-hidden relative shrink-0 border border-[#0b0b0c]/10"
                      style={{ backgroundColor: project.tint || "#f1f1ec" }}
                    >
                      <Image
                        src={project.cover}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-['Funnel_Display',sans-serif] text-base font-semibold text-[#0b0b0c]">
                          {project.title}
                        </h3>
                        <span
                          className={`px-2 py-0.5 rounded-full border text-[10px] font-medium ${
                            project.status === "draft"
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-green-50 text-green-700 border-green-200"
                          }`}
                        >
                          {project.status === "draft" ? "Draft" : "Live"}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#0b0b0c]/50 mt-1">
                        <span>{project.year || project.project_year || "2026"}</span>
                        <span>•</span>
                        <span>{project.role || "Development"}</span>
                        {project.stack && (
                          <>
                            <span>•</span>
                            <span className="font-mono">{project.stack}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    {project.tint && (
                      <div
                        className="w-4 h-4 rounded-full border border-black/10 shrink-0"
                        title={`Tint: ${project.tint}`}
                        style={{ backgroundColor: project.tint }}
                      />
                    )}

                    <Link
                      href={`/projects/${project.id}`}
                      target="_blank"
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#0b0b0c]/70 hover:bg-[#0b0b0c]/5 transition-colors"
                    >
                      Preview
                    </Link>

                    <Link
                      href={`/admin/projects/${project.id}`}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0b0b0c] text-white hover:bg-[#2261e9] transition-colors"
                    >
                      Edit
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        setProjectToDelete({
                          id: project.id,
                          title: project.title,
                        })
                      }
                      title="Delete project"
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-red-600 hover:text-red-700 hover:bg-red-50 border border-red-200/80 transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      {projectToDelete && (
        <DeleteProjectModal
          isOpen={!!projectToDelete}
          projectId={projectToDelete.id}
          projectTitle={projectToDelete.title}
          onClose={() => setProjectToDelete(null)}
          onSuccess={() => {
            const { id, title } = projectToDelete;
            setProjectToDelete(null);
            handleDeleteSuccess(id, title);
          }}
        />
      )}
    </div>
  );
}
