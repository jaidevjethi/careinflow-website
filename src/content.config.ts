import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { PRICE_REFS } from './lib/prices';

/**
 * Services. The structured part (what you get, what you do not, the questions)
 * is frontmatter, because the page, the schema markup and llms.txt all read
 * it. The body is the longer explanation, and it is kept short on purpose.
 *
 * There is no picture here. Each page opens on real work or on a drawing of
 * the work, chosen in components/ServiceArt.astro.
 */
const services = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/services' }),
  schema: z.object({
    /** The H1. */
    title: z.string(),
    /** The <title> tag, without the brand, when it should differ from the H1. */
    seoTitle: z.string().optional(),
    /** Short label used in navigation, cards and breadcrumbs. */
    navLabel: z.string(),
    /** Meta description, unique per page. May carry {{price}} tokens. */
    description: z.string(),
    order: z.number(),
    /** The opening paragraph, and the line under the name on /services. */
    summary: z.string(),
    /** Who it suits, in one sentence. */
    suits: z.string(),
    includes: z.array(z.string()).min(3),
    /** Stated with the same weight as what is included. */
    notIncluded: z.array(z.string()).min(1),
    /**
     * Published starting price: a *key* into `src/config/pricing.ts`, never a
     * figure. A service priced to scope sets `custom: true` and no ref; no
     * Offer is emitted for it, because a figure nobody can read cannot appear
     * in structured data either.
     */
    pricing: z
      .object({
        ref: z.enum(PRICE_REFS).optional(),
        custom: z.boolean().default(false),
        /** One sentence beside the price. May carry {{price}} tokens. */
        note: z.string(),
      })
      .refine((p) => p.custom !== Boolean(p.ref), {
        message: 'pricing needs either a ref or custom: true, and not both',
      }),
    /**
     * A service that belongs under another one: reel editing under healthcare
     * content, website replacement under healthcare websites. A child keeps its
     * own page, and takes its parent's place in the breadcrumb.
     */
    parent: z.string().optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })),
    related: z.array(z.string()).default([]),
  }),
});

/**
 * Specialties: what a hospital, a dental clinic or a laboratory needs that the
 * others do not. Written from what those patients search and worry about. If
 * two of these could be swapped without anyone noticing, they should not both
 * exist. No pictures here: each page opens on the patient's own searches, or
 * on a post we made for that specialty (components/SpecialtyArt.astro).
 */
const specialties = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/specialties' }),
  schema: z.object({
    /** The H1. */
    title: z.string(),
    /** The <title> tag, without the brand, when it should differ. */
    seoTitle: z.string().optional(),
    navLabel: z.string(),
    /** The people it is for, as the end of "Website design for …". */
    who: z.string(),
    description: z.string(),
    summary: z.string(),
    /** Hospitals first: the largest projects, and the longest decisions. */
    order: z.number(),
    /** What these patients type. Their words, never the clinical ones. */
    patientSearches: z.array(z.string()).min(4),
    /** What answers each search, in the same order: the name of a page below, or 'listing'. */
    answeredBy: z.array(z.string()).optional(),
    /** The pages worth having, and the question each one answers. */
    treatmentPages: z.array(z.object({ treatment: z.string(), answers: z.string() })),
    /** Google Business Profile categories that fit this specialty. */
    gbpCategories: z.array(z.string()),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })),
  }),
});

/**
 * Cities and towns: places served, never places staffed. One studio, in
 * Mehsana. Each page says what is particular about that city, starting with
 * our own count of its clinics where we have one (config/city-data.ts). If it
 * reads like the last one with the name swapped, it is not worth publishing.
 *
 * The page opens on the live website we built, because somebody who searched
 * for "website design in Surat" wants to see one.
 */
const areas = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/areas' }),
  schema: z.object({
    /** The H1. */
    title: z.string(),
    /** The <title> tag, without the brand, when it should differ. */
    seoTitle: z.string().optional(),
    navLabel: z.string(),
    /** The town as it appears in BUSINESS.serviceAreas. */
    city: z.string(),
    description: z.string(),
    /** The opening paragraph. */
    summary: z.string(),
    order: z.number(),
    /** True only for Mehsana, the one place the studio actually sits. */
    isHomeBase: z.boolean().default(false),
    /**
     * What a website for a practice in this city has to get right, as the end of
     * "For a practice here that usually means …". One sentence, true of this
     * city and not of the next one.
     */
    buildNote: z.string(),
    /** Checkable facts about the place and what they change. No invented statistics. */
    marketNotes: z.array(z.object({ label: z.string(), note: z.string() })),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })),
  }),
});

/** Case studies — real projects only. */
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/case-studies' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    /**
     * Title for the <title> tag when it should differ from the H1.
     *
     * The H1 confirms the visitor is on the right page; the title has to win
     * the click against nine other results, so it carries the hook. Falls back
     * to `title` when absent.
     */
    seoTitle: z.string().optional(),
    /** Real screenshot of the live site — captured by scripts/capture-work-shots.mjs. */
    cover: image(),
    coverAlt: z.string(),
    /** Optional second shot (e.g. the mobile view). */
    coverMobile: image().optional(),
    coverMobileAlt: z.string().optional(),
    /**
     * Page-specific questions, feeding both the visible FAQ block and
     * FAQPage schema.
     *
     * Optional, unlike on services/specialties/areas, because not every entry
     * has genuine questions attached to it and a padded FAQ is worse than
     * none: answer engines quote these verbatim, so an answer written to fill
     * a slot is an answer that gets quoted.
     */
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    client: z.string(),
    location: z.string(),
    sector: z.string(),
    /** True only for healthcare projects; non-healthcare work is labeled. */
    healthcare: z.boolean(),
    /**
     * A demonstration build with no client behind it — a complete, deployed
     * site made to show what a practice receives, whose copy and every figure
     * in it are invented.
     *
     * This exists because /work leads with "everything on it is real" and the
     * homepage promises "not mockups", and those lines are worth keeping true.
     * A demo is excluded from the homepage's featured slot, labelled wherever
     * it appears, and drops the `mentions` Organization from its schema so no
     * search engine is told the practice exists.
     */
    demo: z.boolean().default(false),
    year: z.number(),
    url: z.string().url().optional(),
    description: z.string(),
    summary: z.string(),
    order: z.number(),
    highlights: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
        /** Reference range, lab-report style (e.g. "REF <1.2S"). */
        ref: z.string().optional(),
      }),
    ),
    /**
     * Screenshots of the live site with the reasoning attached. A case study
     * that only says "we built a website" and shows one homepage proves
     * nothing; each shot here has to carry the decision it illustrates, which
     * is the part a clinic owner is actually buying.
     */
    gallery: z
      .array(
        z.object({
          src: image(),
          alt: z.string(),
          title: z.string(),
          caption: z.string(),
          /** Phone captures render narrow; everything else fills the column. */
          phone: z.boolean().optional(),
        }),
      )
      .optional(),
  }),
});

/** Resources — educational articles (teach, don't promote). */
const resources = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    /**
     * Title for the <title> tag when it should differ from the H1.
     *
     * The H1 confirms the visitor is on the right page; the title has to win
     * the click against nine other results, so it carries the hook. Falls back
     * to `title` when absent.
     */
    seoTitle: z.string().optional(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** `choosing` is for a practice about to hire somebody: it closes on a website quote. */
    topic: z.enum(['choosing', 'websites', 'local-seo', 'google-business-profile', 'performance', 'patients', 'content', 'strategy']),
    minutesRead: z.number(),
    order: z.number(),
    /**
     * Page-specific questions, feeding both the visible FAQ block and
     * FAQPage schema.
     *
     * Optional, unlike on services/specialties/areas, because not every entry
     * has genuine questions attached to it and a padded FAQ is worse than
     * none: answer engines quote these verbatim, so an answer written to fill
     * a slot is an answer that gets quoted.
     */
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

/**
 * FAQs — one shared pool. Each entry lists the pages it appears on, so the
 * same answer is never duplicated with drift.
 */
const faqs = defineCollection({
  loader: file('./src/content/faqs.json'),
  schema: z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
    /** Page keys this FAQ renders on ("faq" = the FAQ page itself). */
    pages: z.array(z.string()),
    order: z.number(),
  }),
});

/**
 * Testimonials — ships empty until real ones exist. We never fabricate
 * feedback; sections render only when there are genuine entries.
 */
const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/testimonials' }),
  schema: z.object({
    author: z.string(),
    practice: z.string(),
    /** Word for word as they wrote it. An ellipsis where something is left out. */
    quote: z.string(),
    /** What we made for them, in one line, so that the words can be judged. */
    work: z.string(),
    /** The day it was read where they wrote it. */
    date: z.coerce.date(),
  }),
});

export const collections = {
  services,
  specialties,
  areas,
  caseStudies,
  resources,
  faqs,
  testimonials,
};
