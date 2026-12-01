import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-3">
              <span className="logo-mark" aria-hidden="true">{site.initials}</span>
              <span className="font-display text-lg font-bold tracking-tight">{site.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-muted">
              {site.roleLong} based in {site.location}. Designing clear, considered web and mobile products.
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="mb-3 text-sm text-muted">Pages</p>
            <ul className="grid grid-cols-2 gap-y-2 md:grid-cols-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-arrow">{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="mb-3 text-sm text-muted">Connect</p>
            <ul className="space-y-2">
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className="link-arrow">{site.email}</a>
                </li>
              )}
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="link-arrow">
                    {s.label} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-3 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>Designed and built with care in {site.location.split(",")[0]}.</p>
        </div>
      </div>
      <div className="footer-big pointer-events-none -mb-[0.12em] select-none text-center" aria-hidden="true">
        Uzair Majeed
      </div>
    </footer>
  );
}
