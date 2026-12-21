import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { mapDbProject, type ProjectData } from "@/lib/projectsData";
import ProjectForm from "@/components/admin/ProjectForm";
import { createServerSupabaseClient } from "@/lib/supabase/server";

interface EditProjectPageProps {
  params: Promise<{ id: string }>;
}

async function EditProjectContent({ params }: EditProjectPageProps) {
  await connection();
  const { id } = await params;

  let project: ProjectData | null = null;

  const supabase = await createServerSupabaseClient();
  if (supabase) {
    const { data } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", id)
      .maybeSingle();

    if (data) {
      project = mapDbProject(data);
    }
  }

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/admin/projects"
            className="text-xs text-[#0b0b0c]/60 hover:text-[#0b0b0c] flex items-center gap-1 mb-2"
          >
            ← Back to all projects
          </Link>
          <h1 className="font-['Funnel_Display',sans-serif] text-3xl font-bold tracking-[-0.03em] text-[#0b0b0c]">
            Edit {project.title}
          </h1>
          <p className="text-[#0b0b0c]/60 text-sm mt-1">
            Editing case study details, palette, and narrative.
          </p>
        </div>

        <Link
          href={`/projects/${project.id}`}
          target="_blank"
          className="button text-xs !h-9 !px-3"
        >
          View Live
          <svg
            className="w-3 h-3"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M3 11 11 3m0 0H4m7 0v7" />
          </svg>
        </Link>
      </div>

      <ProjectForm initialData={project} isNew={false} />
    </div>
  );
}

export default function EditProjectPage({ params }: EditProjectPageProps) {
  return (
    <Suspense fallback={<div className="py-12 text-sm text-[#0b0b0c]/50">Loading project...</div>}>
      <EditProjectContent params={params} />
    </Suspense>
  );
}
