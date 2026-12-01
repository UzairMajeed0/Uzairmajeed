import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ServiceArt } from "@/components/services/ServiceArt";

export function ServicesPreview() {
  return (
    <section className="section bg-bg-2" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Services"
          title={<span id="services-title">Product design first. Everything around it, done with the same care.</span>}
          action={<ButtonLink href="/services">Explore Services</ButtonLink>}
        />
        <ul className="mt-16 md:mt-20">
          {services.map((s, i) => (
            <li key={s.id} className="svc-row reveal isolate" style={{ "--d": i % 3 } as React.CSSProperties}>
              <Link href={`/services#${s.id}`} className="group grid items-center gap-4 px-2 py-7 md:grid-cols-12 md:gap-8 md:px-4">
                <span className="font-mono text-sm text-muted md:col-span-1">{s.number}</span>
                <h3 className="display-3 transition-colors group-hover:text-accent md:col-span-5">{s.title}</h3>
                <p className="text-ink-2 md:col-span-4">{s.short}</p>
                <div className="hidden items-center justify-end gap-6 md:col-span-2 md:flex">
                  <ServiceArt kind={s.visual} className="!w-28 opacity-80 transition-opacity group-hover:opacity-100" />
                  <ArrowUpRight className="shrink-0 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
