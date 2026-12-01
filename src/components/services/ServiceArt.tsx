import type { Service } from "@/content/services";

/** A small, unique abstract visual for each service. Pure CSS shapes, no images. */
export function ServiceArt({ kind, className = "" }: { kind: Service["visual"]; className?: string }) {
  return (
    <div className={`svc-art ${className}`} aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_80%_10%,var(--accent-soft),transparent_70%)]" />
      {kind === "product" && (
        <>
          <div className="mv-1 absolute left-[12%] top-[16%] h-[62%] w-[58%] rounded-xl bg-surface-2 p-[4%] shadow-[var(--shadow-2)]">
            <div className="h-[10%] w-1/3 rounded bg-line" />
            <div className="mt-[6%] grid grid-cols-3 gap-[6%]">
              <div className="h-6 rounded bg-line-2" /><div className="h-6 rounded bg-line-2" /><div className="h-6 rounded bg-accent/80" />
            </div>
            <div className="mt-[8%] h-[38%] rounded bg-line-2" />
          </div>
          <div className="mv-2 absolute right-[12%] top-[28%] h-[60%] w-[24%] rounded-[14px] border border-line bg-surface-2 p-[3%] shadow-[var(--shadow-2)]">
            <div className="h-[30%] rounded-md bg-iris/70" />
            <div className="mt-[10%] h-1.5 w-3/4 rounded bg-line" />
            <div className="mt-[8%] h-1.5 w-1/2 rounded bg-line" />
          </div>
        </>
      )}
      {kind === "web" && (
        <>
          <div className="mv-3 absolute inset-x-[12%] top-[16%] bottom-[16%] overflow-hidden rounded-xl bg-surface-2 shadow-[var(--shadow-2)]">
            <div className="flex h-[12%] items-center gap-1 border-b border-line-2 px-[4%]">
              <i className="h-1.5 w-1.5 rounded-full bg-line" /><i className="h-1.5 w-1.5 rounded-full bg-line" /><i className="h-1.5 w-1.5 rounded-full bg-line" />
            </div>
            <div className="p-[6%]">
              <div className="h-3 w-3/5 rounded bg-ink/80" />
              <div className="mt-2 h-3 w-2/5 rounded bg-ink/80" />
              <div className="mt-4 h-5 w-1/4 rounded-full bg-accent" />
            </div>
          </div>
          <svg className="mv-2 absolute right-[18%] bottom-[20%] h-[18%] w-auto" viewBox="0 0 18 18"><path d="M2 1.5 L16 8 L9.2 9.6 L6.4 16 Z" fill="var(--ink)" stroke="var(--bg)" strokeWidth="1.2" /></svg>
        </>
      )}
      {kind === "brand" && (
        <>
          <div className="absolute inset-[14%] rounded-full border border-dashed border-line" />
          <div className="absolute inset-y-[10%] left-1/2 w-px bg-line" />
          <div className="absolute inset-x-[10%] top-1/2 h-px bg-line" />
          <div className="mv-3 absolute left-1/2 top-1/2 h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 rounded-[30%] bg-ink">
            <div className="absolute right-[14%] top-[14%] h-[26%] w-[26%] rounded-full bg-accent" />
          </div>
        </>
      )}
      {kind === "social" && (
        <>
          <div className="mv-1 absolute left-[20%] top-[22%] aspect-square w-[42%] rotate-[-8deg] rounded-xl bg-iris/80 shadow-[var(--shadow-2)]" />
          <div className="mv-2 absolute right-[18%] top-[18%] aspect-square w-[42%] rotate-[8deg] rounded-xl bg-peach shadow-[var(--shadow-2)]" />
          <div className="mv-3 absolute left-1/2 top-[30%] aspect-square w-[44%] -translate-x-1/2 rounded-xl bg-surface-2 p-[5%] shadow-[var(--shadow-2)]">
            <div className="h-[46%] rounded-md bg-accent/85" />
            <div className="mt-[8%] h-1.5 w-3/4 rounded bg-line" />
            <div className="mt-[6%] h-1.5 w-1/2 rounded bg-line" />
          </div>
        </>
      )}
      {kind === "system" && (
        <div className="mv-3 absolute inset-[14%] grid grid-cols-3 grid-rows-3 gap-[6%]">
          <div className="col-span-2 rounded-full bg-ink" />
          <div className="rounded-full border border-line bg-surface-2" />
          <div className="rounded-lg bg-accent" />
          <div className="rounded-lg bg-iris" />
          <div className="rounded-lg bg-peach" />
          <div className="flex items-center rounded-full bg-line-2 px-[8%]"><span className="h-[60%] aspect-square rounded-full bg-surface-2 shadow" /></div>
          <div className="col-span-2 rounded-lg border border-dashed border-line" />
        </div>
      )}
      {kind === "deck" && (
        <>
          <div className="mv-1 absolute left-[16%] top-[20%] aspect-video w-[60%] rounded-lg bg-line shadow-[var(--shadow-1)]" />
          <div className="mv-2 absolute left-[24%] top-[30%] aspect-video w-[60%] rounded-lg bg-surface-2 p-[4%] shadow-[var(--shadow-2)]">
            <div className="h-2 w-1/2 rounded bg-ink/80" />
            <div className="mt-[8%] flex h-[58%] items-end gap-[6%]">
              {[40, 65, 50, 90].map((h, i) => (
                <div key={i} className={`flex-1 rounded-t ${i === 3 ? "bg-accent" : "bg-line"}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
