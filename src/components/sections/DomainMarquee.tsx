import { industries } from "@/content/site";

export function DomainMarquee() {
  const items = [...industries, "Web apps", "Mobile apps", "SaaS", "Dashboards"];
  const row = (hidden?: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-12 whitespace-nowrap font-display text-2xl font-semibold tracking-tight text-ink-2 md:text-3xl">
          {t}
          <span className="inline-block h-2.5 w-2.5 rotate-45 rounded-[3px] bg-accent" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="border-y border-line py-7" aria-label="Industries and platforms">
      <div className="marquee">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
