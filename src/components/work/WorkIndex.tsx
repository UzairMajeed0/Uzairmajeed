"use client";

import { useState } from "react";
import { projectFilters, projects } from "@/content/projects";
import { WorkCard } from "./WorkCard";

const aspects = ["aspect-[4/3]", "aspect-[4/5]", "aspect-[4/5]", "aspect-[4/3]"];

export function WorkIndex() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");
  const list = projects.filter((p) => filter === "All" || p.filter === filter);
  const available = projectFilters.filter((f) => f === "All" || projects.some((p) => p.filter === f));

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by industry">
        {available.map((f) => (
          <button key={f} type="button" className="chip" data-filter={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
            <span className="ml-2 text-xs opacity-60">{f === "All" ? projects.length : projects.filter((p) => p.filter === f).length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {list.length} {list.length === 1 ? "project" : "projects"}
      </p>

      <div className="mt-14 grid gap-x-10 gap-y-20 md:grid-cols-2">
        {projects.map((p) => {
          const visibleIndex = list.indexOf(p);
          const shown = visibleIndex !== -1;
          return (
            <div
              key={p.slug}
              data-category={p.filter}
              hidden={!shown}
              className={shown && visibleIndex % 2 === 1 ? "md:mt-32" : ""}
            >
              <WorkCard project={p} index={projects.indexOf(p)} aspect={aspects[(shown ? visibleIndex : 0) % 4]} sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
