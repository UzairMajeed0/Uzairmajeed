import { featuredProjects } from "@/content/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WorkCard } from "@/components/work/WorkCard";

export function SelectedWork() {
  const [a, b, c, d, e, f] = featuredProjects;
  return (
    <section id="selected-work" className="section" aria-labelledby="selected-work-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Selected work"
          title={<span id="selected-work-title">Products shaped from problem to pixel.</span>}
          intro="A selection of products across fintech, sports tech, healthcare, automotive and logistics."
          action={<ButtonLink href="/work" variant="ghost" size="sm">All projects</ButtonLink>}
        />

        <div className="mt-16 flex flex-col gap-20 md:mt-24 md:gap-32">
          {a && <WorkCard project={a} index={0} layout="wide" aspect="aspect-[4/3] md:aspect-[16/8]" sizes="100vw" />}

          <div className="grid gap-20 md:grid-cols-12 md:gap-10">
            {b && <WorkCard project={b} index={1} className="md:col-span-7" aspect="aspect-[4/3]" sizes="(min-width: 768px) 58vw, 100vw" />}
            {c && <WorkCard project={c} index={2} className="md:col-span-5 md:mt-40" aspect="aspect-[4/5]" sizes="(min-width: 768px) 42vw, 100vw" />}
          </div>

          {d && <WorkCard project={d} index={3} layout="side" aspect="aspect-[4/3] md:aspect-[16/10]" />}

          <div className="grid gap-20 md:grid-cols-12 md:gap-10">
            {e && <WorkCard project={e} index={4} className="md:col-span-5" aspect="aspect-[4/5]" sizes="(min-width: 768px) 42vw, 100vw" />}
            {f && <WorkCard project={f} index={5} className="md:col-span-7 md:mt-48" aspect="aspect-[4/3]" sizes="(min-width: 768px) 58vw, 100vw" />}
          </div>
        </div>
      </div>
    </section>
  );
}
