import { industries, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function AboutSection() {
  return (
    <section className="section" aria-labelledby="about-title">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow reveal">About</p>
          <div className="reveal relative mt-8 aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] bg-bg-2" style={{ "--d": 1 } as React.CSSProperties}>
            {/* Abstract portrait card. Swap for a real photo at /public/uzair.jpg if you want one. */}
            <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_70%_20%,var(--accent-soft),transparent_70%),radial-gradient(60%_50%_at_10%_90%,color-mix(in_oklab,var(--iris)_18%,transparent),transparent_70%)]" />
            <div className="absolute inset-x-8 top-8 flex items-center justify-between text-sm text-muted">
              <span className="font-mono">{site.initials}</span>
              <span>{site.location}</span>
            </div>
            <div className="absolute inset-x-8 bottom-8">
              <p className="font-display text-[clamp(4.5rem,10vw,7.5rem)] font-extrabold leading-[0.8] tracking-[-0.06em]">
                {site.yearsOfExperience}
                <span className="text-accent">+</span>
              </p>
              <p className="mt-3 max-w-[18ch] text-ink-2">years designing digital products</p>
            </div>
            <div className="absolute right-[12%] top-[26%] h-[28%] aspect-square rounded-full bg-[radial-gradient(circle_at_30%_28%,#fff,var(--peach)_30%,var(--accent)_70%)] shadow-[0_30px_60px_-30px_var(--accent)]" />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-14">
          <h2 id="about-title" className="display-2 reveal">
            I design products that make complex things feel simple.
          </h2>
          <div className="reveal mt-8 space-y-5 text-[1.075rem] text-ink-2" style={{ "--d": 1 } as React.CSSProperties}>
            <p>
              I&apos;m {site.name}, a product designer with about {site.yearsOfExperience} years of experience designing
              web and mobile products. My work spans banking and enterprise finance, healthcare, logistics, sports
              technology, automotive and restaurants.
            </p>
            <p>
              I work across the full product journey: understanding the problem, shaping UX strategy and user flows,
              exploring with wireframes, then crafting high-fidelity UI and handing it off cleanly to developers.
            </p>
            <p>
              My approach is simple. Start with the real problem, design for the people using the product every day, and
              keep the interface calm enough that the important things stand out.
            </p>
          </div>

          <ul className="reveal mt-10 flex flex-wrap gap-2" style={{ "--d": 2 } as React.CSSProperties} aria-label="Industries">
            {industries.map((i) => (
              <li key={i} className="tag">{i}</li>
            ))}
          </ul>

          <div className="reveal mt-10" style={{ "--d": 3 } as React.CSSProperties}>
            <ButtonLink href="/about" variant="ghost">More about me</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
