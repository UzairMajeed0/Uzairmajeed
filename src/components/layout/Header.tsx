"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Close after navigation (state adjusted during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock scroll, handle Escape, trap focus while the menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !menuRef.current) return;
      const items = [burgerRef.current, ...menuRef.current.querySelectorAll<HTMLElement>("a, button")].filter(Boolean) as HTMLElement[];
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        items[items.length - 1].focus();
      } else if (!e.shiftKey && i === items.length - 1) {
        e.preventDefault();
        items[0].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the overlay if the viewport grows to desktop size.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="container-x">
          <div className="bar">
            <Link href="/" className="flex items-center gap-3 rounded-full" aria-label={`${site.name}, home`}>
              <span className="logo-mark" aria-hidden="true">{site.initials}</span>
              <span className="hidden font-display text-[0.95rem] font-bold tracking-tight sm:inline">{site.shortName}</span>
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="nav-link" aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle className="hidden sm:grid" />
              <Link href="/contact" className="btn btn-sm hidden sm:inline-flex" data-magnetic>
                Let&apos;s Talk
                <span className="btn-icon" aria-hidden="true"><ArrowUpRight size={14} /></span>
              </Link>
              <button
                ref={burgerRef}
                type="button"
                className="icon-btn burger lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                data-menu-toggle
                onClick={() => setOpen((v) => !v)}
              >
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className="mobile-menu lg:hidden"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
      >
        <nav aria-label="Mobile">
          <ul>
            {nav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="mm-link"
                  style={{ "--i": i } as React.CSSProperties}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  onClick={close}
                >
                  {item.label}
                  <small>0{i + 1}</small>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mm-foot mt-auto flex flex-col gap-6 pt-10">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-muted">Theme</span>
            <ThemeToggle />
          </div>
          <Link href="/contact" className="btn w-full" onClick={close}>
            Let&apos;s Talk
            <span className="btn-icon" aria-hidden="true"><ArrowUpRight size={14} /></span>
          </Link>
          <div className="flex gap-5 text-sm">
            {site.socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="link-arrow">
                {s.label} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
