# 0xPortfolio

Personal portfolio of Abdul Maruf — offensive security student and bug hunter.

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and TypeScript.
Every route is statically rendered, so it deploys to any Node host, Vercel or Cloudflare as-is.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run typecheck
```

## Edit the content

Almost everything on the page lives in one typed file:

- `src/content/site.ts` — name, links, hero copy, projects, stack, journey, certifications, labs, contact text.
  Section order and the nav are derived from `sectionOrder` at the top of that file.

Assets:

- `public/images/portrait.*` and `public/images/portrait-b.*` — the two hero frames (cross-fade on hover).
- `public/images/candid.*` — the wide photo in the quote band.
- `public/Abdul-Maruf-Khan-Resume.pdf` — the résumé linked from the header and footer.
- `src/app/opengraph-image.png` — the social share card (1200×630).

## Design system

- Colours and fonts are tokens in `src/app/globals.css` (`@theme`), mapped onto Tailwind's default
  stone and orange scales. One accent colour, used sparingly.
- Type: Instrument Sans (body and headings), Instrument Serif italic (emphasis and the pull quote),
  Geist Mono (indices, labels, metadata).
- Motion: entrance reveals are CSS transitions gated behind an `html.js` class, so the page is fully
  readable without JavaScript and stays still under `prefers-reduced-motion`. Titles reveal word by word
  (`Reveal words` + `Words` in `src/components/section.tsx`).
- Scroll: a progress hairline under the header (CSS scroll-driven animation, no JS) and a scroll-spy
  that marks the current section in the nav (`src/components/site-header.tsx`). Photos drift with a
  transform-only parallax on desktop pointers (`src/components/parallax.tsx`).
- Layout primitives: `src/components/section.tsx` (`Section`, `SectionHeading`) and
  `src/components/container.tsx`.

## Structure

```
src/
  app/            layout, page, global styles, icon, robots, sitemap, share image
  components/     header, footer, reveal, parallax, buttons, icons, project diagrams
    sections/     one file per page section (work, about, stack, journey, certificates, labs, contact)
  content/        site.ts — all copy and data
  lib/            cn() class helper
```
