import { process } from "@/content/services";

export function Process({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "py-20" : "section"} aria-labelledby="process-title">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow reveal">Process</p>
            <h2 id="process-title" className="display-2 reveal mt-4">From first question to final handoff.</h2>
          </div>
          <p className="reveal text-ink-2 md:col-span-5">
            A clear, repeatable process keeps projects focused. Every stage has a purpose and a deliverable your team can use.
          </p>
        </div>

        <ol className="process relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          <span className="process-line hidden lg:block" aria-hidden="true" />
          {process.map((step, i) => (
            <li key={step.title} className="step reveal relative" style={{ "--d": i } as React.CSSProperties}>
              <span className="step-dot">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 font-display text-xl font-bold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-[0.95rem] text-ink-2">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
