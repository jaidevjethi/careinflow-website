# CareInflow Website

A studio in Mehsana that works only for healthcare. Three kinds of work: **new websites**,
**healthcare content** (reels, posts, carousels) and **Google profiles**, for clinics and
hospitals across Gujarat first, then the rest of India, then abroad. The website is itself the
portfolio.

**Read before changing anything that matters:**
- [docs/context/business-policy.md](docs/context/business-policy.md): what we take on, who can have what, the 2026 rules for doctors
- [docs/context/business-context.md](docs/context/business-context.md): the business, clients, prices, voice
- [docs/context/website-strategy.md](docs/context/website-strategy.md): what each page is for
- [docs/context/domain-onboarding.md](docs/context/domain-onboarding.md): domains, the switch, handover
- [docs/context/technical-seo-spec.md](docs/context/technical-seo-spec.md) · [docs/context/proof-library.md](docs/context/proof-library.md)

Candid notes (audits, scores, pricing ideas, analytics) go in `docs/private/`, which is not in
git. **This repository is public.**

## Commands

| | |
|---|---|
| `npm run dev` / `npm run build` | build goes to `dist/` |
| `npm run verify` | after a build: areas, prices, titles and links, places inside pages, retired promises, search words, tests |
| `npm test` | the calculator and the message helper |
| `npx astro preview --port 4322`, then `npm run qa` | every page at five widths, then every control used |
| `npx astro check` | types |

## Publishing

**Pushing `master` publishes the website.** Cloudflare Pages deploys it by itself. Any other
pushed branch gets a public preview address. Push only when the founder has said so for that
change. GitHub Actions also builds a mirror on GitHub Pages, which is `noindex`.

After a push, GitHub shows three checks. **"Cloudflare Pages" is the live website.** "Workers
Builds" is a second copy with no domain, and "build" is the mirror. All three should be green: a
check that only knows www.careinflow.com stops the mirror.

- `https://www.careinflow.com` is the canonical host. The bare domain redirects to it.
- `public/_headers` and `public/_redirects` are Cloudflare only. Never delete
  `public/google86e87b3d4788a10e.html` or its rule.
- **Never block a search or AI crawler,** in `robots.txt`, a header or Cloudflare (founder,
  2026-12-23).

## Stack

Astro 5, static. TypeScript strict. Tailwind CSS 4 with tokens in `src/styles/global.css`. MDX
content collections. No framework in the browser: a few small scripts, one for each thing that needs one.

- **Never write `as` in the frontmatter of a component that declares `interface Props`.** Not
  `as const`, not a prop called `as`. Astro then stops reading `Props` and every prop becomes
  `any`, far from the cause.
- `trailingSlash: 'always'`. Internal links go through `href()` (MDX links are fixed by a
  plugin), or they cost a redirect.
- Styles are inlined into every page on purpose, so keep `global.css` lean.
- Scripts are files, never inline: `script-src` has no `'unsafe-inline'`.

## Where things are decided

One source each. Import it, never retype it.

| | |
|---|---|
| Prices, packages, what is included | `src/config/pricing.ts`. In copy, `{{tokens}}` from `src/lib/prices.ts` |
| New websites only, ownership, free review, NMC rules | `src/config/policy.ts` |
| Who can buy what, and the sums | `src/lib/estimate.ts` |
| Name, address, phone, hours, cities, menus, WhatsApp messages | `src/config/site.ts` |
| Real clients | `src/config/clients.ts`. Their own words: `src/content/testimonials/`, copied from Google and never edited |
| The count of clinics, and distances | `src/config/city-data.ts` |
| What other agencies charge, with the date it was read | `src/config/market-prices.ts` |
| The date each page last changed | `src/config/page-dates.json`, written by the build. Commit it |
| Our own posts, and the carousels that move | `src/config/content-work.ts`. The films come from `scripts/carousel-films.mjs` |
| Reels, and what may never be in one | `src/config/reels.ts` |
| Questions | `src/content/faqs.json`, or a page's frontmatter |

The phone and WhatsApp number is **97734 56668** (confirmed by the founder, 2026-12-23).

## Rules that are not up for tidying

**Offer.** New websites only: no repairs, takeovers, WordPress help or care for a site somebody
else built. A practice with a website keeps its domain and gets a completely new one. A page
limit is a limit: "your main treatments", never "every treatment". Domains, hosting and accounts
are in the client's name. Free hosting is never promised. **Call now and WhatsApp stand side by
side** wherever somebody might be ready (founder, 2026-12-25), and no call is ever required.

**Prices.** Never publish a new or changed figure without the founder's yes. No discounts, except
the content packages' first three billed months, always beside the regular price. Work with no
approved price is "quoted in writing", never shown as zero.

**Truth.** Three real clients, one website. Samples say they are samples. No invented ratings,
results, client numbers or awards. No superlatives about ourselves. No promise about rankings,
reach or patients. Nothing self-serving in the structured data.

**Doctors' rules.** The NMC guidelines of 6 October 2026 cover what we make for doctors. Teach
what is open to them. Never suggest a way round. Never tell a clinic to ask every patient for a
review. A registered doctor may not engage anybody "for marketing medical services" (8.1), so our
work for one is information: teaching, announcements, facts. Unclear means "ask your council".

**Pictures.** Real work, our own numbers, or a drawing that says so. Never a generated
photograph. Nothing in `src/assets/editorial` or `src/assets/mockups` may be used on a page or a
Google listing. A reel on this site shows no patient, mouth, X-ray, scan, discount or AI
footage, and a clinic's reel waits for that clinic's yes. The two prototypes hold photographs made
with AI: they say so, and so does every page of ours that shows them.

**Privacy.** No form sends anything to us. A clinic's name never goes into a link in the page.
Clarity gets seven event names and nothing else. Change `/privacy` with anything that changes
this.

**Look.** One typeface. No labels above headings, no small capitals, no cards where a row would
do. Only `ink` on periwinkle, only `ink` on WhatsApp green. Nothing warm but one thing: the yellow
of the call button (`call`), which means "call us" and is used for nothing else.

**Addresses that must stay:** `/work/` and everything under it, including the two older samples;
`/services/healthcare-content/`; the redirects in `public/_redirects`; the places listed in
`scripts/check-anchors.mjs`.

## Titles and structure

Title at most 62 characters, description at most 158, one H1, headings in order. Every page has
links in and out. City and specialty pages must each say something the others do not.

**Say what somebody would type.** "Website design", "designer", "SEO", for doctors, clinics and
hospitals, in their city: in the title, the headline and the first lines, once each, in a sentence
a person would say. "Clinic websites" is not what anybody searches for. `npm run check:search`
holds the list. "Google Business Profile optimization" and "Google My Business" are such words: they are what
Google showed us for most in 2026, however plain "put right" sounds beside them.

## Skills

| | |
|---|---|
| `careinflow-business-rules` | any offer, package, price, FAQ, or anything a doctor would publish |
| `careinflow-voice` | any words |
| `careinflow-design` | any page, component or style |
| `careinflow-images` | any picture |
| `careinflow-funnel` | buttons, messages, menus, new pages |
| `careinflow-city-page` | cities and the count |
| `careinflow-review` | judging a change, and the loop before calling it done |
| `gbp-optimize` | a Google Business Profile, ours or a client's |

`careinflow-social/` is a separate project that happens to sit in this folder, and is not in git.
Never change the website from it, or it from here.
