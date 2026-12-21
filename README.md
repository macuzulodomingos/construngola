# Constungola

Website for Constungola, a general building company in Angola: houses, residential buildings, offices and renovations.
The site is in Angolan Portuguese; this README and the code are in English.

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · three.js

## Run it

Needs Node.js 20 or later.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint
```

### Environment

| Variable | What it is for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live address, for example `https://constungola.com`. Share previews use it to build absolute image links. |

Put it in `.env.local` locally (git ignores `.env*` files) and in your host's settings in production.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: 3D hero, services, about, why us, how we build, projects, clients, areas, blog, questions, booking |
| `/servicos`, `/servicos/[slug]` | Services, and one page per service with its related projects |
| `/projectos`, `/projectos/[slug]` | Projects, each with a before and after slider |
| `/sobre` | About the company |
| `/zonas` | The provinces we build in, on a map of Angola |
| `/blog`, `/blog/[slug]` | Articles |
| `/contacto` | Contact and booking form |

## Where things are

| Path | What it is |
| --- | --- |
| `app/layout.tsx` | Fonts (Archivo, Figtree, IBM Plex Mono via `next/font`), nav, footer, default title and share preview |
| `app/page.tsx` | The home page: puts the sections in order |
| `app/globals.css` | Tailwind theme tokens (colours, fonts), section tones and every animation |
| `lib/content/` | **All the content**: services, projects, posts, areas, testimonials, nav links. Edit these files to change the text |
| `lib/content/angola-map.ts` | Generated province outlines for the map. Do not edit by hand |
| `components/Sections.tsx` | Home page sections: services, about, why us, projects, materials, clients, areas, blog, closing call |
| `components/Hero.tsx`, `lib/hero3d.ts` | The pinned scroll hero and its three.js scene |
| `lib/hero-gates.ts` | When the hero becomes a still photo (phones, portrait tablets, reduced motion) |
| `components/HowWeBuild.tsx` | Press and hold floor plan |
| `components/Testimonials.tsx` | Two rows of client messages that slide sideways; click one to read it in a dialog |
| `components/AreaMap.tsx` | Map of Angola linked to the list of areas |
| `components/Cards.tsx` | Service, project and post cards; project rows stack on scroll on the home page |
| `components/BeforeAfter.tsx` | Drag (or arrow keys) to compare two photos |
| `components/CountUp.tsx`, `components/BackgroundVideo.tsx` | Counting number; silent looping video that plays only on screen |
| `components/PageEffects.tsx` | Reveal on scroll, pausing animations off screen and in hidden tabs |
| `components/Faq.tsx`, `components/Visit.tsx` | Questions accordion and booking form |
| `public/assets/` | Images. `house.webp` is the cutout the 3D scene uses. Sources in `public/assets/CREDITS.md` |

## Conventions

- **Language.** All visitor-facing text is Angolan Portuguese (`pt-AO`, pre-1990 spelling: *projecto*, *arquitecto*). Code and comments stay in English.
- **Motion.** Every animation respects `prefers-reduced-motion`, and ambient ones run only while their section is on screen (`.live-scope` / `.live`).
- **Section tones.** A section picks its colours with one class: `tone-paper`, `tone-white`, `tone-coal`, `tone-orange`, or none for navy.

## Before going live

- [ ] **Testimonials are samples.** `lib/content/testimonials.ts` holds placeholder quotes. Replace them with real ones, with the clients' permission.
- [ ] **Areas are samples.** `lib/content/areas.ts` lists four provinces. Each `name` must match a province in `angola-map.ts`, and each `city` a key of its `CITY_XY`.
- [ ] **The booking form sends nothing yet.** `components/Visit.tsx` only shows the thank-you message. Post the data to a route handler or a form service in `onSubmit`.
- [ ] **Set `NEXT_PUBLIC_SITE_URL`** on the host.

## Maintenance notes

- **Static gates must match.** The media query in `app/globals.css` and `HERO_GATES` in `lib/hero-gates.ts` must stay identical.
- **New house photo?** Replace `public/assets/house.webp` (transparent background), then adjust `CORNER_U` / `CORNER_V` in `lib/hero3d.ts` to where the front corner of the house meets the ground in the new image.
- **Map data.** `lib/content/angola-map.ts` was generated from the geoBoundaries ADM1 outlines of Angola (simplified, projected for a 1000-unit-wide SVG). To add a city pin, add its coordinates to `CITY_XY` in the same projection, or regenerate the file.

## Credits

- Photos: Unsplash, listed in `public/assets/CREDITS.md`.
- Province boundaries: [geoBoundaries](https://www.geoboundaries.org), CC BY 4.0.
