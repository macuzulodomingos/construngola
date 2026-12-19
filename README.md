# Constungola

Next.js (App Router) + React + TypeScript + Tailwind CSS v4 + three.js.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the live address (for example `https://constungola.com`) so share previews get absolute image links.

## Where things are

| Path | What it is |
| --- | --- |
| `app/layout.tsx` | Fonts (Archivo, Figtree, IBM Plex Mono via `next/font`), page title, share preview |
| `app/page.tsx` | The page: puts the sections in order |
| `app/globals.css` | Tailwind theme tokens (colors, fonts) and the animated component styles |
| `components/Hero.tsx` | The pinned scroll hero: captions, loader, and loading the 3D scene |
| `lib/hero3d.ts` | The three.js scene: the house photo projected onto a 3D shape, camera path, line drawing, lights |
| `lib/hero-gates.ts` | When the hero becomes a still photo (phones, portrait tablets, reduced motion) |
| `components/HowWeBuild.tsx` | Press and hold floor plan |
| `components/Faq.tsx`, `components/Visit.tsx` | Questions accordion and booking form |
| `components/Sections.tsx` | Promise, Casa da Serra, Materials, Owners, Footer |
| `public/assets/` | Images. `house.webp` is the cutout the 3D scene uses |

## Language

All visitor-facing text is Angolan Portuguese (`pt-AO`, pre-1990 spelling: *projecto*, *arquitecto*), written directly in the components. Code and comments stay in English.

## Things to finish

- **The booking form sends nothing yet.** `components/Visit.tsx` only shows the thank-you message. Post the data to a route handler or a form service in `onSubmit`.
- **Static gates must match.** The media query in `app/globals.css` and `HERO_GATES` in `lib/hero-gates.ts` must stay identical.
- **New house photo?** Replace `public/assets/house.webp` (transparent background), then adjust `CORNER_U` / `CORNER_V` in `lib/hero3d.ts` to where the front corner of the house meets the ground in the new image.
