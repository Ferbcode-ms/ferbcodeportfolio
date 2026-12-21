import Image from "next/image";
import Link from "next/link";
import type { ProjectData } from "@/lib/projectsData";

const GRID_CLASSES = [
  "scroll-mt-[16svh] col-span-4 md:col-span-4",
  "scroll-mt-[16svh] col-span-2 md:col-span-4",
  "scroll-mt-[16svh] col-span-2 md:col-span-4",
  "scroll-mt-[16svh] col-span-4 md:col-span-6",
  "scroll-mt-[16svh] col-span-2 md:col-span-6",
  "scroll-mt-[16svh] col-span-2 md:col-span-4",
];

export default function AllWork({ projects }: { projects: ProjectData[] }) {
  return (
    <section
      id="work"
      className="relative bg-stone bg-grid pt-[16svh] pb-[24svh]"
      data-mascot="badge"
      data-mascot-ring="#2261e9"
      data-mascot-gesture="cheer"
    >
      {/* Section Header */}
      <div className="grid-page items-end">
        <h2 className="font-['Funnel_Display',sans-serif] col-span-3 text-[clamp(2.75rem,7vw,7.5rem)] leading-[0.9] font-semibold tracking-[-0.045em] md:col-span-8 text-[#0b0b0c]">
          All work
        </h2>
        <p className="text-[#0b0b0c]/60 col-span-1 text-right text-[0.9375rem] md:col-span-4">
          {projects.length} {projects.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {/* Editorial Masonry Grid */}
      {projects.length === 0 ? (
        <div className="grid-page mt-10 md:mt-16">
          <p className="col-span-4 md:col-span-12 text-[#0b0b0c]/60 text-base">
            No projects published yet.
          </p>
        </div>
      ) : (
        <ul className="grid-page mt-10 gap-y-10 md:mt-16 md:gap-y-16 list-none p-0">
          {projects.map((project, idx) => {
            const colClass =
              projects.length === 1
                ? "scroll-mt-[16svh] col-span-4 md:col-span-6"
                : GRID_CLASSES[idx % GRID_CLASSES.length];

            return (
              <li key={project.id} id={project.id} className={colClass}>
                <Link
                  href={`/projects/${project.id}`}
                  className="group block outline-none focus-visible:ring-2 focus-visible:ring-[#2261e9] focus-visible:ring-offset-4 rounded-[12px] transition-shadow"
                >
                  <div
                    className="relative block aspect-[3/2] overflow-hidden rounded-[10px]"
                    data-cover={project.id}
                    data-dither
                    data-tint={project.tint}
                    style={{ backgroundColor: project.tint }}
                  >
                    {project.cover && (
                      <Image
                        src={project.cover}
                        alt={`${project.title} — ${project.role} website preview`}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    )}
                  </div>
                  <span className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="font-['Funnel_Display',sans-serif] text-lg font-semibold tracking-[-0.02em] capitalize md:text-xl text-[#0b0b0c]">
                      {project.title}
                    </span>
                    <span className="text-[#0b0b0c]/50 text-sm">
                      {project.year}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
