import type { Metadata } from "next";
import { experience, site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { AboutSection } from "@/components/sections/AboutSection";
import { Process } from "@/components/sections/Process";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} is a Product Designer based in ${site.location} with about ${site.yearsOfExperience} years of experience.`,
  alternates: { canonical: "/about" },
};

const principles = [
  { title: "Problem before pixels", text: "Good UI comes from understanding the problem. I spend time on the why before designing the what." },
  { title: "Clarity over decoration", text: "Every element should earn its place. Calm interfaces let the important things stand out." },
  { title: "Built to be built", text: "Designs are organised, consistent and documented so developers can ship them with confidence." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A product designer who cares about the details that matter."
        intro={`${site.roleLong} based in ${site.location}. About ${site.yearsOfExperience} years of designing web and mobile products for real teams and real users.`}
      />

      <AboutSection />

      <section className="section bg-bg-2" aria-labelledby="principles-title">
        <div className="container-x">
          <p className="eyebrow reveal">Design philosophy</p>
          <h2 id="principles-title" className="display-2 reveal mt-4 max-w-3xl">Three principles behind every project.</h2>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p.title} className="reveal rounded-[1.75rem] bg-surface p-8 shadow-[inset_0_0_0_1px_var(--line)]" style={{ "--d": i } as React.CSSProperties}>
                <span className="block h-10 w-10 rounded-xl" style={{ background: ["var(--accent)", "var(--iris)", "var(--peach)"][i] }} aria-hidden="true" />
                <h3 className="mt-8 font-display text-2xl font-bold tracking-tight">{p.title}</h3>
                <p className="mt-3 text-ink-2">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="experience-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow reveal">Experience</p>
            <h2 id="experience-title" className="display-2 reveal mt-4">Where I&apos;ve worked.</h2>
          </div>
          <ol className="lg:col-span-8">
            {experience.map((e, i) => (
              <li key={e.company} className="reveal grid gap-2 border-t border-line py-7 last:border-b sm:grid-cols-12 sm:items-baseline" style={{ "--d": i } as React.CSSProperties}>
                <span className="text-sm text-muted sm:col-span-4">{e.period}</span>
                <span className="font-display text-2xl font-bold tracking-tight sm:col-span-5">{e.company}</span>
                <span className="text-ink-2 sm:col-span-3 sm:text-right">{e.role}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Process compact />
      <ContactCTA />
    </>
  );
}
