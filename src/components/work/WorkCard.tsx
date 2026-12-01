import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectMedia } from "@/components/ui/ProjectMedia";

type Props = {
  project: Project;
  index: number;
  aspect?: string;
  layout?: "stack" | "side" | "wide";
  sizes?: string;
  className?: string;
};

export function WorkCard({ project, index, aspect = "aspect-[4/3]", layout = "stack", sizes = "(min-width: 1024px) 50vw, 100vw", className = "" }: Props) {
  const num = String(index + 1).padStart(2, "0");

  const info = (
    <div className={layout === "wide" ? "grid gap-4 md:grid-cols-12 md:gap-8" : "flex flex-col gap-3"}>
      <div className={layout === "wide" ? "md:col-span-6" : ""}>
        <div className="flex items-center gap-3 text-sm text-muted">
          <span className="font-mono">{num}</span>
          <span className="h-px w-6 bg-line" aria-hidden="true" />
          <span>{project.industry}</span>
        </div>
        <h3 className="display-3 mt-2 transition-colors group-hover:text-accent">{project.name}</h3>
      </div>
      <div className={layout === "wide" ? "md:col-span-6 md:pt-6" : ""}>
        <p className="max-w-[52ch] text-ink-2">{project.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <span className="text-muted">
            Role: <span className="text-ink">{project.role}</span>
          </span>
          {project.platform && <span className="text-muted">{project.platform}</span>}
          <span className="link-arrow ml-auto text-ink sm:ml-0">
            View Case Study <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );

  if (layout === "side") {
    return (
      <Link href={`/work/${project.slug}`} className={`group grid gap-6 md:grid-cols-12 md:items-end md:gap-10 ${className}`}>
        <div className="reveal md:col-span-8">
          <div className="relative">
            <ProjectMedia project={project} slot="hero" className={aspect} sizes="(min-width: 768px) 66vw, 100vw" />
            <span className="view-pill">View case study <ArrowUpRight size={14} aria-hidden="true" /></span>
          </div>
        </div>
        <div className="reveal md:col-span-4" style={{ "--d": 1 } as React.CSSProperties}>
          {info}
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/work/${project.slug}`} className={`group flex flex-col gap-6 ${className}`}>
      <div className="reveal relative">
        <ProjectMedia project={project} slot="hero" className={aspect} sizes={sizes} />
        <span className="view-pill">View case study <ArrowUpRight size={14} aria-hidden="true" /></span>
      </div>
      <div className="reveal" style={{ "--d": 1 } as React.CSSProperties}>
        {info}
      </div>
    </Link>
  );
}
