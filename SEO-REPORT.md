# Bafethu Events & Logistics — SEO Implementation Report

**Prepared:** 9 December 2026
**Site:** https://www.bafethuevents.co.zw
**Business:** Bafethu Events & Logistics, 1357 Mkoba 3, Gweru, Zimbabwe
**Scope:** Post-launch SEO audit and implementation (no redesign, no changes to branding or enquiry flow)

---

## 1. Summary

The site previously had a single generic "Services" page and no page dedicated to any commercial hire keyword. This work adds eight original service landing pages, fixes canonical-host inconsistencies, implements structured data, rebuilds the sitemap/robots pipeline, adds internal linking, and adds first-party conversion tracking. All changes were validated against a production build; nothing is committed or deployed yet.

| Area | Before | After |
| --- | --- | --- |
| Service landing pages | 1 generic page | 8 keyword-targeted pages |
| Canonical host | non-www (while site redirects to www) | https://www.bafethuevents.co.zw |
| Page titles / descriptions | shared, generic | unique per route, written per service |
| Structured data | none / minimal | Organization, LocalBusiness, WebSite, Service, FAQPage, BreadcrumbList, ItemList |
| sitemap.xml | static / incomplete | generated at build, 15 URLs, absolute www URLs |
| robots.txt | basic | explicit search + AI crawler policy, www sitemap |
| Internal links to service pages | none | navbar, footer column, home cards, services index |
| Conversion measurement | none | dataLayer events + optional consent-gated GA4 |
| Logo / social images | 1 MB JPEG | WebP logos + 1200×630 OG images |

---

## 2. Problems found

1. **No service-level landing pages.** Chairs, tables, tents, PA, stage, lighting, décor and VIP furniture were only listed on `/services`. There was no URL that could rank for "chair hire Gweru", "tent hire Gweru", and similar commercial queries.
2. **Canonical host mismatch.** Live HTML declared the non-www host while the site redirects to `www`, splitting signals between two hostnames.
3. **Thin, duplicated metadata.** Routes shared generic titles/descriptions and weak H1s; the home H1 was also missing a space in the rendered markup.
4. **No local business structured data.** No `LocalBusiness`, `Service`, `FAQPage` or breadcrumb markup, so search and AI systems had little machine-readable context about location, services and coverage.
5. **Sitemap and robots were not generated from the route list.** Service URLs would not have been discoverable through the sitemap.
6. **No internal linking to hire pages.** Crawlers had no path from the home page or navigation to service-specific URLs.
7. **Oversized brand assets.** A ~1 MB logo JPEG was used in the navbar/footer/contact/about.
8. **No conversion tracking.** WhatsApp, phone and quotation actions were invisible, and quotation requests could not be separated from confirmed bookings.
9. **SPA delivery risk.** Without prerendering, each route could serve the home page's title/canonical to crawlers.
10. **Fabricated testimonials in source.** Named testimonials with stock photos existed in `Home.jsx`. They remain commented out and must not be re-enabled; publishing invented reviews would violate Google's review policies.

---

## 3. New pages and keyword map

Each page is original content (intro, hire options, planning guidance, 5–6 FAQs, equipment gallery, related services, WhatsApp quote CTA) with its own title, description, H1, canonical and schema.

| URL | Primary target | Supporting terms |
| --- | --- | --- |
| `/` | event equipment hire Gweru | wedding equipment hire Gweru, event hire Gweru |
| `/chair-hire-gweru` | chair hire Gweru | Tiffany chairs, Phoenix chairs, plastic chairs, conference chairs, wedding chairs |
| `/table-hire-gweru` | table hire Gweru | round tables, trestle tables, cocktail tables, cake tables |
| `/tent-hire-gweru` | tent hire Gweru | wedding tents, marquees, stretch tents, tent and seating setup |
| `/pa-system-hire-gweru` | PA system hire Gweru | sound system hire, speakers, microphones, DJ sound |
| `/stage-hire-gweru` | stage hire Gweru | modular staging, event stage, backdrop |
| `/event-lighting-hire-gweru` | event lighting hire Gweru | LED uplighting, festoon lights, stage lighting |
| `/event-decoration-hire-gweru` | event decoration hire Gweru | draping, centerpieces, ceremony décor |
| `/vip-furniture-hire-gweru` | VIP furniture hire Gweru | lounge suites, ottomans, VIP seating |
| `/services` | event equipment suppliers Gweru | event rentals Midlands, full hire catalogue |
| `/contact` | quotation / booking intent | enquiry, WhatsApp quote, delivery check |

**Coverage wording:** Gweru and Mkoba are stated as the base; Midlands Province and Bulawayo are described as served with advance booking. No location pages were created for areas without confirmed service coverage.

---

## 4. What was implemented

### 4.1 Service landing pages
- New content model: `src/data/servicePages.js` (single source of truth for copy, FAQs, gallery, related links and metadata).
- New template: `src/pages/ServicePage.jsx`, with explicit routes in `src/App.jsx`.
- Every page includes: descriptive H1, hire options, planning/setup guidance, FAQ accordion, real equipment photos, related-service links, and WhatsApp + quotation CTAs with the service name prefilled.
- Existing design system and components were reused; no visual redesign.

### 4.2 Metadata and canonicals
- `src/data/seo.js` now owns `SITE_URL = https://www.bafethuevents.co.zw`, per-route titles/descriptions, Open Graph/Twitter data and schema builders.
- `src/components/Seo.jsx` emits canonical, robots, OG/Twitter tags and JSON-LD per page; the OG image is route-specific (`/og/<slug>.jpg`).
- `index.html` fallback head was aligned to www and the new OG image.

### 4.3 Prerendering and sitemap
- `scripts/prerender-seo.js` renders every route to `dist/<route>/index.html` using React Helmet output, then generates:
  - `sitemap.xml` (15 absolute www URLs with local image entries)
  - `llms.txt`, `llms-full.txt`, `ai-data.json`
- `scripts/validate-seo.js` runs as part of `npm run build` and checks titles, descriptions, canonicals, H1s, duplicate metadata, schema presence, internal links, assets and sitemap/robots output.

### 4.4 robots.txt and AI crawlers
`public/robots.txt` allows Googlebot, Googlebot-Image, Bingbot, GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-Web, PerplexityBot, Google-Extended, Applebot, CCBot, Meta-ExternalAgent and others, and points to the www sitemap. `llms.txt` / `ai-data.json` are supplementary discovery aids, not ranking factors.

### 4.5 Internal linking
- Navbar (solid header) and a new footer "Equipment Hire" column link all eight pages.
- Home service cards and the service index link to the matching landing pages.
- `/services` has a quick-nav, per-service links, descriptive headings and an FAQ block.
- Breadcrumbs (`src/components/Breadcrumbs.jsx`) appear on service and inner pages.

### 4.6 Local SEO
- Consistent NAP: "1357 Mkoba 3, Gweru, Zimbabwe" in `business.js`, chatbot responses, contact page and footer.
- Maps/directions links and an embedded coverage panel on `/contact`.
- `LocalBusiness` schema includes address, geo, opening hours, phone, sameAs and `hasOfferCatalog` pointing at the service URLs.
- Google Business Profile setup, review collection and directory citations remain owner actions (see §9).

### 4.7 Conversion tracking
`src/lib/tracking.js` uses a global click listener plus a `dataLayer`:

| Event | Trigger |
| --- | --- |
| `whatsapp_click` | any `wa.me` link (with page + service context) |
| `phone_click` | any `tel:` link |
| `email_click` | any `mailto:` link |
| `directions_click` | Google Maps links |
| `quote_submit` | contact form submitted with "Quotation request" |
| `booking_request` | contact form submitted with "Ready to book" |

Quotation requests and booking commitments are recorded as separate events. GA4 is optional and only loads after cookie consent (`VITE_GA_MEASUREMENT_ID`); consent is pushed to `gtag` before any event.

### 4.8 Performance and asset changes
- Logo replaced with `public/brand/logo-320.webp` / `logo-640.webp` (with width/height to prevent layout shift).
- Nine 1200×630 OG JPEGs generated with `sharp` (`scripts/generate-og-images.js`).
- Google Fonts stylesheet made non-blocking (preload + `media="print"` swap, `<noscript>` fallback) with `preconnect`.
- Removed entrance-opacity animations from above-the-fold hero content on Home, Contact, About, Services, Projects, Privacy, Terms, NotFound and service pages so the H1/LCP paint immediately.
- Lighthouse-driven accessibility fixes: darker WhatsApp green (`#0F7A3E`) for 4.5:1 contrast, FAQ badge colour, cookie banner `role="dialog"` moved from `<aside>` to `<div>`, portfolio card headings corrected from `h4` to `h3`.

---

## 5. Structured data

| Page type | Schema |
| --- | --- |
| All pages | `Organization`, `LocalBusiness`, `WebSite` |
| Inner pages | `BreadcrumbList` |
| Service pages | `Service` + `FAQPage` + `BreadcrumbList` |
| `/services` | `ItemList` + `FAQPage` + `BreadcrumbList` |
| `/` | `FAQPage` + Organization/LocalBusiness/WebSite |

All JSON-LD blocks were parsed from the built HTML and confirmed valid JSON with the expected `@type` values on all 15 routes.

---

## 6. Technical validation performed

- `npm run build` completes: Vite build → prerender → SEO validation ("Checked 15 prerendered pages. SEO validation passed.").
- Custom static server mimicking Vercel directory-index serving:
  - all 15 routes return `200` with unique title, canonical and H1;
  - unknown routes return `404`;
  - `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `ai-data.json` are served.
- Confirmed production Vercel serves per-route prerendered HTML (checked live `/services`), so the new directories will behave the same after deploy.
- Home and service pages were re-checked after the LCP/contrast changes with Lighthouse mobile (see §7).
- `public/sitemap.xml` contains 15 URLs, all on `https://www.bafethuevents.co.zw`.

**Note:** Indexation cannot be claimed from sitemap presence. Google Search Console must be verified and the sitemap submitted after deployment.

---

## 7. Mobile performance (Lighthouse 12, lab data)

Tested against the local production build with gzip, Chrome headless, mobile emulation. Lab scores vary by machine and run; treat them as direction, not field data.

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` (Home) | 63 | 100 | 100 | 100 |
| `/chair-hire-gweru` | 71 | 100 | 100 | 100 |

The only remaining audit entry is Lighthouse's source-map diagnostic on the first-party bundle; it does not affect the category scores. Main metrics on the service page: FCP ~3.6 s, LCP ~4.4 s, CLS ~0.004, TBT ~210 ms (simulated Slow 4G / mid-tier mobile). Home shows FCP ~3.4 s, LCP ~5.6 s, CLS ~0.021, TBT ~310 ms — the hero image is the LCP element and remains the main opportunity there.

Main remaining costs:

- 544 kB JS (169 kB gzip) in one chunk — the largest single opportunity.
- Unused JavaScript/CSS from the full app bundle being loaded on every route.
- Remote Google Fonts request (now non-blocking).

Recommended next performance step: route-level `React.lazy` code splitting plus manual vendor chunks, then re-measure. That is a code change with some risk to the SPA routing, so it was not bundled into this SEO pass.

---

## 8. Remaining issues and owner actions

1. **Deploy this build.** Production still serves the old non-www canonical until the new `dist/` is deployed.
2. **Google Search Console / Bing Webmaster Tools.** Verify the domain, submit `https://www.bafethuevents.co.zw/sitemap.xml`, then request indexing for the eight new URLs. Verification tokens can be supplied via `VITE_GOOGLE_SITE_VERIFICATION` / `VITE_BING_SITE_VERIFICATION` (documented in `.env.example`).
3. **GA4 (optional).** Add `VITE_GA_MEASUREMENT_ID` in Vercel to receive the conversion events; they already push to `window.dataLayer` without it.
4. **Google Business Profile.** Claim/complete the profile at 1357 Mkoba 3, Gweru with the same NAP, categories, hours and photos. This is the highest-leverage local action and cannot be done from the codebase.
5. **Reviews.** Ask real customers for Google reviews after each booking. Never publish the commented-out fabricated testimonials.
6. **Photography.** Replace any remaining stock/gallery imagery with photos of equipment the business actually owns, and keep descriptive alt text.
7. **Citations and links.** List the business on genuine Zimbabwe/Midlands directories, supplier listings and partner pages. No paid link schemes or fake reviews.
8. **Bundle size.** Plan a code-splitting pass before adding more pages.
9. **Old `.cw` middleware** is inert for this Vercel static deployment and can be removed in a cleanup.

---

## 9. Suggested next 90 days

- **Week 1:** deploy, verify GSC/Bing, submit sitemap, request indexing, confirm canonical host in live HTML.
- **Weeks 2–4:** complete Google Business Profile, add 20+ real photos, start review requests, add GA4.
- **Month 2:** collect 5–10 genuine reviews, publish 2–3 real event case studies with photos, build 5–10 legitimate local citations.
- **Month 3:** review GSC queries and impressions, refine titles/FAQs on pages with impressions but low CTR, and implement code splitting.
- **Ongoing:** one genuine project post per month, seasonal offers (wedding season, graduations, corporate year-end), and review replies.

---

## 10. Expectations

These changes remove structural blockers and give each service a relevant, indexable page. They do not guarantee first-page rankings. Rankings depend on competition, genuine reviews, links, proximity, profile completeness and time. Local SEO results should be judged over months using Search Console impressions/clicks, Business Profile calls/directions, and the tracked WhatsApp/quotation/booking events — not by ranking checks alone.
