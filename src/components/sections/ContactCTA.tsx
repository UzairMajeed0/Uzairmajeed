import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function ContactCTA({ title = "Have a product that needs clarity?" }: { title?: string }) {
  const linkedin = site.socials.find((s) => s.label === "LinkedIn");
  return (
    <section className="py-16 md:py-24" aria-labelledby="cta-title">
      <div className="container-x">
        <div className="cta-band reveal px-6 py-16 sm:px-12 md:px-16 md:py-24">
          <div className="cta-orb right-[-8%] top-[-30%] h-[70%] aspect-square bg-[radial-gradient(circle_at_30%_30%,#fff,var(--peach)_25%,var(--accent)_60%,transparent_72%)] opacity-90" aria-hidden="true" />
          <div className="cta-orb bottom-[-40%] left-[30%] h-[60%] aspect-square bg-[radial-gradient(circle,color-mix(in_oklab,var(--iris)_70%,transparent),transparent_70%)] opacity-60" aria-hidden="true" />
          <div className="relative max-w-3xl">
            <p className="text-sm opacity-70">Let&apos;s talk</p>
            <h2 id="cta-title" className="display-1 mt-4" style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)" }}>
              {title}
            </h2>
            <p className="lede mt-6">
              Tell me about your product, your users and what you are trying to achieve. I&apos;ll get back to you with
              thoughts on how we can work together.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              {site.email ? (
                <ButtonLink href={`mailto:${site.email}`}>{site.email}</ButtonLink>
              ) : (
                linkedin && <ButtonLink href={linkedin.href}>Message me on LinkedIn</ButtonLink>
              )}
              <ButtonLink href="/contact" variant="ghost">Contact options</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
