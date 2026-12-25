/**
 * Published prices. The single source of truth.
 *
 * Every number a visitor can read on the site comes from this file, so the
 * pricing page, the service pages, the homepage strip, the FAQs and the
 * JSON-LD offers can never drift apart. Change a number here and it changes
 * everywhere, including in structured data.
 *
 * Positioning rules that these numbers must keep honouring:
 * - Published figures are *starting points* for a described scope. The real
 *   number is fixed in writing after the free review.
 * - No discounts, no offers, no countdowns — with one published exception,
 *   the content packages' introductory rate for a new client's first three
 *   billed months (see CONTENT_PACKAGES). It is a rule every new client gets,
 *   whenever they start, and it is always shown beside the regular price.
 * - Every package says what the studio is responsible for and what it is not,
 *   and stays inside its own page limit.
 * - Competitive, never "the cheapest". The list was set on 2026-10-08 as the
 *   owner's final price list; change a figure here and nowhere else. No figure
 *   changed in the 2026-12-23 rework: only who can buy what, and the wording.
 */

const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

/** ₹1,10,000. Indian digit grouping, which is how clients here read money. */
export const rupees = (amount: number): string => `₹${inr.format(amount)}`;

/**
 * The words that go above every published figure on the site.
 *
 * A bare "FROM" reads as a footnote. Every number here is a floor for a stated
 * scope, fixed in writing only after the free review, and a reader who takes
 * ₹18,999 for the whole price and later hears another number has been
 * ambushed — which is exactly where trust is lost. One constant, so the seven
 * places that display a price cannot drift apart.
 */
export const PRICE_PREFIX = 'Starting from';

export const CURRENCY = 'INR';

export type PriceUnit = 'project' | 'month' | 'page' | 'once' | 'piece';

/** How a unit is written after a figure, in prose. */
export const unitSuffix: Record<PriceUnit, string> = {
  project: '',
  month: ' a month',
  page: ' a page',
  once: ' once',
  piece: ' each',
};

/**
 * How a unit is written beside a large figure, in the mono caption style.
 * One function, because three pages had three ternaries that each knew about
 * two units and printed "one-time" under a ₹699 reel.
 */
export const unitLabel = (unit: PriceUnit): string =>
  ({ project: 'one-time', once: 'one-time', month: '/ month', page: '/ page', piece: 'each' })[unit];

/* -------------------------------------------------------------------------
 * Website packages. One-time, fixed price, and always a NEW website
 *
 * Since 2026-12-23 CareInflow only builds websites from the ground up. It does
 * not repair, finish, take over or maintain a website somebody else built (see
 * config/policy.ts, which every page reads for that rule). A practice that
 * already has a website is a good client for a complete replacement on the
 * domain it already owns.
 *
 * Two rules hold the packages together:
 * 1. A page limit is a limit. "Up to 10 pages" and "a page for each treatment
 *    you offer" cannot both be true for a clinic with fourteen treatments, and
 *    the site promised both until this date. Every line about pages now stays
 *    inside the limit, and says what an extra page costs.
 * 2. A package says what we do, never what Google will do. "Found for every
 *    treatment you offer, in every town you serve" was a promise about search
 *    results wearing a feature's clothes. It is gone.
 * ---------------------------------------------------------------------- */

/** One extra page, on a website we are building or have built. */
const EXTRA_PAGE = 3999;

export interface Build {
  id: string;
  name: string;
  /** What the package literally is, in the words a doctor would use to ask for it. */
  label: string;
  /** Who this shape of practice actually is. */
  suits: string;
  from: number;
  /** Upper end of the usual range. Internal: not published anywhere yet. */
  typicalTo?: number;
  /**
   * A floor rather than a range: the price depends on doctors, departments,
   * branches and content, so the card says "from" and stops.
   */
  custom?: boolean;
  timeline: string;
  pages: string;
  /** The page limit as a number, so no other line can promise more. Absent when quoted. */
  pageLimit?: number;
  /** One line naming what the studio takes on. */
  responsibility: string;
  /** The few things a buyer most wants to see on the card itself. */
  highlights: string[];
  /** What the search groundwork prepares the site for. Never a result. */
  seoLine: string;
  /** The three parts every package is built from. null means not in this one. */
  stack: {
    website: string;
    listing: string;
    seo: string | null;
  };
  /** Days of help after launch. Zero is said as plainly as ninety. */
  supportDays: number;
  /** Stated with the same weight as what is included. */
  excludes: string;
  /** Our recommendation. Not a claim about what other practices chose. */
  recommended?: boolean;
}

export const BUILDS: Build[] = [
  {
    id: 'practice-website',
    name: 'Foundation Website',
    label: '5-Page Website',
    suits: 'A single doctor or a new clinic that needs a proper website to point patients to.',
    from: 18999,
    typicalTo: 24999,
    timeline: '3 weeks',
    pages: 'Up to 5 pages',
    pageLimit: 5,
    responsibility: 'We design and build the website, and set up your Google listing to match it.',
    highlights: [
      'Up to 5 pages, usually home, doctor, treatments, first visit and contact',
      'Designed for your practice, not adapted from a template',
      'Your Google listing claimed, set up and taken through verification',
      'WhatsApp, tap-to-call and directions on every page',
    ],
    seoLine: 'Set up to be found when someone searches your clinic or your doctor by name.',
    stack: { website: 'Up to 5 pages', listing: 'Set up', seo: null },
    supportDays: 0,
    excludes:
      'A separate page for each treatment, a Gujarati version, monthly work, or a support period after launch.',
  },
  {
    id: 'practice-website-google',
    name: 'Practice Website',
    label: '10-Page Practice Website',
    suits: 'A clinic with several treatments, where patients search for the treatment before the clinic.',
    from: 34999,
    typicalTo: 44999,
    timeline: '4–5 weeks',
    pages: 'Up to 10 pages',
    pageLimit: 10,
    responsibility: 'We design and build the website, and rebuild your Google listing so the two agree.',
    // "Our recommendation", never "most popular": that is a fact about what
    // buyers chose, and there is no sales record behind it yet.
    recommended: true,
    highlights: [
      'Up to 10 pages, so your main treatments each get their own',
      'Research into what patients near you search for',
      'Google listing rebuilt: categories, services, hours and photos',
      'Help with your reviews: answering them, and a review link where your council allows asking',
      '90 days of help after launch',
    ],
    seoLine: 'Set up to be found for the treatments that have their own page, near your clinic.',
    stack: { website: 'Up to 10 pages', listing: 'Rebuilt in full', seo: 'Treatments researched' },
    supportDays: 90,
    excludes: 'More than one location, a Gujarati version, or monthly work after the 90 days.',
  },
  {
    id: 'healthcare-seo',
    name: 'Growth Website',
    label: '18-Page Growth Website',
    suits: 'An established clinic or small hospital that wants a page for most treatments and each doctor.',
    from: 59999,
    typicalTo: 74999,
    timeline: '6–7 weeks',
    pages: 'Up to 18 pages',
    pageLimit: 18,
    responsibility: 'We research what patients search for, then plan and build the site around it.',
    highlights: [
      'Up to 18 pages, shared between treatments, doctors and the towns you serve',
      'Everything in the Practice Website',
      'Deeper search and competitor research, written up for you',
      'Advice on which treatments to build for first, and why',
      '90 days of help after launch',
    ],
    seoLine: 'Set up to be found for a wider set of treatments, and by doctor name.',
    stack: { website: 'Up to 18 pages', listing: 'Rebuilt in full', seo: 'In-depth research' },
    supportDays: 90,
    excludes: 'More than one location, a Gujarati version, or monthly work after the 90 days.',
  },
  {
    id: 'multi-specialty',
    name: 'Multi-Doctor / Multi-Location Website',
    label: 'Multi-Doctor / Multi-Location',
    suits: 'Hospitals, several departments, a diagnostic centre, or more than one branch.',
    from: 89999,
    custom: true,
    timeline: 'Agreed in your scope',
    pages: 'Page count agreed in your scope',
    responsibility: 'We plan and build the whole site, department by department.',
    highlights: [
      'A section for each department and a page for each consultant',
      'Pages for each branch, each matched to its own Google listing',
      'Information that changes often, such as OPD timings, kept easy to update',
      'Page count, timeline and price agreed in writing before we start',
      '90 days of help after launch',
    ],
    seoLine: 'Planned so each department, doctor and branch can be found on its own.',
    stack: { website: 'Agreed in scope', listing: 'Rebuilt for each branch', seo: 'In-depth research' },
    supportDays: 90,
    excludes:
      'The price depends on how many doctors, departments and branches you have, so this is a floor and not an estimate.',
  },
];

/* -------------------------------------------------------------------------
 * What is in each package
 *
 * One table, not four lists: a row read across shows what the next package
 * adds. It is also the single source for llms.txt, so the page a person reads
 * and the file an assistant quotes cannot drift apart.
 *
 * A cell is true (included), false (not included) or a short string where the
 * answer is a quantity or a limit rather than a yes.
 * ---------------------------------------------------------------------- */

export interface MatrixRow {
  label: string;
  /** One value per package, in BUILDS order. */
  values: Array<boolean | string>;
}

export interface MatrixGroup {
  group: string;
  rows: MatrixRow[];
}

export const PACKAGE_MATRIX: MatrixGroup[] = [
  {
    group: 'The website',
    rows: [
      { label: 'Page limit', values: ['5', '10', '18', 'Agreed in scope'] },
      { label: 'Designed for your practice, not from a template', values: [true, true, true, true] },
      { label: 'Words written for you, for you to check', values: [true, true, true, true] },
      { label: 'Built for phones first', values: [true, true, true, true] },
      { label: 'WhatsApp, tap-to-call and directions on every page', values: [true, true, true, true] },
      { label: 'Separate pages for your main treatments', values: [false, 'Within the 10', 'Within the 18', true] },
      { label: 'Pages for individual doctors', values: [false, false, 'Within the 18', true] },
      { label: 'A section for each department', values: [false, false, false, true] },
      { label: 'Pages for more than one branch', values: [false, false, false, true] },
      { label: 'Language', values: ['English', 'English', 'English', 'Agreed in scope'] },
    ],
  },
  {
    group: 'Google',
    rows: [
      { label: 'Your Google listing checked before we start', values: [true, true, true, true] },
      { label: 'Listing claimed and set up', values: [true, true, true, true] },
      { label: 'Listing rebuilt: categories, services, hours, photos', values: [false, true, true, true] },
      { label: 'Research into what patients search for', values: ['Your town', 'Town and treatments', 'In depth', 'In depth'] },
      { label: 'A look at the practices that appear above you', values: [false, true, true, true] },
      { label: 'Advice on which treatments to build for first', values: [false, false, true, true] },
      { label: 'Pages for towns you serve', values: [false, false, 'Within the 18', true] },
      { label: 'Help answering reviews, and a review link where your council allows asking', values: [false, true, true, true] },
      { label: 'Structured data, so search engines read your details correctly', values: [true, true, true, true] },
    ],
  },
  {
    group: 'If you already have a website or a domain',
    rows: [
      { label: 'Connecting the domain you already own', values: [true, true, true, true] },
      { label: 'Redirects for page addresses that change', values: [true, true, true, true] },
      { label: 'Text and photos you want to keep', values: ['Within the 5', 'Within the 10', 'Within the 18', 'Agreed in scope'] },
    ],
  },
  {
    group: 'Launch, and after',
    rows: [
      { label: 'Tested on a mid-range Android phone', values: [true, true, true, true] },
      { label: 'Google Search Console set up in your name', values: [true, true, true, true] },
      { label: 'Usual timeline', values: ['3 weeks', '4–5 weeks', '6–7 weeks', 'Agreed in scope'] },
      { label: 'Help after launch', values: ['Not included', '90 days', '90 days', '90 days'] },
    ],
  },
];

/** Every row, flattened, for llms.txt and anything else that wants prose. */
export const matrixFor = (index: number): string[] =>
  PACKAGE_MATRIX.flatMap((g) =>
    g.rows
      .filter((r) => r.values[index])
      .map((r) => (typeof r.values[index] === 'string' ? `${r.label}: ${r.values[index]}` : r.label)),
  );

/* -------------------------------------------------------------------------
 * The Google check that starts every website project
 *
 * Paid work, inside every package. It is not the free review: that is a first
 * look with a short list of its own (REVIEW in config/policy.ts).
 * ---------------------------------------------------------------------- */

export const GBP_AUDIT = {
  headline: 'Every website project starts with your Google listing.',
  checks: [
    'Is the profile verified?',
    'Are there duplicate profiles?',
    'Is the business name exactly right?',
    'Are the address and map pin right?',
    'Is the phone number right?',
    'Is the main category the correct one?',
    'Are the other categories sensible?',
    'Are the services listed?',
    'Are the hours right, holidays included?',
    'Are there photographs, and are they yours?',
    'Do the reviews get answered?',
    'Does it link to the right website?',
  ],
  /** The sentence that keeps a website project from being read as a ranking promise. */
  statement:
    'A website is one part of local search. Your Google listing, your reviews, how far away the patient is and how many practices compete nearby all count too. So we check the listing first and make the two agree. Where Google then places you is Google’s decision, and we do not promise it.',
};

/* -------------------------------------------------------------------------
 * After launch: two monthly plans, and who can have them
 *
 *   - Local SEO & Google Care: the listing, local search and the website. A
 *     published figure, for a website CareInflow built.
 *   - Website Care: the website alone. Priced to the site, and only for a
 *     website CareInflow built.
 *
 * WHO CAN HAVE THEM CHANGED ON 2026-12-23. Website Care used to be offered for
 * a website "whoever built it", and Google Care promised changes and new pages
 * on any site. Neither is offered on somebody else's website any more. A
 * practice with an outside website can still have its Google side looked after
 * (LISTING_CARE below), which touches the listing and nothing else.
 *
 * Every line is bounded. "Changes to your website whenever you need them" was
 * an open-ended promise at a fixed price from a studio of one.
 * ---------------------------------------------------------------------- */

export interface Plan {
  id: string;
  name: string;
  /** Absent when the plan is priced to scope (custom). */
  monthly?: number;
  /** Priced after we have seen the site. No figure is published, and no Offer is emitted. */
  custom?: boolean;
  summary: string;
  includes: string[];
  /** What the plan does not cover, stated with the same weight. */
  excludes: string;
  /** Who can have it. The new-builds-only rule, per plan. */
  eligibility: string;
  suits: string;
  /** Shown under the figure. */
  priceNote: string;
  recommended?: boolean;
}

/** The half of Google Care that never touches a website, so it works with any. */
export const LISTING_WORK: string[] = [
  'Your Google Business Profile kept current: services, hours, holidays and photos',
  'A reply drafted for every review, sent to you to approve before it goes up',
  'The searches patients use to find you, checked every month',
  'A short monthly report, in plain language, saying what we did',
];

/** The half that needs our own code, so it is only for websites we built. */
export const WEBSITE_WORK: string[] = [
  'Small changes to your website: hours, doctors, text and photos',
  'One new treatment page written and published every month',
  'A speed check, so the site stays quick',
];

export const GOOGLE_CARE: Plan & { monthly: number } = {
  id: 'local-seo-google-care',
  name: 'Local SEO & Google Care',
  monthly: 8999,
  summary: 'We look after your Google listing, your local search and the website we built for you, every month.',
  includes: [...LISTING_WORK, ...WEBSITE_WORK],
  excludes:
    'No plan can guarantee a ranking, a place on Google Maps, enquiries, appointments, patient numbers or revenue, and this one does not.',
  eligibility: 'For websites CareInflow built.',
  suits: 'For a practice that wants the work to carry on after the site goes live.',
  priceNote: 'Month to month, no lock-in',
  recommended: true,
};

/**
 * The Google side only, for a practice whose website somebody else built.
 *
 * Quoted, with no figure, on purpose: 8,999 includes website work this client
 * cannot have, and no listing-only price has been approved. Do not publish one
 * until it is (docs/private, "Decisions for the founder").
 */
export const LISTING_CARE: Plan = {
  id: 'google-listing-care',
  name: 'Google listing care',
  custom: true,
  summary: 'The Google side only, for a practice whose website was built by someone else.',
  includes: LISTING_WORK,
  excludes: 'Any change to a website we did not build, including new pages. Your own developer keeps doing that.',
  eligibility: 'For any practice, whoever built the website.',
  suits: 'For a practice that is happy with its website and wants the Google listing looked after.',
  priceNote: 'Quoted in writing',
};

export const WEBSITE_CARE: Plan = {
  id: 'website-care',
  name: 'Website Care',
  custom: true,
  summary: 'The website we built for you, kept current and working, on a monthly plan priced to your site.',
  includes: [
    'Changes to doctors, timings and clinic details',
    'Treatment information kept up to date',
    'Photographs swapped or added',
    'Basic technical upkeep',
    'Backups, where your hosting supports them',
    'Small fixes, agreed with you first',
    'Small new sections, within the agreed scope',
  ],
  excludes: 'A redesign, a rebuild, large new features and search campaigns are quoted separately.',
  eligibility: 'Only for websites CareInflow built.',
  suits:
    'For a practice that wants its website looked after without the Google work. Local SEO & Google Care already includes small website changes.',
  priceNote: 'Monthly, priced to your site',
};

/** The two monthly plans for a website we built, in the order they are shown. */
export const PLANS: Plan[] = [GOOGLE_CARE, WEBSITE_CARE];

/* -------------------------------------------------------------------------
 * Healthcare content
 *
 * Replaces the 14,999-a-month "social media" plan, whose scope was a strategy
 * and "up to four pieces a week". That was a volume with no edges, which for a
 * studio of one person is unbounded work at a fixed price. Everything here is
 * a count: so many reels, so many posts, so many carousels, one revision each.
 *
 * The product is not "video editing". It is a doctor's own knowledge and
 * footage turned into publish-ready, patient-facing content, and the standard
 * reel below says exactly what that means.
 * ---------------------------------------------------------------------- */

export interface LineItem {
  item: string;
  price: number;
  unit: PriceUnit;
  /** True when the figure is a starting point rather than the whole price. */
  from?: boolean;
  note: string;
}

export interface ContentPiece extends LineItem {
  /** Stable key for prices.ts tokens. */
  id: string;
}

/** Single pieces, bought one at a time. The "+" items are quoted from the figure. */
export const CONTENT_PIECES: ContentPiece[] = [
  {
    id: 'reel',
    item: 'Standard healthcare reel',
    price: 699,
    unit: 'piece',
    note: 'Up to 3 minutes, captioned in Gujarati or English, with graphics, a cover and the Instagram caption written. One revision. Usually 1–2 working days.',
  },
  {
    id: 'reelAdvanced',
    item: 'Advanced reel',
    price: 999,
    unit: 'piece',
    from: true,
    note: 'Substantially more animation, a restructured story, several source videos or unusually long footage.',
  },
  {
    id: 'reelComplex',
    item: 'Highly complex reel',
    price: 1499,
    unit: 'piece',
    from: true,
    note: 'Heavy motion graphics, advanced animation or a story rebuilt from a lot of material. Quoted on the footage before we start.',
  },
  {
    id: 'post',
    item: 'Instagram post',
    price: 399,
    unit: 'piece',
    note: 'An educational graphic, an announcement or a clinic update, with the caption written.',
  },
  {
    id: 'flyer',
    item: 'Clinic flyer or promotional design',
    price: 499,
    unit: 'piece',
    note: 'A clinic package, a health camp or an announcement, designed to share or print.',
  },
  {
    id: 'carousel',
    item: 'Carousel, up to 6 slides',
    price: 699,
    unit: 'piece',
    note: 'One topic explained across several slides.',
  },
  {
    id: 'carouselResearch',
    item: 'Research-heavy carousel',
    price: 899,
    unit: 'piece',
    from: true,
    note: 'A medically technical topic, or more slides. Quoted on the research, the slide count and the complexity.',
  },
];

/** Everything a standard healthcare reel includes, in the order a doctor asks. */
export const STANDARD_REEL_INCLUDES: string[] = [
  'A final video up to 3 minutes long',
  'Editing and pacing, so it is clear and holds attention',
  'Captions in Gujarati or English',
  'Audio cleanup',
  'Basic colour correction',
  'Graphics that support what you are saying',
  'Transitions and an end card',
  'A cover image for the reel',
  'The Instagram caption, written for you',
  'One revision',
  'Usually delivered in 1–2 working days',
];

/** When a reel stops being standard. Agreed before the edit starts, never after. */
export const ADVANCED_REEL_WHEN: string[] = [
  'Substantially more animation',
  'Restructuring the story',
  'Several source videos',
  'Unusually long raw footage',
  'Complex storytelling',
];

export interface ContentPackage {
  id: string;
  name: string;
  /** The regular monthly price — always the headline figure. */
  monthly: number;
  /** A new client's first three billed months. Never shown without `monthly`. */
  intro: number;
  reels: number;
  posts: number;
  carousels: number;
  suits: string;
  /** Our recommendation. Not a claim about what other practices chose. */
  recommended?: boolean;
}

export const CONTENT_PACKAGES: ContentPackage[] = [
  {
    id: 'content-starter',
    name: 'Content Starter',
    monthly: 5499,
    intro: 4999,
    reels: 6,
    posts: 4,
    carousels: 0,
    suits: 'Consistent content without a large monthly commitment.',
  },
  {
    id: 'content-growth',
    name: 'Content Growth',
    monthly: 7999,
    intro: 7499,
    reels: 8,
    posts: 6,
    carousels: 1,
    suits: 'About two reels a week, with posts and a carousel around them.',
    recommended: true,
  },
  {
    id: 'content-plus',
    name: 'Content Plus',
    monthly: 10999,
    intro: 9999,
    reels: 10,
    posts: 8,
    carousels: 2,
    suits: 'For a clinic that wants a stronger, steady presence every week.',
  },
];

/**
 * What a package literally contains, as its title: "8 Reels + 6 Posts + 1
 * Carousel". The name ("Content Growth") rides above it as a label; on its
 * own it would tell a doctor nothing about what they are buying.
 */
export const packageLabel = (p: ContentPackage): string =>
  [
    `${p.reels} Reels`,
    `${p.posts} Posts`,
    ...(p.carousels ? [`${p.carousels} Carousel${p.carousels > 1 ? 's' : ''}`] : []),
  ].join(' + ');

/** How many months the introductory rate runs. */
export const CONTENT_INTRO_MONTHS = 3;

/** The introductory rate's own name, as the content page and /pricing show it. */
export const CONTENT_INTRO_NAME = '3-Month Introductory Partnership';

/** The rule in one sentence, for the panel that lists the introductory figures. */
export const CONTENT_INTRO_LEDE =
  'New clients can use the introductory price during their first three billed months before moving to regular pricing. It is the same for every new client, whenever you start, and nothing else is ever taken off.';

/** The introductory rule, as it is published. */
export const CONTENT_INTRO_RULE =
  'For a new client, the first three billed months are at the introductory rate. From the fourth month, the regular price applies. It is the same for everyone, whenever you start.';

/**
 * Why a package costs less than its parts, which CLAUDE.md requires a page to
 * say wherever that is true. At the published single prices Starter's pieces
 * come to 5,790, Growth's to 8,685 and Plus's to 11,580.
 */
export const CONTENT_BATCH_REASON =
  'A package costs less than the same pieces bought one at a time because a month is planned and produced as one batch: one set of templates, one hand-over of footage, one round of approvals.';

/** The counting rules, in plain words. Published, because they are the scope. */
export const CONTENT_RULES: string[] = [
  'One revision on every reel, post, flyer and carousel. Further changes are quoted before we make them.',
  'Packages are built from standard reels. If a month needs an advanced reel, we quote it before we start.',
  'A carousel is up to 6 slides. A research-heavy one is quoted on its own.',
  'Each month starts with a plan we make with you: the topics, the right format for each, and what to film.',
  'You or your team record it on a phone. We show you how to film it and which shots we need.',
  'We can post for you as well, for a separate fee quoted in writing, once you give us access to the account.',
];

/** Not part of any content package. "Not included", never "never". */
export const CONTENT_EXCLUDES: string[] = [
  'Filming or photography at your clinic. We plan it with you, and you record it',
  'Posting and scheduling, unless you add them for a separate fee',
  'Replying to comments and messages, and day-to-day account management',
  'Paid advertising, and ad spend',
  'Full scripts, word for word',
  'Unlimited revisions, or unlimited motion graphics',
  'Same-day or emergency turnaround',
];

/* -------------------------------------------------------------------------
 * Quoted to scope
 *
 * No published figure, on purpose: there is not yet enough of this work
 * behind the studio to know what it costs to do well, and an arbitrary number
 * would be the one invented thing on a page of real ones.
 * ---------------------------------------------------------------------- */

export const CUSTOM_PROJECTS: Array<{ item: string; note: string }> = [
  {
    item: 'On-site video or photography',
    note: 'At your clinic in Mehsana. We do not film in other cities at present. Quoted on what has to be captured.',
  },
  {
    item: 'Doctor or clinic video production',
    note: 'Filmed and produced, rather than edited from your own footage.',
  },
  {
    item: 'Complex medical content, or a large creative project',
    note: 'Quoted after we have seen the material.',
  },
];

/* -------------------------------------------------------------------------
 * Website and Google work, bought on its own
 * ---------------------------------------------------------------------- */

/**
 * What the one-time Google Business Profile rebuild covers. For any practice,
 * whoever built its website: nothing here touches the website.
 *
 * "Questions patients ask, answered" was on this list. Google shut the
 * questions-and-answers API in November 2025 and has been replacing the public
 * feature with an AI "Ask" button since, so it is no longer something we sell.
 */
export const GBP_REBUILD_INCLUDES: string[] = [
  'Profile set up, claimed or rebuilt',
  'Name, address, phone and map pin made exact',
  'The right main category, and the others that fit',
  'Services listed properly',
  'Hours, holidays included',
  'Your photos added and the profile sections filled in',
  'Help with answering reviews, and a review link where your council allows asking',
  'A note of anything on your website that disagrees with the listing',
];

export const ONE_TIME_ITEMS: LineItem[] = [
  {
    item: 'Google Business Profile rebuild',
    price: 8999,
    unit: 'once',
    note: 'Set up or rebuilt: categories, services, clinic details, hours, holidays and photos, with help answering your reviews. The profile stays yours. For any practice, whoever built its website.',
  },
  {
    item: 'Extra treatment or area page',
    price: EXTRA_PAGE,
    unit: 'page',
    note: 'Researched, written, designed and published. For a website we are building or have already built.',
  },
  {
    item: 'Gujarati version of your website',
    price: 6999,
    unit: 'once',
    from: true,
    note: 'Written properly, not machine-translated. For a website we are building or have already built. A larger site costs more, because every page is written twice.',
  },
];

/* -------------------------------------------------------------------------
 * The edges of the price: what moves it, what costs nothing, what is paid to
 * somebody else, and what has to be quoted
 * ---------------------------------------------------------------------- */

export const PRICE_MOVERS: Array<{ factor: string; effect: string }> = [
  {
    factor: 'How many pages',
    effect: `The largest factor. The design repeats, but the words cannot: each treatment answers a different worry. Beyond a package’s limit, a page is ${rupees(EXTRA_PAGE)}.`,
  },
  {
    factor: 'Gujarati as well as English',
    effect: 'On a larger site, roughly a third more, because every page is written twice.',
  },
  {
    factor: 'More than one location',
    effect: 'Each branch needs its own page and its own Google listing.',
  },
  {
    factor: 'What has to move from an old website',
    effect: 'A few pages fit inside the package. A large archive of articles or documents is quoted.',
  },
  {
    factor: 'Whether photographs of your clinic exist',
    effect: 'If you have none, we give you a shot list for a photographer near you.',
  },
];

/** Work that has no charge. Only things we do, never things somebody else bills. */
export const NEVER_CHARGED: string[] = [
  'The free digital review, and the reply to a sample video.',
  'A written quote, whether or not you go ahead.',
  'Questions on WhatsApp, before you are a client and after.',
  'Connecting a domain you already own to the website we build.',
  'Small edits while you are on a monthly plan: changed hours, a new doctor, a festival closure.',
];

/**
 * Paid to somebody else, in the client's own name. Never marked up.
 *
 * No promise of free hosting. This list used to say hosting "usually costs
 * nothing at all", which is a promise about another company's pricing page.
 */
export const PAID_TO_OTHERS: Array<{ item: string; note: string }> = [
  {
    item: 'Your domain name',
    note: 'Often around ₹1,000 a year. You pay the registrar directly, in your own name.',
  },
  {
    item: 'Hosting',
    note: 'Depends on the provider and your site. A small clinic site often fits a free plan today, but providers set those limits and can change them.',
  },
  {
    item: 'Business email',
    note: 'If you want an address at your own domain, you pay the email provider directly.',
  },
  {
    item: 'Booking or other software',
    note: 'If your site connects to one, the account and the bill stay in your name.',
  },
];

/** Real work with no published figure. Quoted in writing before it starts. */
export const QUOTED_SEPARATELY: string[] = [
  'Registering a new domain for you and setting it up',
  'Setting up or moving business email',
  'Moving a large old website: many pages, a long blog, downloads',
  'Connecting booking, payment or patient-record software',
  'Hosting with special requirements',
];

/** How a project is paid for. One place, read by the FAQ, the pricing page and llms.txt. */
export const PAYMENT = {
  standard: 'Half to begin and half at launch.',
  larger: 'Larger builds are paid in three parts: at the start, when you approve the design, and at launch.',
  monthly: 'Monthly plans are billed in advance and run month to month. You can stop by sending a message.',
};

export const PRICE_NOTES: string[] = [
  'Prices are in Indian rupees, for practices in India, and exclude GST where it applies.',
  'Published figures are starting points for the scope described. Yours is fixed in writing before work starts, and it does not move unless the scope does.',
  'Work for a practice outside India is quoted separately, in writing.',
  'Content packages start at an introductory rate for a new client\'s first three billed months, then move to the regular price. It is the only reduced figure we publish.',
];

/**
 * A promise about the future rather than a deadline. The content packages'
 * introductory rate does not break it: the step to the regular price is
 * written into the agreement on day one.
 */
export const PRICE_PROMISE = {
  headline: 'The price we agree is the price that holds.',
  body: 'What we agree in writing stays fixed for as long as we work together, even if our published prices change. There is no deadline on a quote, and nothing comes off for deciding this week.',
};

/**
 * Range used for `priceRange` in structured data: from a standard healthcare
 * reel, which is what a practice most often starts with now, to the floor of
 * the largest website. Not the single post, which describes the price of one
 * graphic rather than the price level of the business.
 */
export const PRICE_RANGE = `${rupees(CONTENT_PIECES.find((p) => p.id === 'reel')!.price)}–${rupees(BUILDS[3]!.from)}+`;
