/**
 * Small, dependency-free DOM behaviours driven by data attributes.
 * Motion is CSS-first; this file only feeds CSS variables and toggles classes.
 * Every initialiser returns a cleanup function.
 */

import type { Ring3D } from "./ring3d";

type Cleanup = () => void;

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fade/slide elements in when they enter the viewport. */
export function initReveal(root: ParentNode = document): Cleanup {
  const els = Array.from(root.querySelectorAll<HTMLElement>(".reveal, .reveal-mask, .words, .process"));
  if (!("IntersectionObserver" in window) || reducedMotion()) {
    els.forEach((el) => el.classList.add("is-in"));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/** Buttons that lean towards the pointer. */
export function initMagnetic(root: ParentNode = document): Cleanup {
  if (reducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const els = Array.from(root.querySelectorAll<HTMLElement>("[data-magnetic]"));
  const offs: Cleanup[] = [];
  els.forEach((el) => {
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.3;
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    const leave = () => (el.style.transform = "");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    offs.push(() => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    });
  });
  return () => offs.forEach((f) => f());
}

/** Page scroll progress bar and header state. */
export function initScrollUI(): Cleanup {
  const bar = document.querySelector<HTMLElement>(".scroll-progress");
  const header = document.querySelector<HTMLElement>(".site-header");
  let raf = 0;
  const update = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    bar?.style.setProperty("--progress", p.toFixed(4));
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    cancelAnimationFrame(raf);
  };
}

/** Name tag that trails the real cursor across the site (mouse only). */
export function initNameCursor(): Cleanup {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const el = document.querySelector<HTMLElement>("[data-name-cursor]");
  if (!el) return () => {};
  const rm = reducedMotion();
  let tx = -100, ty = -100, x = -100, y = -100, raf = 0;
  const tick = () => {
    x += (tx - x) * (rm ? 1 : 0.22);
    y += (ty - y) * (rm ? 1 : 0.22);
    el.style.setProperty("--x", `${x.toFixed(1)}px`);
    el.style.setProperty("--y", `${y.toFixed(1)}px`);
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    tx = e.clientX;
    ty = e.clientY;
    if (!el.classList.contains("is-on")) {
      x = tx;
      y = ty;
    }
    const t = e.target as HTMLElement;
    const overField = !!t.closest?.("input, textarea, select, [contenteditable]");
    el.classList.toggle("is-on", !overField);
    el.classList.toggle("is-link", !!t.closest?.("a, button, [role=button]"));
    if (!raf) raf = requestAnimationFrame(tick);
  };
  const hide = () => el.classList.remove("is-on");
  const out = (e: MouseEvent) => {
    if (!e.relatedTarget) hide();
  };
  document.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("mouseout", out);
  window.addEventListener("blur", hide);
  return () => {
    document.removeEventListener("pointermove", move);
    document.removeEventListener("mouseout", out);
    window.removeEventListener("blur", hide);
    cancelAnimationFrame(raf);
  };
}

/** Hero: 3D object that tilts towards the pointer and spins on click. */
export function initHero(root: ParentNode = document): Cleanup {
  const stage = root.querySelector<HTMLElement>("[data-stage]");
  if (!stage) return () => {};
  const hero = stage.closest<HTMLElement>("[data-hero]") ?? stage;
  const offs: Cleanup[] = [];
  const on = (el: EventTarget, type: string, fn: EventListener, opts?: AddEventListenerOptions) => {
    el.addEventListener(type, fn, opts);
    offs.push(() => el.removeEventListener(type, fn, opts));
  };

  const cube = stage.querySelector<HTMLElement>("[data-object]");
  const spinner = cube?.querySelector<HTMLElement>(".object-spin");
  if (cube && spinner) {
    let spin = 0;
    const turn = () => {
      spin += 120;
      spinner.style.setProperty("--spin", `${spin}deg`);
    };
    on(cube, "click", turn);
    on(cube, "keydown", ((e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        turn();
      }
    }) as EventListener);
  }

  if (reducedMotion()) return () => offs.forEach((f) => f());

  // Real 3D ring (lazy). The CSS ring keeps working until it is ready.
  const canvas = stage.querySelector<HTMLCanvasElement>("[data-ring3d]");
  let ring3d: Ring3D | null = null;
  let disposed = false;
  if (canvas) {
    import("./ring3d").then(({ createRing3D }) => {
      if (disposed) return;
      ring3d = createRing3D(canvas);
    });
    const spin3d = () => ring3d?.spin();
    on(canvas, "click", spin3d);
    on(canvas, "keydown", ((e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        spin3d();
      }
    }) as EventListener);
  }

  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  const tick = () => {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    stage.style.setProperty("--mx", cx.toFixed(3));
    stage.style.setProperty("--my", cy.toFixed(3));
    raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(tick) : 0;
  };
  const onMove = ((e: PointerEvent) => {
    const s = stage.getBoundingClientRect();
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    tx = clamp((e.clientX - (s.left + s.width / 2)) / (s.width / 2));
    ty = clamp((e.clientY - (s.top + s.height / 2)) / (s.height / 2));
    ring3d?.setPointer(tx, ty);
    stage.classList.add("is-tracking");
    if (!raf) raf = requestAnimationFrame(tick);
  }) as EventListener;
  const onLeave = () => {
    tx = 0;
    ty = 0;
    ring3d?.setPointer(0, 0);
    stage.classList.remove("is-tracking");
    if (!raf) raf = requestAnimationFrame(tick);
  };
  on(hero, "pointermove", onMove, { passive: true });
  on(hero, "pointerleave", onLeave);
  on(hero, "pointercancel", onLeave);

  let sraf = 0;
  on(window, "scroll", () => {
    if (sraf) return;
    sraf = requestAnimationFrame(() => {
      sraf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight || 1)));
      stage.style.setProperty("--sy", (p * 10).toFixed(3));
      ring3d?.setScroll(p);
    });
  }, { passive: true });

  return () => {
    disposed = true;
    ring3d?.destroy();
    offs.forEach((f) => f());
    cancelAnimationFrame(raf);
    cancelAnimationFrame(sraf);
  };
}

/** Everything a page needs. */
export function initPage(root: ParentNode = document): Cleanup {
  const cleanups = [initReveal(root), initMagnetic(root), initHero(root)];
  return () => cleanups.forEach((c) => c());
}
