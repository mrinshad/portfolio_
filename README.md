# mrinshad.site

Personal portfolio of **Mohammed Rinshad P.**: co-founder, full-stack engineer and technical lead at Byten.

A cinematic, dark, single-page portfolio with spring-style motion, smooth scrolling and a giant type-driven hero.

![Share preview](app/opengraph-image.png)

## Stack

- [Next.js 16](https://nextjs.org) (App Router, **static export**) + React 19
- [Tailwind CSS v4](https://tailwindcss.com)
- [Lenis](https://lenis.darkroom.engineering) smooth scroll
- `next/font`: Anton (display) and Onest (body)
- `next/image` with a custom loader: responsive WebP sizes generated at build time
- No CMS and no UI library. Motion is hand-rolled with CSS transitions, `IntersectionObserver` and a tiny spring.

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static export → ./out
npm run preview   # build + serve ./out on the Cloudflare runtime (wrangler dev)
npm run deploy    # build + deploy to Cloudflare Workers
npm run lint
```

Requires Node.js 20+.

## Editing content

**All copy, links, stats and image paths live in one file: [`content/site.ts`](content/site.ts).**
You don't need to touch the components to update the site.

| What | Where in `content/site.ts` |
|---|---|
| Name, roles, hero tagline/blurb | `heroName`, `hero` |
| Page title, description, keywords, domain | `meta` |
| Marquee words | `marquee` |
| Verse under the marquee | `verse` |
| Story + principles | `story` |
| Projects (Ventures) | `ventures.items` |
| Stats | `impact.stats` |
| Work history + education | `experience` |
| Testimonials | `voices.items` (1 item = full-width quote; 2+ = selectable list) |
| Email, socials, footer | `contact` |

Lines marked `// DRAFT` are placeholder copy to rewrite.

## Assets

Images served by the site live in `public/assets/`:

| Folder | Purpose | Format |
|---|---|---|
| `hero/` | Hero portrait: **transparent** cut-out, 3:2 landscape, subject centred and cut off at the bottom | WebP with alpha |
| `ventures/` | Project cards, 16:11 (1600×1100) | WebP |
| `voices/` | Testimonial images, 4:5 (960×1200) | WebP |

- **Compression:** `scripts/optimize-images.mjs` runs automatically before `dev` and `build`. It writes resized WebP copies (256–2560px) of everything in `public/assets/` to `public/_img/`, which is generated and git-ignored. `lib/image-loader.ts` makes `next/image` pick the right width for each device, so a phone downloads about 7 KB per project card.
- The hero video slot (`hero.video`) is optional. It needs a **transparent** video: VP9-alpha `.webm` plus HEVC-alpha `.mov` for Safari. A normal `.mp4` shows a box behind you.
- `design-assets/` holds source files that aren't deployed: the original portrait and full screenshot galleries for each project, kept for future case-study pages.

## SEO

- Metadata, Open Graph and Twitter cards are set in `app/layout.tsx`.
- Share image: `app/opengraph-image.png` / `app/twitter-image.png` (1200×630).
- `app/robots.ts`, `app/sitemap.ts` and `app/manifest.ts` are generated at build time.
- `components/JsonLd.tsx` adds schema.org `Person` and `WebSite` structured data.
- Icons: `app/icon.svg` and `app/apple-icon.png`.

After changing content, bump `LAST_UPDATED` in `app/sitemap.ts`.

## Project structure

```
app/            layout, page, global styles, SEO routes, icons, share images
components/     Hero, SiteNav, Preloader, Sections (Verse, Story, Ventures, Impact, Experience, Voices, Contact),
                LiquidImage (hover distortion), RevealText / Reveal (scroll reveals), SmoothScroll
content/        site.ts: all site content
lib/motion.ts   Lenis control, in-view hook, spring helper
public/assets/  images served by the site
design-assets/  source files, not deployed
```

## Motion and accessibility

- Layout is rem-based and scales with the viewport. Above 1920px the root font size scales up, damped.
- Respects `prefers-reduced-motion`: the preloader, marquee and reveal animations are skipped.
- Hover effects (liquid distortion and colour reveal) only run on devices that support hover and are wider than 768px.

## Deploy (Cloudflare Workers)

The site is a fully static export (`out/`) served by [Workers static assets](https://developers.cloudflare.com/workers/static-assets/), configured in [`wrangler.jsonc`](wrangler.jsonc). There's no server code.

**Workers Builds (Git integration)**: Workers & Pages → Create → Import a repository:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Node version | 20+ (set env var `NODE_VERSION=22` if needed) |

**From your machine:** `npx wrangler login`, then `npm run deploy`.

- `public/_headers` sets caching (immutable `/_next/static`, 30 days for images) and security headers.
- Unknown URLs serve the custom 404 page.
- Canonical domain: `content/site.ts` → `meta.url` (`https://www.mrinshad.site`). Add the custom domain under the Worker → Settings → Domains & Routes.

## Credits

Design inspired by the "Marcus Vane" template from [getlayers.ai](https://www.getlayers.ai/templates?layer=marcus-vane), rebuilt from scratch in Next.js.
