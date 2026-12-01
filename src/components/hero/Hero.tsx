import { Fragment } from "react";
import { ArrowDown } from "lucide-react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroStage } from "./HeroStage";

const lines = [["Product", "Designer"], ["crafting", "meaningful"], ["digital", "experiences."]];

export function Hero() {
  let i = 0;
  return (
    <section className="hero" data-hero aria-labelledby="hero-title">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="hero-aura" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="eyebrow reveal">
            {site.name} · {site.location}
          </p>

          <h1 id="hero-title" className="hero-title words mt-7">
            <span className="sr-only">Product Designer crafting meaningful digital experiences.</span>
            <span aria-hidden="true">
              {lines.map((line, li) => (
                <span key={li} className="line">
                  {line.map((w, wi) => {
                    const idx = i++;
                    return (
                      <Fragment key={w}>
                        <span className="w">
                          {w === "meaningful" ? (
                            <span style={{ "--i": idx } as React.CSSProperties} className="underline-swoosh">
                              {w}
                              <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                                <path d="M3 14 C 70 4, 160 2, 297 10" />
                              </svg>
                            </span>
                          ) : (
                            <span style={{ "--i": idx } as React.CSSProperties}>{w}</span>
                          )}
                        </span>
                        {wi < line.length - 1 ? " " : ""}
                      </Fragment>
                    );
                  })}{" "}
                </span>
              ))}
            </span>
          </h1>

          <p className="lede reveal mt-8" style={{ "--d": 3 } as React.CSSProperties}>
            I design web and mobile products across fintech, healthcare, logistics and sports tech, taking ideas from
            discovery and UX strategy all the way to polished UI and developer handoff.
          </p>

          <div className="reveal mt-10 flex flex-wrap gap-3" style={{ "--d": 4 } as React.CSSProperties}>
            <ButtonLink href="/work">Explore My Work</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              Let&apos;s Talk
            </ButtonLink>
          </div>

          <dl className="hero-meta reveal mt-12 border-t border-line pt-6" style={{ "--d": 5 } as React.CSSProperties}>
            <div>
              <dt>Experience</dt>
              <dd>~{site.yearsOfExperience} years</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Product &amp; UX strategy</dd>
            </div>
            <div>
              <dt>Platforms</dt>
              <dd>Web · Mobile · SaaS</dd>
            </div>
            {site.available && (
              <div>
                <dt>Status</dt>
                <dd className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
                  </span>
                  Open to projects
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[440px] sm:max-w-[520px] lg:col-span-5 lg:-mr-[3vw] lg:max-w-none">
          <HeroStage />
          <p className="mt-2 text-center text-xs text-muted">Move your cursor around. Click the ring to spin it.</p>
        </div>
      </div>

      <a
        href="#selected-work"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full px-3 py-2 text-xs text-muted transition-colors hover:text-ink md:flex"
      >
        <ArrowDown size={14} className="animate-bounce" aria-hidden="true" /> Scroll to selected work
      </a>
    </section>
  );
}
