import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { mapDbProject, type ProjectData } from "@/lib/projectsData";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import ProjectsTable from "@/components/admin/ProjectsTable";

async function ProjectsContent() {
  await connection();
  const supabase = await createServerSupabaseClient();
  let projects: ProjectData[] = [];

  if (supabase) {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (!error && data) {
      projects = data.map(mapDbProject);
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-['Funnel_Display',sans-serif] text-3xl font-bold tracking-[-0.03em] text-[#0b0b0c]">
            Projects
          </h1>
          <p className="text-[#0b0b0c]/60 text-sm mt-1">
            Create, update, delete, and publish portfolio case studies.
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className="admin-btn-primary self-start"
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
          New Project
        </Link>
      </div>

      {/* Projects List Component */}
      <ProjectsTable initialProjects={projects} />
    </div>
  );
}

export default function AdminProjectsPage() {
  return (
    <Suspense fallback={<div className="py-12 text-sm text-[#0b0b0c]/50">Loading projects...</div>}>
      <ProjectsContent />
    </Suspense>
  );
}
