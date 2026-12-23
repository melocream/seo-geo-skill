---
name: seo-geo-full
description: Use when adding an SEO + GEO (Generative Engine Optimization) foundation to any website whose code you can edit — plain HTML, Next.js, React/Vite, Astro, Nuxt, SvelteKit, Hugo/Jekyll, WordPress/PHP and others. Detects the stack, then adds robots.txt (AI search vs training crawlers), sitemap.xml, meta/canonical/Open Graph, Organization/WebSite/FAQ JSON-LD and docs/GEO_GUIDE.md. Optimizes for classic search (Google/Bing/Naver) and AI answers (Google AI Overviews/AI Mode, Naver AI 브리핑, ChatGPT search, Perplexity, Claude). User then submits the sitemap to Google Search Console and Naver Search Advisor.
---

# SEO + GEO Full Foundation — Skill Workflow

When invoked, this skill installs an SEO + GEO foundation into **any site whose source you can edit**. Next.js App Router gets typed templates (Track A); every other stack gets the framework-agnostic files in `templates/static/` (Track B).

## Step 0 — Detect the stack (always first)

Look at the project files, then pick the track and say which one you chose.

| Signal in the repo | Stack | Track | Where things go |
|---|---|---|---|
| `next.config.*` + `app/` | Next.js App Router | **A** | `app/sitemap.ts`, `app/robots.ts`, layout metadata |
| `next.config.*` + `pages/` only | Next.js Pages Router | B | `public/robots.txt`, `public/sitemap.xml` (or `next-sitemap`), `<Head>` in `_app`/`_document` |
| `vite.config.*` + React/Vue SPA | Vite SPA | B | `public/robots.txt`, `public/sitemap.xml`, `index.html` head. **Warn:** client-only rendering — pre-render/SSG key pages so crawlers see the text |
| `astro.config.*` | Astro | B | `public/robots.txt`, official `@astrojs/sitemap` or `make-sitemap.mjs` on `dist/`, head in the base layout |
| `nuxt.config.*` | Nuxt | B | `public/robots.txt`, `@nuxtjs/sitemap` module or static file, `app.head`/`useHead` |
| `svelte.config.*` | SvelteKit | B | `static/robots.txt`, `static/sitemap.xml`, `<svelte:head>` in the root layout |
| `hugo.toml`/`config.toml` + `layouts/` | Hugo | B | sitemap is built in; add `static/robots.txt` and the head partial |
| `_config.yml` + `_layouts/` | Jekyll | B | `jekyll-sitemap` plugin, `robots.txt` at root, head include |
| `wp-content/` or `functions.php` | WordPress / PHP | B | core sitemap is `/wp-sitemap.xml` (or an SEO plugin); head via theme `header.php`/`wp_head`; robots via file or plugin |
| only `.html` files | Plain HTML / static | B | files at the site root; run `make-sitemap.mjs` |
| anything else | — | B | same files; find the shared head/layout and the folder served at `/` |

If you can't edit the code (site builders like Wix/Imweb/Cafe24 without code access), stop and give the manual checklist from `docs/GEO_GUIDE.md` instead.

## Pre-flight (both tracks)

1. Find the **folder served at the site root** and the **shared head/layout** file
2. Check for an existing `robots.txt`, sitemap, JSON-LD, or SEO plugin — **extend, don't duplicate**
3. Multi-language? Plan hreflang for each locale

Ask user for:
- Company/site name
- Primary domain — **use the final URL after redirects** (usually the www version)
- Short description (one line)
- Contact email (phone optional)
- Office address — or "service-area / online only"
- Locales (default: just `ko` or `en` — ask)

## Track A — Next.js App Router

For Next.js 14+ App Router + TypeScript. Typed templates in `templates/app` and `templates/lib`.

### Step 1 — Copy core templates

| Skill file | Destination | Note |
|---|---|---|
| `templates/lib/schema.ts` | `lib/schema.ts` | Service/ItemList builders |
| `templates/lib/faq-schema.ts` | `lib/faq-schema.ts` | FAQPage builder |
| `templates/app/sitemap.ts` | `app/sitemap.ts` | Customize `pages` array |
| `templates/app/robots.ts` | `app/robots.ts` | Standard allow/disallow |
| `templates/docs/GEO_GUIDE.md` | `docs/GEO_GUIDE.md` | Reference |

### Step 2 — Customize sitemap.ts

In `app/sitemap.ts`, replace the `pages` array with the user's actual pages.

If the project has `lib/blog.ts` with `getAllPosts()`, keep the blog post iteration. Otherwise remove that block.

If the project is not i18n, remove the locale loop and use a flat structure.

### Step 3 — Add Organization JSON-LD to layout

Open the root layout (`app/layout.tsx` or `app/[locale]/layout.tsx`) and inject the JSON-LD from `templates/app/[locale]/layout.tsx.example`, replacing:
- `Hypemarc` → user's company name
- Domain in `@id` and `url` → user's domain
- `description` → user's tagline
- ContactPoint email/phone → user's
- PostalAddress → user's (or remove if service-area business)

### Step 4 — Add metadata to root layout

If the layout doesn't have `generateMetadata`, create one with:
- title template
- description
- openGraph
- alternates (canonical + hreflang)
- robots (index: true, follow: true)

See `templates/app/[locale]/layout.tsx.example` for the full pattern.

### Step 5 — Add env vars to `.env.example`

```
NEXT_PUBLIC_SITE_URL=https://www.example.com
```

### Step 6 — Verify build

```bash
npm run build
```

Check that `sitemap.xml` and `robots.txt` are listed in the route output.


## Track B — Any other stack (HTML, Vite, Astro, Nuxt, SvelteKit, Hugo, Jekyll, WordPress…)

### B1 — robots.txt
Copy `templates/static/robots.txt` to the folder served at `/` (see Step 0 table). Replace the domain. Keep AI **search** bots allowed; training-bot blocks are optional and commented. If a robots.txt exists, merge — don't overwrite rules the user added.

### B2 — sitemap.xml
- Framework has an official sitemap generator (Astro `@astrojs/sitemap`, Nuxt `@nuxtjs/sitemap`, Jekyll `jekyll-sitemap`, Hugo built-in, WordPress core) → use it.
- Otherwise build the static output and run:
  `node templates/static/make-sitemap.mjs <built-folder> https://www.example.com > <built-folder>/sitemap.xml`
  (add it to the build script so it stays fresh). Remove pages that shouldn't be indexed.

### B3 — Head tags + JSON-LD
Merge `templates/static/head-seo.html` into the shared head/layout:
- per-page `<title>`, description, canonical, Open Graph (use the framework's head API where it has one — `useHead`, `<svelte:head>`, Hugo partial, `wp_head`)
- Organization + WebSite JSON-LD on the home page (or every page) with the user's real info

### B4 — FAQ / per-page schema (when asked)
Use `templates/static/faq-section.html`: render the FAQ on the page first, then mark up the **same** text.

### B5 — GEO guide
Copy `templates/docs/GEO_GUIDE.md` to `docs/GEO_GUIDE.md`.

### B6 — Verify
Build/serve locally and open `/robots.txt` and `/sitemap.xml` in the browser; view page source to confirm the head tags and JSON-LD are in the **server-delivered HTML** (not only after JavaScript runs).

## Final step — Report (both tracks)

> Done. SEO + GEO foundation installed:
>
> - Stack: <detected stack> (Track A or B)
> - robots.txt (AI search bots allowed, training-bot opt-out noted) + sitemap.xml
> - Head: title/description/canonical/Open Graph + Organization/WebSite JSON-LD
> - `docs/GEO_GUIDE.md` — strategy reference
>
> Next steps:
> 1. (Next.js) Add `NEXT_PUBLIC_SITE_URL=https://www.yoursite.com` to env
> 2. Deploy
> 3. Submit `https://www.yoursite.com/sitemap.xml` to:
>    - Google Search Console (Sitemaps tab)
>    - Naver Search Advisor (사이트맵 + RSS 제출, 주요 페이지 수집 요청) — Naver AI 브리핑 인용 후보가 되는 출발점
>    - Search Console → confirm the site is included in the generative AI setting (AI Overviews / AI Mode eligibility)
> 4. Validate any page at https://search.google.com/test/rich-results to confirm JSON-LD parses
>
> See `docs/GEO_GUIDE.md` for ongoing content patterns (Answer-first, citable stats, FAQPage on commercial pages).

## Common mistakes (update this list whenever a run goes wrong)

| Mistake | Why it hurts | Do instead |
|---|---|---|
| Client-only SPA: content and JSON-LD appear only after JavaScript runs | Crawlers may see an empty page | Pre-render/SSG key pages; check "view source" |
| Non-www domain in `@id`/`url` while the site redirects to www | Redirect loops, split canonical | Use the final www URL everywhere |
| Treating `llms.txt` as the GEO fix | Google Search ignores it; AI crawlers rarely fetch it | robots.txt + sitemap + answer-first content |
| Blocking all AI bots with one rule | Blocking `OAI-SearchBot`/`PerplexityBot` removes you from AI answers | Split search vs training bots (see `app/robots.ts`) |
| FAQ/Service JSON-LD for content not visible on the page | Markup must describe visible content; risk of manual action | Render the FAQ on the page, then mark it up |
| Rewriting or chunking pages "for AI" | Google explicitly says not to | Write for people, answer first |
| Submitting the sitemap to Google only | Korean users search Naver; AI 브리핑 cites only Naver-indexed docs | Also register in Naver Search Advisor (+ RSS) |
| Skipping Search Console's generative AI setting | Page can't appear in AI Overviews / AI Mode | Check it in the final step |

## Per-page schema additions (when user asks)

After the foundation is in, the user often wants to add schemas to specific pages. Use `lib/schema.ts` builders:

### Service page

```tsx
import { buildServiceSchema } from '@/lib/schema';

const schema = buildServiceSchema({
  path: '/consulting',
  name: 'Consulting Service',
  description: '...',
  serviceType: 'Consulting',
});
```

### List page (cases, products)

```tsx
import { buildItemListSchema } from '@/lib/schema';

const schema = buildItemListSchema({
  path: '/cases',
  name: 'Case Studies',
  items: cases,
  mapItem: (c) => ({
    item: {
      '@type': 'CreativeWork',
      name: c.title,
      url: `https://...${c.slug}`,
    },
  }),
});
```

### FAQ section

```tsx
import { generateFAQSchema } from '@/lib/faq-schema';

const faqSchema = generateFAQSchema([
  { question: '...', answer: '...' },
]);
```

Always render the schema as:
```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
/>
```

## Safety

- **Never** hardcode customer-specific data (names, addresses) — always parameterize
- **Always** use the `www` form of the primary domain (matches Vercel/most CDN defaults; redirect loops happen if root + www both claim primary)
- **Don't** add schemas with empty `description` or `name` — incomplete schemas can be penalized
- **Don't** invent schemas that don't match the page content (e.g., FAQPage with no actual FAQ section visible to humans)
