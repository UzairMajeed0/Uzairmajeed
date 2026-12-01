import { Words } from "./Words";

type Props = { eyebrow: string; title: string; intro?: React.ReactNode; children?: React.ReactNode };

export function PageHero({ eyebrow, title, intro, children }: Props) {
  return (
    <section className="relative overflow-hidden pb-14 pt-36 md:pb-20 md:pt-48">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <p className="eyebrow reveal">{eyebrow}</p>
        <Words as="h1" text={title} className="display-1 mt-5 block max-w-5xl" />
        {intro && (
          <p className="lede reveal mt-7" style={{ "--d": 3 } as React.CSSProperties}>
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
