# Muhammad Uzair Majeed, Product Designer Portfolio

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Three.js (hero ring only) · Lucide icons.
The hero ring is real 3D in WebGL (`src/lib/ring3d.ts`), loaded lazily after first paint. A CSS 3D version shows first and stays for reduced motion or devices without WebGL. All other motion is CSS plus a small set of DOM behaviours (`src/lib/behaviors.ts`).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint
npm run typecheck
```

Deploys to Vercel as-is. For a plain static HTML export (any host): `STATIC_EXPORT=1 npm run build`, output goes to `out/`.

## Before going live

1. **Email.** Set `email` in `src/content/site.ts`. It then appears in the contact CTA, contact page (with a copy button) and footer. Until then, the main CTA points to LinkedIn.
2. **Project images.** Put real files in `public/projects/<slug>/` and add the paths in `src/content/projects.ts`, e.g.
   ```ts
   images: {
     hero: "/projects/cadnz/hero.jpg",
     flows: "/projects/cadnz/flows.jpg",
     wireframes: "/projects/cadnz/wireframes.jpg",
     system: "/projects/cadnz/design-system.jpg",
     screens: "/projects/cadnz/final-ui.jpg",
   }
   ```
   Every empty slot shows a labelled placeholder with the expected file path, never a fake screenshot.
   Recommended sizes: hero 2400×1200, others 2000×1500.
3. **Case study copy.** The overview, challenge, approach and feature text for each project is a starting draft written from each project's domain. Replace it with the real details of your work.
4. **Outcomes.** Add `outcomes: ["..."]` to a project only for results you can verify. The section stays hidden otherwise.
5. **Experience.** `experience` in `src/content/site.ts` comes from your Framer About page. Add earlier roles so the timeline matches your ~5 years.
6. **Domain.** Update `url` in `src/content/site.ts` (used for SEO, sitemap and Open Graph).
7. **Availability badge.** Set `available: true` in `site.ts` only when you are open to work.

## Structure

```
src/
  app/                 routes: /, /work, /work/[slug], /services, /about, /contact, 404
                       plus opengraph-image, sitemap, robots, icon
  components/
    hero/              Hero + HeroStage (CSS 3D composition)
    layout/            Header (desktop nav + mobile overlay), Footer, ThemeToggle, ThemeScript, Behaviors
    sections/          Selected work, services preview, about, process, contact CTA, marquee
    services/          ServiceArt (unique visual per service)
    work/              WorkCard, WorkIndex (industry filter)
    ui/                ButtonLink, SectionHeading, PageHero, ProjectMedia, Words, CopyEmail
  content/             site.ts, projects.ts, services.ts  (all copy lives here)
  lib/behaviors.ts     reveal on scroll, magnetic buttons, hero parallax, scroll progress
```

## Design system

- Type: Plus Jakarta Sans (display), Geist (text), Geist Mono (canvas labels). Self-hosted via Fontsource.
- Light: warm paper `#f4f1ea`, ink `#15130f`. Dark: graphite `#0c0c0d`, warm white `#f3f0ea`.
- Accent: ember `#f2541b`, with iris `#6d5df6` and peach `#ffb59a` for gradients.
- Tokens are CSS variables in `src/app/globals.css`, exposed to Tailwind (`bg-surface`, `text-muted`, `bg-accent`...).
- Theme: saved in `localStorage`, follows the system on a first visit, applied before paint (no flicker).
- Motion respects `prefers-reduced-motion`.

## Hero interactions

- One 3D object: a ring of 36 thick, rounded chrome blades with clearcoat and iridescence under studio lights (`src/lib/ring3d.ts`).
- The ring turns slowly and the blades twist in a travelling wave.
- The ring tilts towards the pointer (mouse and touch drag). Click it to spin it further.
- A name tag ("Uzair") follows the cursor across the whole site on desktop. It is hidden on touch devices and over form fields. Change the text in `src/app/layout.tsx`.
- Under reduced motion the CSS ring is shown, standing still.
- Tweak blade count, size, colours, material and lights at the top of `src/lib/ring3d.ts`.
