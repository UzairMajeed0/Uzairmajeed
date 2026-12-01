import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { CopyEmail } from "@/components/ui/CopyEmail";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name}, Product Designer based in ${site.location}.`,
  alternates: { canonical: "/contact" },
};

const brief = [
  "What you are building and who it is for",
  "Where you are now: idea, MVP, redesign or scaling",
  "What you need: product design, website, brand or system",
  "Timeline and any constraints I should know about",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build something people enjoy using."
        intro="Have a product, a redesign or an idea that needs shape? Reach out on any of the channels below."
      />

      <section className="pb-28" aria-label="Contact options">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <ul className="grid gap-4 lg:col-span-7">
            {site.email && (
              <li className="reveal">
                <div className="flex flex-col gap-5 rounded-[1.75rem] bg-ink p-7 text-bg sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-[var(--accent-ink)]"><Mail size={20} aria-hidden="true" /></span>
                    <div>
                      <p className="text-sm opacity-70">Email</p>
                      <a href={`mailto:${site.email}`} className="font-display text-xl font-bold tracking-tight">{site.email}</a>
                    </div>
                  </div>
                  <CopyEmail email={site.email} />
                </div>
              </li>
            )}
            {site.socials.map((s, i) => (
              <li key={s.href} className="reveal" style={{ "--d": i + 1 } as React.CSSProperties}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-6 rounded-[1.75rem] bg-surface p-7 shadow-[inset_0_0_0_1px_var(--line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--ink)]"
                >
                  <div>
                    <p className="text-sm text-muted">{s.label === "LinkedIn" ? "Professional profile" : "Visual portfolio"}</p>
                    <p className="font-display text-3xl font-bold tracking-tight transition-colors group-hover:text-accent">{s.label}</p>
                    <p className="mt-1 break-all text-sm text-muted">{s.href.replace("https://www.", "")}</p>
                  </div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full shadow-[inset_0_0_0_1px_var(--line)] transition-all group-hover:rotate-45 group-hover:bg-ink group-hover:text-bg">
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
            <li className="reveal flex items-center gap-3 px-2 pt-2 text-muted" style={{ "--d": 3 } as React.CSSProperties}>
              <MapPin size={18} aria-hidden="true" /> Based in {site.location}, working with teams remotely.
            </li>
          </ul>

          <aside className="reveal lg:col-span-5" style={{ "--d": 2 } as React.CSSProperties}>
            <div className="rounded-[1.75rem] bg-bg-2 p-8">
              <h2 className="display-3">Helpful to include</h2>
              <p className="mt-3 text-ink-2">A short note covering these points makes the first conversation much more useful.</p>
              <ul className="check-list mt-4">
                {brief.map((b) => (
                  <li key={b} className="text-ink-2">{b}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
