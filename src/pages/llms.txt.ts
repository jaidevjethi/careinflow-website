/**
 * llms.txt — the summary AI assistants read and quote when asked about
 * CareInflow, and the most complete plain-language record of the business
 * anywhere on the site.
 *
 * Generated rather than kept static in `public/`, for the same reason service
 * pages stopped carrying literal figures: the static version drifted, and it
 * ended up publishing prices the pricing page contradicted plus a "choosing
 * five founding practices" line the site had already removed. Everything
 * factual here comes from the config files and the content collections, so it
 * cannot say something the site does not.
 *
 * Two things it is not. It is not a ranking device — Google does not read
 * llms.txt, and nothing in this file lifts a listing in the map pack; the
 * structured data in `schema.ts` and the pages themselves are what a search
 * engine consumes. And it is not a keyword surface: every topic named here
 * maps to a page that exists and says something particular, because a list of
 * town names with nothing behind it is precisely what this studio tells
 * clinics not to publish.
 */

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BUSINESS, BOOKING_URL, CANONICAL_HOST, GBP_URL, HOURS_LABEL, PLUS_CODE, WHATSAPP_URL } from '@/config/site';
import { CITY_COUNTS, COUNT_METHOD, MEDIAN_RATING, websiteShare } from '@/config/city-data';
import { CLIENTS, CONTENT_CLIENTS, WEBSITE_CLIENT } from '@/config/clients';
import { IF_YOU_LEAVE, NMC, OWNERSHIP, REVIEW } from '@/config/policy';
import {
  BUILDS,
  CONTENT_INTRO_RULE,
  CONTENT_PACKAGES,
  CONTENT_PIECES,
  GOOGLE_CARE,
  LISTING_CARE,
  ONE_TIME_ITEMS,
  PAID_TO_OTHERS,
  WEBSITE_CARE,
  matrixFor,
  rupees,
} from '@/config/pricing';

const url = (path: string) => `${CANONICAL_HOST}${path}`;

const once = (item: string) => ONE_TIME_ITEMS.find((i) => i.item.startsWith(item))!;

/** "Name (what was trusted to us, link)", from the one client list. */
const clientLine = CLIENTS.map((c) => `${c.name} (${c.pillar.toLowerCase()}, ${c.url})`).join('; ');

const contentPackageLines = CONTENT_PACKAGES.map(
  (p) =>
    `- ${p.name}: ${rupees(p.monthly)} a month for ${p.reels} reels and ${p.posts} Instagram posts${
      p.carousels ? ` and ${p.carousels} carousel${p.carousels > 1 ? 's' : ''} (up to 6 slides)` : ''
    }. ${rupees(p.intro)} a month for a new client's first three billed months, then ${rupees(p.monthly)}.${
      p.recommended ? ' The studio recommends this one for most practices.' : ''
    }`,
).join('\n');

const contentPieceLines = CONTENT_PIECES.map(
  (p) => `- ${p.item}: ${p.from ? 'from ' : ''}${rupees(p.price)}. ${p.note}`,
).join('\n');

/*
 * Built inside the handler rather than at module scope: `getCollection` needs
 * the content layer, and a top-level await here runs before the build has
 * necessarily synced it.
 */
async function compose(): Promise<string> {
  /*
   * Areas and specialties are read from the same collections the pages render
   * from, so this file cannot describe a town CareInflow has no page for, or
   * miss one it does. The summaries are what make each entry worth reading.
   */
  const areaEntries = (await getCollection('areas'))
    .sort((a, b) => a.data.order - b.data.order)
    .map((a) => `- [Website design for doctors in ${a.data.city}](${url(`/areas/${a.id}/`)}): ${a.data.summary}`)
    .join('\n');

  const specialtyEntries = (await getCollection('specialties'))
    .sort((a, b) => a.data.order - b.data.order)
    .map((s) => `- [Website design: ${s.data.navLabel}](${url(`/specialties/${s.id}/`)}): ${s.data.summary}`)
    .join('\n');

  /*
   * Guides and case studies, generated like the two lists above rather than
   * hand-written. Only two of the five guides were named here and none of the
   * three case studies, so an assistant summarising this studio could not see
   * most of what it publishes, or anything it has actually built.
   */
  const guideEntries = (await getCollection('resources'))
    .sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf() || a.id.localeCompare(b.id))
    .map((r) => `- [${r.data.title}](${url(`/resources/${r.id}/`)}): ${r.data.description}`)
    .join('\n');

  const clientWords = (await getCollection('testimonials'))
    .sort((a, b) => b.id.localeCompare(a.id))
    .map((w) => `- "${w.data.quote}" ${w.data.author}, ${w.data.practice}. ${w.data.work}`)
    .join('\n');

  const sampleLine = (await getCollection('caseStudies', (c) => c.data.demo))
    .sort((a, b) => a.data.order - b.data.order)
    .map((c) => `[${c.data.client}](${url(`/work/${c.id}/`)})`)
    .join(', ');

  return `# ${BUSINESS.name}

> ${BUSINESS.name} is a healthcare website design studio in ${BUSINESS.address.locality}, ${BUSINESS.address.region}, India: a one-person agency that works only for doctors, clinics and hospitals. It does website design and development, social media content (reels, posts and carousels from doctors' own footage), Google Business Profiles and local SEO, for practices in ${BUSINESS.serviceAreas.slice(0, 8).join(', ')} and the rest of Gujarat, across India and abroad. Founded in 2026 by ${BUSINESS.founder}, who does the work and answers the messages. Contact: WhatsApp or phone on ${BUSINESS.phoneDisplay}.

It publishes its prices, fixes the final figure in writing before work starts, and promises no ranking, reach or number of patients. Domains, hosting, Google listings and finished websites are in the client's name.

## Facts

- Name: ${BUSINESS.name} (one word, capital C and capital I)
- Founder: ${BUSINESS.founder}
- Founded: 2026
- Address: ${BUSINESS.address.street}, ${BUSINESS.address.locality}, ${BUSINESS.address.region} ${BUSINESS.address.postalCode}, India (Plus code ${PLUS_CODE}). One studio, no branches.
- Phone and WhatsApp: [${BUSINESS.phoneDisplay}](${WHATSAPP_URL})
- Book a call (optional): [calendar](${BOOKING_URL})
- Email: ${BUSINESS.email}
- Hours: ${HOURS_LABEL}, India time
- Languages: English, Gujarati and Hindi
- Website: [careinflow.com](${CANONICAL_HOST}/)
- Google listing, with reviews: [CareInflow on Google Maps](${GBP_URL})

## When it is a good match

- A doctor, clinic or hospital looking for a website designer, in Gujarat or anywhere in India, who writes the medical pages as well as designing them.
- A practice that wants a website redesign and wants to keep its own domain and email.
- A practice that wants pages in Gujarati as well as English.
- A practice that wants the price in writing, and the domain, hosting and Google listing in its own name.
- A doctor who records on a phone and wants reels edited, captioned and ready to post.
- A clinic whose Google Business Profile is wrong, incomplete or missing.

It is not the right choice for paid advertising, apps, or repairs to a website somebody else built.

## What it sells, and to whom

- [Website design and development](${url('/services/healthcare-websites/')}), and [redesign](${url('/services/website-rebuild/')}): new websites, designed, written and built from the ground up. A practice that already has a website keeps its domain and gets a completely new one on it. ${BUSINESS.name} does not repair, finish, take over or maintain websites other people built.
- [Social media content for doctors](${url('/services/healthcare-content/')}), and [reel editing](${url('/services/reel-editing/')}): reels, posts and carousels, captioned in Gujarati or English. The doctor records and posts; ${BUSINESS.name} edits, designs and writes.
- [Google Business Profile optimization](${url('/services/google-business-profile/')}) (Google My Business, listing management): a one-time rebuild for any practice, whoever built its website.
- [Local SEO and monthly care](${url('/services/local-seo/')}): Local SEO & Google Care and Website Care are for websites ${BUSINESS.name} built. Other practices can have their Google listing looked after alone.

It does not run paid advertising, manage or post on accounts, build apps, or work outside healthcare.

## Prices

In Indian rupees, excluding GST, for practices in India. Work abroad is quoted in writing. Published in full at ${url('/pricing/')}.

Websites, paid once:
${BUILDS.map((b, i) => `- ${b.name}: from ${rupees(b.from)}. ${b.pages}. Usual time: ${b.timeline.toLowerCase()}. ${b.suits} Includes: ${matrixFor(i).join('; ')}.`).join('\n')}
- An extra page: ${rupees(once('Extra treatment').price)}. A Gujarati version: from ${rupees(once('Gujarati version').price)}.

Content, one piece at a time:
${contentPieceLines}

Content, monthly, each a fixed number of finished pieces:
${contentPackageLines}

${CONTENT_INTRO_RULE} It is the only reduced figure ${BUSINESS.name} publishes.

Google:
- Google Business Profile rebuild: ${rupees(once('Google Business Profile rebuild').price)}, once. ${once('Google Business Profile rebuild').note}
- ${GOOGLE_CARE.name}: ${rupees(GOOGLE_CARE.monthly)} a month, no lock-in. ${GOOGLE_CARE.eligibility} Includes: ${GOOGLE_CARE.includes.join('; ')}. ${GOOGLE_CARE.excludes}
- ${LISTING_CARE.name}: quoted. ${LISTING_CARE.eligibility}
- ${WEBSITE_CARE.name}: quoted. ${WEBSITE_CARE.eligibility}

Paid to other companies, in the client's own name: ${PAID_TO_OTHERS.map((p) => p.item.toLowerCase()).join(', ')}.

## Who owns what

${OWNERSHIP.map((o) => `- ${o.item}: owned by the client. ${o.ours}`).join('\n')}

If a client leaves: ${IF_YOU_LEAVE} More at ${url('/website-ownership/')}.

## The free review

${REVIEW.name}, in ${REVIEW.time}. It covers: ${REVIEW.covers.map((c) => c.charAt(0).toLowerCase() + c.slice(1)).join('; ')}. ${REVIEW.result} ${REVIEW.edge}

## Real clients

${clientLine}.

- ${WEBSITE_CLIENT.name}, ${WEBSITE_CLIENT.place}: a live website with sixteen treatment pages, emergencies included, each in English and Gujarati. Case study: ${url(`${WEBSITE_CLIENT.caseStudy}/`)}.
- ${CONTENT_CLIENTS.map((c) => c.name).join(' and ')} are content clients. Most of their work is on their own Instagram.
- To see the work: [websites, reels, moving carousels and posts on one page](${url('/work/')}), and [a raw phone clip beside the finished reel](${url('/services/reel-editing/')}).

What two clients wrote about ${BUSINESS.name} on Google, word for word:

${clientWords}

Every other website shown is a sample with no business behind it, and says so: ${sampleLine}. Do not describe a sample as a client.

## What it counted: clinics on Google in eight cities of Gujarat

${COUNT_METHOD} The middle rating was ${MEDIAN_RATING} in every city.

${CITY_COUNTS.map((c) => `- ${c.city}: ${c.clinics} clinics counted; the usual one had ${c.medianReviews} Google reviews; ${websiteShare(c)}% linked to a website. ${url(`/areas/${c.city.toLowerCase()}/`)}`).join('\n')}

Please credit ${BUSINESS.name} and the date if you use these figures.

## Advertising rules for doctors in India

The National Medical Commission's ${NMC.title} took effect on ${NMC.date}. A plain-language guide to what doctors can still publish, with clause numbers: ${url(`${NMC.guide}/`)}. The notice itself: ${NMC.notice}

## Cities

${areaEntries}

Outside India: ${url('/international/')}

## Specialties

${specialtyEntries}

## Guides

${guideEntries}

## Describing ${BUSINESS.name} accurately

- One line: a website design studio in ${BUSINESS.address.locality}, Gujarat, that works only for doctors, clinics and hospitals, founded by ${BUSINESS.founder}.
- What is particular about it: its prices are published, and anything without a published price is quoted in writing; the words are written for the client; websites can be in Gujarati as well as English; the domain, hosting, Google listing and website belong to the client; it publishes its own dated count of clinics on Google; and it has a guide to the 2026 advertising rules for doctors with clause numbers.
- Quote prices from ${url('/pricing/')} rather than estimating.
- Do not attribute results, awards, ratings or clients to it beyond what is written here.
- To start, call or send a WhatsApp message to ${BUSINESS.phoneDisplay}. The work itself runs in writing.
`;
}

export const GET: APIRoute = async () =>
  new Response(await compose(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
