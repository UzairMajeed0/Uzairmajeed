import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getAdjacent, getProject, projects } from "@/content/projects";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { Words } from "@/components/ui/Words";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} case study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${project.name} | Case study`, description: project.summary },
  };
}

const toc = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "role", label: "My role" },
  { id: "approach", label: "UX approach" },
  { id: "research", label: "Research & flows" },
  { id: "exploration", label: "Wireframes & system" },
  { id: "final-ui", label: "Final UI" },
  { id: "features", label: "Key features" },
];

function Block({ id, label, title, children }: { id: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line pt-10" aria-labelledby={`${id}-title`}>
      <p className="eyebrow reveal">{label}</p>
      <h2 id={`${id}-title`} className="display-3 reveal mt-3 max-w-2xl">
        {title}
      </h2>
      <div className="reveal mt-6" style={{ "--d": 1 } as React.CSSProperties}>
        {children}
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { prev, next } = getAdjacent(project.slug);
  const items = project.outcomes?.length ? [...toc, { id: "outcomes", label: "Outcomes" }] : toc;

  return (
    <article>
      {/* Hero */}
      <header className="relative overflow-hidden pt-32 md:pt-44">
        <div className="hero-grid-lines" aria-hidden="true" />
        <div className="container-x relative">
          <div>
            <Link href="/work" className="link-arrow text-sm text-muted hover:text-ink">
              <ArrowLeft size={15} aria-hidden="true" /> All work
            </Link>
          </div>
          <p className="eyebrow reveal mt-8">{project.industry}</p>
          <Words as="h1" text={project.name} className="display-1 mt-4 block" />
          <p className="lede reveal mt-6" style={{ "--d": 2 } as React.CSSProperties}>
            {project.summary}
          </p>

          <dl className="cs-meta reveal mt-12" style={{ "--d": 3 } as React.CSSProperties}>
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Industry</dt>
              <dd>{project.industry.split(" · ")[0]}</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>{project.platform ?? (project.device === "web" ? "Web" : "Mobile")}</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>UX strategy to UI</dd>
            </div>
          </dl>
        </div>

        <div className="container-x mt-12 md:mt-16">
          <div className="reveal-mask">
            <ProjectMedia project={project} slot="hero" className="aspect-[4/3] md:aspect-[16/8]" sizes="100vw" priority />
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="container-x mt-20 grid gap-12 lg:grid-cols-12 md:mt-28">
        <nav aria-label="Case study sections" className="toc hidden lg:col-span-3 lg:block">
          <div className="sticky top-28">
            <p className="mb-3 text-sm text-muted">On this page</p>
            {items.map((t) => (
              <a key={t.id} href={`#${t.id}`}>
                {t.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="prose-cs flex flex-col gap-20 lg:col-span-9">
          <Block id="overview" label="Overview" title="The product">
            <p>{project.overview}</p>
          </Block>

          <Block id="challenge" label="Problem" title="The challenge">
            <p>{project.challenge}</p>
          </Block>

          <Block id="role" label="My role" title="Role and responsibilities">
            <ul className="check-list grid sm:grid-cols-2 sm:gap-x-10">
              {project.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Block>

          <Block id="approach" label="UX approach" title="How I approached it">
            <ol className="grid gap-4 md:grid-cols-3">
              {project.approach.map((a, i) => (
                <li key={a} className="rounded-2xl bg-surface p-6 shadow-[inset_0_0_0_1px_var(--line)]">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-3 !text-base !text-ink">{a}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="research" label="Research & user flows" title="Mapping the journeys">
            <p>User flows mapped the main journeys and decision points before any screens were designed.</p>
            <ProjectMedia project={project} slot="flows" className="mt-8 aspect-[16/9]" sizes="(min-width: 1024px) 75vw, 100vw" />
          </Block>

          <Block id="exploration" label="Wireframes & design system" title="Exploring structure, then building the system">
            <p>Wireframes tested layout and hierarchy. The design system then turned the decisions into reusable tokens and components.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
              <ProjectMedia project={project} slot="wireframes" className="aspect-[4/3]" sizes="(min-width: 768px) 38vw, 100vw" />
              <ProjectMedia project={project} slot="system" className="aspect-[4/3] md:mt-16" sizes="(min-width: 768px) 38vw, 100vw" />
            </div>
          </Block>
        </div>
      </div>

      {/* Final UI: full bleed */}
      <section id="final-ui" className="scroll-mt-28 mt-24 bg-bg-2 py-20 md:py-28" aria-labelledby="final-ui-title">
        <div className="container-x">
          <p className="eyebrow reveal">Final UI</p>
          <h2 id="final-ui-title" className="display-2 reveal mt-3 max-w-3xl">
            The finished interface.
          </h2>
          <div className="reveal-mask mt-12">
            <ProjectMedia project={project} slot="screens" className="aspect-[4/3] md:aspect-[16/9]" sizes="100vw" />
          </div>
        </div>
      </section>

      <div className="container-x mt-24 grid gap-12 lg:grid-cols-12">
        <div className="prose-cs flex flex-col gap-20 lg:col-span-9 lg:col-start-4">
          <Block id="features" label="Key features" title="What the product does">
            <ul className="check-list">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </Block>

          {project.outcomes && project.outcomes.length > 0 && (
            <Block id="outcomes" label="Outcomes" title="Results">
              <ul className="check-list">
                {project.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </Block>
          )}
        </div>
      </div>

      {/* Prev / next */}
      <nav aria-label="More case studies" className="container-x mt-28 grid gap-4 md:grid-cols-2">
        {[
          { p: prev, label: "Previous project", icon: <ArrowLeft size={18} aria-hidden="true" /> },
          { p: next, label: "Next project", icon: <ArrowRight size={18} aria-hidden="true" /> },
        ].map(({ p, label, icon }, i) => (
          <Link
            key={label}
            href={`/work/${p.slug}`}
            className={`group flex items-center gap-5 rounded-[1.75rem] bg-surface p-5 shadow-[inset_0_0_0_1px_var(--line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--ink)] ${i === 1 ? "md:flex-row-reverse md:text-right" : ""}`}
          >
            <ProjectMedia project={p} slot="hero" className="aspect-square w-24 shrink-0 !rounded-2xl" sizes="96px" showLabel={false} />
            <div className="flex-1">
              <p className={`flex items-center gap-2 text-sm text-muted ${i === 1 ? "md:justify-end" : ""}`}>
                {i === 0 && icon}
                {label}
                {i === 1 && icon}
              </p>
              <p className="mt-1 font-display text-xl font-bold tracking-tight transition-colors group-hover:text-accent">{p.name}</p>
            </div>
            <ArrowUpRight className="hidden shrink-0 transition-transform group-hover:rotate-45 sm:block" aria-hidden="true" />
          </Link>
        ))}
      </nav>

      <ContactCTA title={`Building something like ${project.name}?`} />
    </article>
  );
}
