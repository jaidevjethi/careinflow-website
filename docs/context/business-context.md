# CareInflow — Business Context Specification

> Source of truth for what CareInflow is, what it sells, who it serves, and how it speaks.
> What it takes on, and what stays the client's: [business-policy.md](business-policy.md).
> Companion docs: [website-strategy.md](website-strategy.md) · [technical-seo-spec.md](technical-seo-spec.md) · [proof-library.md](proof-library.md) · design: [../design/careinflow-design-system.dc.html](../design/careinflow-design-system.dc.html)

## Business Overview

CareInflow is a studio in Mehsana, Gujarat, that works only for healthcare. It
designs what patients see before they visit: new websites, reels and posts, and
Google profiles, for clinics and hospitals across Gujarat, the rest of India and
abroad.

It started in 2026 and is run by its founder, Jaidev Jethi. That is said
plainly and never apologised for: a practice works directly with the person
doing the work, not with an account manager.

## The three kinds of work

A practice can start with any one of them. **Sell the thing it actually needs.** A
content client is never pushed into a website, and a website client is never pushed
into content. Websites are the larger project, content the easy front door, Google the
work every practice can use whoever built its website.

### 1. Healthcare content

> We turn your footage, ideas and clinic updates into ready-to-publish,
> patient-facing content.

Reels (patient explainers, treatment explainers, patient testimonials with
consent), educational posts, carousels, clinic creatives such as a package
flyer, captions and covers. The deliverable is a publish-ready healthcare
content asset, not "video editing" and never a "basic reel".

A standard healthcare reel: final video up to 3 minutes, editing and pacing for
retention and clarity, Gujarati or English captions, audio cleanup, basic colour
correction, relevant supporting graphics, transitions, an end card, a reel cover,
the Instagram caption copy, one revision, typically delivered in 1–2 working
days. Advanced pricing applies when an edit needs substantially more animation,
restructuring, several source videos, unusually long footage or complex
storytelling.

Sold one piece at a time or as one of three monthly packages. Every figure is in
[`src/config/pricing.ts`](../../src/config/pricing.ts).

No claim is ever made about reach, followers, leads, patients or revenue.

### 2. Healthcare websites

**New websites only**, since 23 December 2026. A practice that already has one keeps
its domain and gets a completely new site. We do not repair, finish, take over or
maintain a site somebody else built. The whole rule is in
[business-policy.md](business-policy.md).

Four sizes: up to 5 pages, 10, 18, or agreed in the scope for hospitals and several
branches. A page limit is a limit: promise "your main treatments", never "a page for
every treatment". The Google listing is checked before each project and set up or
rebuilt with it.

### 3. Google

- **Google Business Profile rebuild**, once, for any practice.
- **Local SEO & Google Care**, monthly, for websites we built.
- **Google listing care**, monthly, for everybody else. Quoted: no figure is approved.
- **Website Care**, monthly and quoted, for websites we built.

Ranking depends on relevance, distance and prominence, and nothing guarantees it.

## What CareInflow does NOT sell

Not on any menu, and not advertised. Exclusions say "not part of our packages"
rather than "never", because the founder may still take one on selectively —
but none of them is a service CareInflow offers or markets:

- Meta Ads or any paid-advertising management
- Full social-media account management, DM and community management. Posting finished pieces is an extra since 2026-12-25: a separate fee, quoted, with access given by the client
- Influencer marketing
- Full branding projects
- Large-scale photography or video production. On-site shoots are custom projects in Mehsana only; we do not film in other cities at present (founder, 2026-12-25)
- Mobile apps, software, IT consultancy

CareInflow is never a generic social-media agency, reel-editing shop,
graphic-design freelancer, web-development agency, or "we do everything"
marketing agency.

## Real clients

Three, all in Mehsana. The single source is
[`src/config/clients.ts`](../../src/config/clients.ts); permissions are tracked
in [proof-library.md](proof-library.md).

| Practice | What was trusted to CareInflow | Public link |
|---|---|---|
| Pramukh Multispeciality Dental Clinic | The website | pramukhdentalclinic.com, plus a case study at /work/pramukh-dental/ |
| Akshar Wellness | Healthcare content: reels, posts, clinic creatives, flyers | instagram.com/akshar_360_wellness |
| Sadbhav Physiotherapy Clinic | Healthcare reels | instagram.com/sadbhav_physiotherapy_clinic |

"Akshar Wellness" is the public name the owner confirmed on 2026-10-08. Do not
rename it. Gati is shown on /work as a sample. Lavanya and Divyam are older samples:
their addresses stay online and are linked in one line, because they were made before
the October 2026 rules and one is not healthcare.

## Target Customers

**Primary audience:**

- Independent doctors
- Dental clinics
- Physiotherapy clinics
- Dermatology clinics
- Eye clinics
- Orthopedic clinics
- Cosmetic clinics
- Pediatric clinics
- Gynecology clinics
- Mental health professionals
- Multi-specialty clinics

**Secondary audience:**

- Diagnostic centers and pathology labs
- Healthcare startups
- Medical consultants

**Where:** Ahmedabad, Surat, Vadodara, Rajkot, Gandhinagar and Anand first, since that is
where the larger practices are (founder, 2026-12-23), then the North Gujarat towns, the
rest of India, and abroad.

**Good enquiries over many enquiries.** The site should filter as well as
attract. A practice that values healthcare specialisation, clear scope, reliable
turnaround and ongoing content is a better client than one asking for thirty
reels at the lowest possible rate.

## Pricing Philosophy

Published, specific and competitive — never "the cheapest". The figures live in
one place, [`src/config/pricing.ts`](../../src/config/pricing.ts), and every
page, FAQ answer, the price estimator, `llms.txt` and the JSON-LD read from it.
A price written anywhere else fails the build (`npm run verify`). The old price
table that used to sit here went stale twice; it is deliberately gone.

What a client pays for: healthcare specialisation, clear scope, the writing and
the enquiry path rather than the code, reliable turnaround, direct
communication with the founder.

Rules that hold the list together:

- Published figures are **starting points** for the scope described on the
  page. The exact number is fixed in writing before work starts.
- **No discounts, no offers, with one exception**: the content packages'
  introductory rate for a new client's first three billed months. It is shown
  beside the regular price, never alone, and never as a saving or a deadline.
- Combined plans that cost less than their parts say why — the content packages
  are planned and produced as one monthly batch. Never framed as a deal.
- The agreed price is **held**: whatever is fixed in writing stays fixed for
  as long as the engagement runs, even as studio rates rise. No deadline is
  ever attached to a quote.
- Prices exclude GST where it applies. Domain and hosting are paid by the
  client, in the client's own name, and are never marked up.
- Payment: a standard build in two halves (start, launch); larger builds in
  three (start, design approval, launch). Monthly plans are billed in advance
  and run month to month.

## Brand Personality

The brand should feel:

- Professional
- Modern
- Reliable
- Calm
- Helpful
- Honest
- Detail-oriented
- Friendly without being casual
- Confident without being arrogant

Avoid sounding:

- Corporate
- Overly technical
- Sales-driven
- Trendy
- Flashy
- Overly creative
- Filled with buzzwords

## Tone of Voice

Write as a knowledgeable specialist speaking directly to a doctor. Simple
English, short paragraphs, specific examples, concrete scope, honest
limitations, transparent pricing, direct answers.

Instead of saying:

> "Gujarat's best healthcare websites. Skyrocket your patients."

Say:

> "Healthcare websites, content and local search for clinics in Mehsana and Gujarat."

No unsupported superlatives ("best", "#1", "leading", "guaranteed", "most
popular"), no promise about outcomes, no urgency. The full rules are in the
`careinflow-voice` skill.

## Healthcare content integrity

- No invented results, testimonials or medical claims.
- Nothing that identifies a patient.
- For doctors on the medical register: no testimonials and no before-and-after pictures
  as promotion, whatever the patient has agreed to
  ([business-policy.md](business-policy.md), section 7).
- The doctor approves every piece before it is published.
- Before a rule is described in copy, read the rule itself, that day.

## Brand mark

The logo is the interlocking "C" monogram supplied by the founder
(`docs/brand/careinflow-logo-original.png`), traced to vector as
`public/logo.svg` / `logo-light.svg` and the favicon tile. Regenerate with
`node scripts/vectorize-logo.mjs && node scripts/generate-assets.mjs`.

## Founder portrait

`src/assets/jaidev-jethi-portrait.webp`, on the homepage, the About page and in the
Person schema. Framing stays "the person who does the work", never celebrity.

## How people start

One enquiry page, `/contact`, and WhatsApp behind every button:

1. **A written quote.** The main ask everywhere.
2. **The free review**, at `/contact/#review`. A first look, with edges.
3. **A sample clip**, at `/contact/#content`. The reply is free, the editing is not.

A call can be booked and is never required. Nothing typed on the site is sent to us;
the message is written in the visitor's browser and goes when they press send.

## Business Facts

- Founder: Jaidev Jethi
- Address: F-27, Platinum Plaza, Radhanpur Rd, Mehsana, Gujarat 384005, India
- WhatsApp / phone: +91 97734 56668
- Email: careinflow.support@gmail.com
- Canonical domain: https://www.careinflow.com
- Founded: 2026, one studio, no branches. Service areas are places served, not places staffed.
- No scarcity, no counts presented as pressure, no fabricated track record. The integrity rules are unchanged: no invented testimonials, no ranking guarantees.
