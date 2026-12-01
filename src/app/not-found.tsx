import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="container-x relative grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="eyebrow">Error 404</p>
          <h1 className="display-2 mt-5">This frame isn&apos;t in the file.</h1>
          <p className="lede mt-5">The page you are looking for was moved, renamed or never existed. Let&apos;s get you back to something real.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/">Back home</ButtonLink>
            <ButtonLink href="/work" variant="ghost">See the work</ButtonLink>
          </div>
        </div>
        <div className="relative" aria-hidden="true">
          <div className="nf-num select-none text-center">
            4<span className="relative inline-block w-[0.62em]">
              <span className="absolute inset-x-[2%] bottom-[6%] top-[8%] rounded-full bg-[radial-gradient(circle_at_30%_26%,#fff_0,var(--peach)_25%,var(--accent)_55%,color-mix(in_oklab,var(--iris)_70%,#000)_100%)] shadow-[0_40px_80px_-40px_var(--accent)]" />
              <span className="invisible">0</span>
            </span>4
          </div>
          <div className="absolute left-1/2 top-[8%] -translate-x-1/2 rounded bg-iris px-2 py-0.5 font-mono text-[11px] text-white">Missing frame</div>
        </div>
      </div>
    </section>
  );
}
