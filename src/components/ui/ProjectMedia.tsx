import Image from "next/image";
import type { ImageSlot, Project } from "@/content/projects";

type Props = {
  project: Project;
  slot: ImageSlot;
  className?: string;
  sizes?: string;
  priority?: boolean;
  showLabel?: boolean;
};

const slotNames: Record<ImageSlot, string> = {
  hero: "hero",
  flows: "flows",
  wireframes: "wireframes",
  system: "design-system",
  screens: "final-ui",
};

/**
 * Shows the real project image when one is set in content/projects.ts.
 * Otherwise renders an abstract, clearly labelled placeholder (never a fake screenshot).
 */
export function ProjectMedia({ project, slot, className = "", sizes = "100vw", priority, showLabel = true }: Props) {
  const src = project.images[slot];
  const style = { "--h": project.hue } as React.CSSProperties;

  if (src) {
    return (
      <div className={`media ${className}`} style={style}>
        <div className="media-inner">
          <Image src={src} alt={`${project.name}: ${slotNames[slot].replace("-", " ")}`} fill sizes={sizes} priority={priority} className="object-cover" />
        </div>
      </div>
    );
  }

  return (
    <div className={`media ${className}`} style={style} role="img" aria-label={`Placeholder for ${project.name} ${slotNames[slot].replace("-", " ")} image`}>
      <div className="media-inner">
        <div className="media-bg" />
        <Placeholder project={project} slot={slot} />
      </div>
      {showLabel && <span className="ph-label">Placeholder · /projects/{project.slug}/{slotNames[slot]}.jpg</span>}
    </div>
  );
}

function Sk({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return <div className={`ph-sk ${className}`} style={style} />;
}

function Browser({ className = "" }: { className?: string }) {
  return (
    <div className={`ph-ui absolute overflow-hidden rounded-[14px] ${className}`}>
      <div className="flex h-[7%] min-h-[14px] items-center gap-1.5 border-b border-line-2 px-3">
        <i className="block h-1.5 w-1.5 rounded-full bg-[oklch(0.7_0.15_25)]" />
        <i className="block h-1.5 w-1.5 rounded-full bg-[oklch(0.8_0.14_85)]" />
        <i className="block h-1.5 w-1.5 rounded-full bg-[oklch(0.72_0.14_150)]" />
      </div>
      <div className="flex h-[93%]">
        <div className="hidden w-[18%] flex-col gap-2 border-r border-line-2 p-[3%] sm:flex">
          <Sk className="h-3 w-3/4 ph-acc" />
          {Array.from({ length: 6 }).map((_, i) => (
            <Sk key={i} className="h-2" style={{ width: `${60 + ((i * 17) % 35)}%` }} />
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-[4%] p-[3.5%]">
          <div className="flex items-center justify-between">
            <Sk className="h-3 w-1/3" />
            <Sk className="h-5 w-[14%] rounded-full ph-acc" />
          </div>
          <div className="grid grid-cols-3 gap-[3%]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-line-2 p-[8%]">
                <Sk className="h-2 w-1/2" />
                <Sk className="mt-2 h-4 w-3/4" />
              </div>
            ))}
          </div>
          <div className="relative flex-1 rounded-lg border border-line-2">
            <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="absolute inset-[10%] h-[80%] w-[80%]">
              <path d="M0 48 C 25 44, 35 20, 60 26 S 100 50, 125 30 S 170 8, 200 14" fill="none" stroke="oklch(0.62 0.17 var(--h))" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
              <path d="M0 48 C 25 44, 35 20, 60 26 S 100 50, 125 30 S 170 8, 200 14 V60 H0 Z" fill="oklch(0.62 0.17 var(--h) / 0.12)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Phone({ className = "", style, variant = 0 }: { className?: string; style?: React.CSSProperties; variant?: number }) {
  return (
    <div className={`ph-ui absolute aspect-[9/19] overflow-hidden rounded-[22px] p-[5%] ${className}`} style={style}>
      <div className="mx-auto mb-[8%] h-[3%] w-1/3 rounded-full bg-[var(--line)]" />
      {variant === 0 ? (
        <div className="flex h-full flex-col gap-[5%]">
          <Sk className="h-[3%] w-1/2" />
          <div className="ph-acc h-[20%] rounded-xl opacity-90" />
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-[6%]">
              <Sk className="aspect-square w-[22%] rounded-lg" />
              <div className="flex-1 space-y-1.5">
                <Sk className="h-1.5 w-3/4" />
                <Sk className="h-1.5 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex h-full flex-col gap-[5%]">
          <Sk className="h-[30%] rounded-xl" />
          <Sk className="h-[3%] w-2/3" />
          <Sk className="h-[2%] w-full" />
          <Sk className="h-[2%] w-4/5" />
          <div className="mt-auto mb-[14%] h-[7%] rounded-full ph-acc" />
        </div>
      )}
    </div>
  );
}

function Placeholder({ project, slot }: { project: Project; slot: ImageSlot }) {
  const web = project.device === "web";

  if (slot === "hero" || slot === "screens") {
    if (web) {
      return slot === "hero" ? (
        <Browser className="left-[8%] right-[8%] top-[12%] bottom-[-6%]" />
      ) : (
        <>
          <Browser className="left-[6%] right-[26%] top-[10%] bottom-[14%]" />
          <Phone className="right-[6%] bottom-[8%] w-[22%]" variant={1} />
        </>
      );
    }
    return slot === "hero" ? (
      <>
        <Phone className="left-1/2 top-[10%] w-[24%] -translate-x-[110%] rotate-[-6deg]" />
        <Phone className="left-1/2 top-[6%] w-[24%] translate-x-[8%] rotate-[4deg]" variant={1} />
      </>
    ) : (
      <>
        <Phone className="left-[10%] top-[12%] w-[22%]" />
        <Phone className="left-[39%] top-[6%] w-[22%]" variant={1} />
        <Phone className="left-[68%] top-[12%] w-[22%]" />
      </>
    );
  }

  if (slot === "flows") {
    const nodes = [
      { x: 8, y: 40, w: 16 },
      { x: 32, y: 18, w: 16 },
      { x: 32, y: 62, w: 16 },
      { x: 56, y: 18, w: 16 },
      { x: 56, y: 62, w: 16 },
      { x: 78, y: 40, w: 16 },
    ];
    return (
      <>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {[
            "M24 47 C 28 47, 28 25, 32 25",
            "M24 47 C 28 47, 28 69, 32 69",
            "M48 25 L56 25",
            "M48 69 L56 69",
            "M72 25 C 75 25, 75 47, 78 47",
            "M72 69 C 75 69, 75 47, 78 47",
          ].map((d) => (
            <path key={d} d={d} fill="none" stroke="oklch(0.62 0.17 var(--h))" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {nodes.map((n, i) => (
          <div key={i} className="ph-node absolute flex h-[14%] flex-col justify-center gap-1.5 px-[1.5%]" style={{ left: `${n.x}%`, top: `${n.y}%`, width: `${n.w}%` }}>
            <Sk className={`h-1.5 w-3/4 ${i === 0 || i === 5 ? "ph-acc" : ""}`} />
            <Sk className="h-1.5 w-1/2" />
          </div>
        ))}
      </>
    );
  }

  if (slot === "wireframes") {
    return (
      <div className="absolute inset-[10%] grid grid-cols-3 gap-[4%]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-[6%] rounded-xl border-[1.5px] border-dashed border-[oklch(0.62_0.08_var(--h))] p-[8%]">
            <div className="relative h-[34%] rounded-md border border-[oklch(0.62_0.08_var(--h))]">
              <svg viewBox="0 0 10 10" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <path d="M0 0 L10 10 M10 0 L0 10" stroke="oklch(0.62 0.08 var(--h))" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <Sk className="h-2 w-3/4" />
            <Sk className="h-2 w-full" />
            <Sk className="h-2 w-2/3" />
            <div className="mt-auto h-[10%] w-1/2 rounded-md border border-[oklch(0.62_0.08_var(--h))]" />
          </div>
        ))}
      </div>
    );
  }

  // Design system
  return (
    <div className="absolute inset-[10%] grid grid-cols-2 gap-[5%]">
      <div className="ph-ui flex flex-col justify-between rounded-2xl p-[8%]">
        <span className="font-display text-[clamp(2rem,6vw,4.5rem)] font-bold leading-none tracking-tight text-[oklch(0.45_0.12_var(--h))] dark:text-[oklch(0.8_0.12_var(--h))]">Aa</span>
        <div className="space-y-2">
          <Sk className="h-2 w-3/4" />
          <Sk className="h-2 w-1/2" />
        </div>
      </div>
      <div className="flex flex-col gap-[6%]">
        <div className="grid flex-1 grid-cols-4 gap-[6%]">
          {[0.35, 0.55, 0.7, 0.88].map((l) => (
            <div key={l} className="rounded-xl" style={{ background: `oklch(${l} 0.13 var(--h))` }} />
          ))}
        </div>
        <div className="ph-ui flex flex-1 flex-col justify-center gap-[10%] rounded-2xl p-[8%]">
          <div className="ph-acc h-[28%] w-2/3 rounded-full" />
          <div className="h-[28%] w-1/2 rounded-full border border-[var(--line)]" />
        </div>
      </div>
    </div>
  );
}
