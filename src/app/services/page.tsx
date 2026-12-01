import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { getProject } from "@/content/projects";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceArt } from "@/components/services/ServiceArt";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { Process } from "@/components/sections/Process";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product and UI/UX design, websites and landing pages, brand identity, social media design, design systems and presentation design.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Design services built around your product."
        intro="Product and UI/UX design is the core of what I do. Websites, brand identity, marketing, design systems and presentations sit around it, made with the same product thinking."
      >
        <nav aria-label="Services on this page" className="reveal mt-10 flex flex-wrap gap-2" style={{ "--d": 4 } as React.CSSProperties}>
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="chip">
              <span className="mr-2 font-mono text-xs opacity-60">{s.number}</span>
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="pb-10">
        {services.map((s, i) => {
          const related = s.related.map(getProject).filter((p): p is NonNullable<typeof p> => Boolean(p));
          const flip = i % 2 === 1;
          return (
            <section key={s.id} id={s.id} className={`scroll-mt-24 py-20 md:py-28 ${i % 2 === 1 ? "bg-bg-2" : ""}`} aria-labelledby={`${s.id}-title`}>
              <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
                <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
                  <p className="reveal font-mono text-sm text-accent">{s.number}</p>
                  <h2 id={`${s.id}-title`} className="display-2 reveal mt-3">
                    {s.title}
                  </h2>
                  <p className="lede reveal mt-6" style={{ "--d": 1 } as React.CSSProperties}>
                    {s.intro}
                  </p>

                  <div className="reveal mt-10" style={{ "--d": 2 } as React.CSSProperties}>
                    <h3 className="text-sm font-semibold">Capabilities</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {s.capabilities.map((c) => (
                        <li key={c} className="tag">{c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="reveal mt-8" style={{ "--d": 3 } as React.CSSProperties}>
                    <h3 className="text-sm font-semibold">What you get</h3>
                    <ul className="check-list mt-2 grid sm:grid-cols-2 sm:gap-x-8">
                      {s.deliverables.map((d) => (
                        <li key={d} className="text-ink-2">{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
                  <div className="svc-card reveal lg:sticky lg:top-28">
                    <ServiceArt kind={s.visual} className="!aspect-[5/4] !rounded-[2rem] shadow-[inset_0_0_0_1px_var(--line)]" />
                    {related.length > 0 && (
                      <div className="mt-6">
                        <p className="text-sm text-muted">Related work</p>
                        <ul className="mt-3 grid gap-2">
                          {related.map((p) => (
                            <li key={p.slug}>
                              <Link href={`/work/${p.slug}`} className="group flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-surface">
                                <ProjectMedia project={p} slot="hero" className="aspect-[4/3] w-20 shrink-0 !rounded-xl" sizes="80px" showLabel={false} />
                                <span className="flex-1">
                                  <span className="block font-semibold">{p.name}</span>
                                  <span className="text-sm text-muted">{p.industry}</span>
                                </span>
                                <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" aria-hidden="true" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <Process compact />
      <ContactCTA title="Need one of these for your product?" />
    </>
  );
}
