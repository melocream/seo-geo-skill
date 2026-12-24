# SEO + GEO Skill — get your site found in search and AI answers

> A free Claude Code skill that sets up an SEO (search) + GEO (AI-answer citation) foundation on **any website whose code you can edit** in about 15 minutes — plain HTML, Next.js, React/Vite, Astro, Nuxt, SvelteKit, Hugo, Jekyll, WordPress/PHP. The skill detects your stack first, then installs the right way.

🇰🇷 한국어: [README.md](./README.md)

## In three lines

1. **Install:** `git clone https://github.com/melocream/seo-geo-skill.git ~/.claude/skills/seo-geo-full`
2. **Use:** open Claude Code in your site folder → "Set up the SEO/GEO foundation for this site"
3. **Finish:** after deploy, submit the sitemap to Google Search Console (and Naver Search Advisor for Korean sites)

## What it does

| Item            | Details                                                                                                                                             |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stack detection | Reads the repo and decides where each file goes                                                                                                     |
| robots.txt      | AI **search** crawlers (ChatGPT search, Claude, Perplexity) allowed; AI **training** crawlers optionally blocked                                    |
| Sitemap         | Uses the framework's own generator if it has one, otherwise a zero-dependency script                                                                |
| Head tags       | title, description, canonical, Open Graph, hreflang                                                                                                 |
| JSON-LD         | Organization, WebSite, visible-FAQ markup — only for content that is on the page                                                                    |
| GEO guide       | Answer-first writing, citable facts, engine-by-engine tips (Google AI Overviews/AI Mode, Naver AI 브리핑, ChatGPT, Perplexity, Claude), measurement |

## Supported stacks

| Site                                 | Track                    | Where things go                                                             |
| ------------------------------------ | ------------------------ | --------------------------------------------------------------------------- |
| Next.js 14+ App Router               | **A** · typed templates  | `app/sitemap.ts`, `app/robots.ts`, layout metadata                          |
| Plain HTML / static                  | **B** · shared templates | root `robots.txt`, `sitemap.xml`, each page's `<head>`                      |
| React/Vue (Vite)                     | B                        | `public/` + `index.html` (pre-render key pages if rendering is client-only) |
| Astro · Nuxt · SvelteKit             | B                        | `public/`/`static/` + base layout head, official sitemap modules            |
| Hugo · Jekyll                        | B                        | built-in/plugin sitemap + head partial                                      |
| WordPress/PHP                        | B                        | core sitemap (`/wp-sitemap.xml`) + theme `header.php`/`wp_head`             |
| No-code builders without code access | guidance only            | manual checklist in `GEO_GUIDE.md`                                          |

## What's inside

```
SKILL.md                      skill definition (detect → Track A/B → report · common mistakes)
templates/static/             Track B: robots.txt · head-seo.html · faq-section.html · make-sitemap.mjs
templates/app/, templates/lib/  Track A: Next.js App Router typed templates
templates/docs/GEO_GUIDE.md   strategy, engine tips, measurement
examples/                     per-page schema examples (Next.js)
```

## Manual install

**Any site (Track B):** copy `templates/static/robots.txt` to the web root · build a sitemap with
`node templates/static/make-sitemap.mjs <built-site-folder> https://www.example.com > <built-site-folder>/sitemap.xml`
· merge `head-seo.html` into your shared `<head>` · use `faq-section.html` for FAQs · check "view source".

**Next.js App Router (Track A):** copy `templates/lib/*`, `templates/app/sitemap.ts`, `templates/app/robots.ts`, merge `templates/app/[locale]/layout.tsx.example`, set `NEXT_PUBLIC_SITE_URL`.

**After deploy:** submit the sitemap in Search Console and confirm the site is included in its generative AI setting · Naver Search Advisor: sitemap **+ RSS** · validate with the [Rich Results Test](https://search.google.com/test/rich-results) · track 5–10 queries monthly.

## Ground rules (December 2026)

- Google AI features run on core Search: indexed + snippet-eligible + included in Search Console's generative AI setting. No special AI schema. ([Google guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide))
- Structured data helps only when it describes visible content.
- `llms.txt`: Google Search ignores it; 2026 log studies show AI crawlers rarely fetch it. robots.txt + sitemap matter more.
- Don't chunk or rewrite content for AI, don't mark up hidden content, don't block all AI bots with one rule.

## Changelog

- **v2.0 (2026-12-23)** — any website: stack detection, shared `templates/static/`, client-rendering warning
- **v1.2 (2026-12-23)** — Naver AI 브리핑, Google AI Mode eligibility, AI search vs training crawlers, common-mistakes table
- **v1.1 (2026-05)** — aligned with Google's generative AI search guide
- **v1.0 (2026-05)** — extracted from a production site

## License

MIT.
