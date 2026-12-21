import Link from "next/link";
import ProjectForm from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <Link
          href="/admin/projects"
          className="text-xs text-[#0b0b0c]/60 hover:text-[#0b0b0c] flex items-center gap-1 mb-2"
        >
          ← Back to all projects
        </Link>
        <h1 className="font-['Funnel_Display',sans-serif] text-3xl font-bold tracking-[-0.03em] text-[#0b0b0c]">
          Create New Project
        </h1>
        <p className="text-[#0b0b0c]/60 text-sm mt-1">
          Add a new case study to your portfolio.
        </p>
      </div>

      <ProjectForm isNew={true} />
    </div>
  );
}
