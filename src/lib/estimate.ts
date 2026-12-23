/**
 * The price calculator's arithmetic and rules, with no interface in it.
 *
 * It imports nothing. The rates are passed in (see estimate-rates.ts), so the
 * same file runs in the browser without dragging pricing.ts along, and in
 * scripts/estimate.test.mjs, which checks the combinations a real practice
 * would pick. If a rule about who can buy what changes, change ALLOWED here
 * and the test will say what else has to move.
 */

/** Where the practice is starting from. This decides everything else. */
export type Situation = 'first' | 'replace' | 'no-website' | 'our-site';

export type Care = 'none' | 'google' | 'website' | 'listing';

export interface Selection {
  situation: Situation;
  /** A build id, or '' when no website is being built. */
  build: string;
  extraPages: number;
  gujarati: boolean;
  /** Only asked of a first website: a replacement keeps the domain it has. */
  domain: 'have' | 'need';
  gbpRebuild: boolean;
  /** A content package id, or 'none'. */
  content: string;
  care: Care;
}

export interface Rates {
  /** `custom` builds have a page count agreed in the scope, so nothing is added to them page by page. */
  builds: Record<string, { label: string; from: number; pages: string; listing: string; custom?: boolean }>;
  content: Record<string, { label: string; monthly: number; intro: number }>;
  introMonths: number;
  extraPage: number;
  gujarati: number;
  gbpRebuild: number;
  googleCare: { label: string; monthly: number };
  websiteCareLabel: string;
  listingCareLabel: string;
}

export interface Line {
  label: string;
  amount: number;
  /** The figure is a starting point, not the whole price. */
  from?: boolean;
  note?: string;
}

export interface Estimate {
  /** The selection after anything that does not apply has been dropped. */
  selection: Selection;
  once: Line[];
  monthly: Line[];
  /** Chosen, but with no published price. Never shown as zero or free. */
  quoted: string[];
  /** Paid to another company, in the client's own name. */
  paidToOthers: string[];
  /** Part of the price already, worth saying out loud. */
  included: string[];
  onceTotal: number;
  /** True when any one-time line is a starting point. */
  onceIsFrom: boolean;
  monthlyTotal: number;
}

interface Rules {
  build: boolean;
  extraPages: boolean;
  gujarati: boolean;
  domain: boolean;
  gbpRebuild: boolean;
  care: Care[];
}

/**
 * Who can have what. The new-websites-only policy, as a table:
 *
 * - Website Care and Google Care need a website CareInflow built, or is about to.
 * - A practice whose website was built elsewhere can have content, a listing
 *   rebuild and listing care, and nothing that touches the website.
 * - The listing rebuild is not offered beside a new website, because every
 *   package already includes the listing. Selling both would charge twice.
 */
export const ALLOWED: Record<Situation, Rules> = {
  first: { build: true, extraPages: true, gujarati: true, domain: true, gbpRebuild: false, care: ['none', 'google', 'website'] },
  replace: { build: true, extraPages: true, gujarati: true, domain: false, gbpRebuild: false, care: ['none', 'google', 'website'] },
  'no-website': { build: false, extraPages: false, gujarati: false, domain: false, gbpRebuild: true, care: ['none', 'listing'] },
  'our-site': { build: false, extraPages: true, gujarati: true, domain: false, gbpRebuild: true, care: ['none', 'google', 'website'] },
};

export const MAX_EXTRA_PAGES = 20;

const isSituation = (v: string): v is Situation => Object.hasOwn(ALLOWED, v);

/** Drop anything the situation does not allow, so no impossible total can appear. */
export function normalise(rates: Rates, raw: Partial<Selection>): Selection {
  const situation: Situation = raw.situation && isSituation(raw.situation) ? raw.situation : 'first';
  const rules = ALLOWED[situation];
  const pages = Math.floor(Number(raw.extraPages));
  const firstBuild = Object.keys(rates.builds)[0] ?? '';
  const build = rules.build ? (raw.build && Object.hasOwn(rates.builds, raw.build) ? raw.build : firstBuild) : '';
  const pagesAgreed = rates.builds[build]?.custom === true;
  return {
    situation,
    build,
    extraPages: rules.extraPages && !pagesAgreed && Number.isFinite(pages) ? Math.min(MAX_EXTRA_PAGES, Math.max(0, pages)) : 0,
    gujarati: rules.gujarati && raw.gujarati === true,
    domain: rules.domain && raw.domain === 'need' ? 'need' : 'have',
    gbpRebuild: rules.gbpRebuild && raw.gbpRebuild === true,
    content: raw.content && Object.hasOwn(rates.content, raw.content) ? raw.content : 'none',
    care: raw.care && rules.care.includes(raw.care) ? raw.care : 'none',
  };
}

export function estimate(rates: Rates, raw: Partial<Selection>): Estimate {
  const s = normalise(rates, raw);
  const once: Line[] = [];
  const monthly: Line[] = [];
  const quoted: string[] = [];
  const paidToOthers: string[] = [];
  const included: string[] = [];
  const building = s.build !== '';
  const build = building ? rates.builds[s.build] : undefined;

  if (build) {
    once.push({ label: build.label, amount: build.from, from: true, note: build.pages });
    included.push(`Your Google listing, ${build.listing.toLowerCase()}`);
    if (s.situation === 'replace') {
      included.push('Connecting the domain you already own');
      included.push('Redirects for page addresses that change');
    } else if (s.domain === 'have') {
      included.push('Connecting the domain you already own');
    }
  }
  if (s.extraPages) {
    once.push({
      label: `${s.extraPages} extra page${s.extraPages > 1 ? 's' : ''}`,
      amount: s.extraPages * rates.extraPage,
    });
  }
  if (s.gujarati && build?.custom) {
    quoted.push('Gujarati version, priced in your scope');
  } else if (s.gujarati) {
    once.push({ label: 'Gujarati version', amount: rates.gujarati, from: true, note: 'More on a larger site' });
  }
  if (s.gbpRebuild) once.push({ label: 'Google listing rebuild', amount: rates.gbpRebuild });

  const content = rates.content[s.content];
  if (content) {
    /*
     * The introductory rate is for a new client. Somebody whose website we
     * built is not one, so the calculator does not show it to them.
     */
    const isNewClient = s.situation !== 'our-site';
    monthly.push({
      label: content.label,
      amount: content.monthly,
      ...(isNewClient ? { note: `intro:${content.intro}` } : {}),
    });
  }
  if (s.care === 'google') {
    monthly.push({ label: rates.googleCare.label, amount: rates.googleCare.monthly, ...(building ? { note: 'after launch' } : {}) });
  }
  if (s.care === 'website') quoted.push(rates.websiteCareLabel);
  if (s.care === 'listing') quoted.push(rates.listingCareLabel);

  if (building) {
    paidToOthers.push(
      s.situation === 'first' && s.domain === 'need'
        ? 'A new domain, registered in your name and paid to the registrar each year'
        : 'Your domain renewal, as you pay it now',
    );
    paidToOthers.push('Hosting, if your provider charges for it');
    if (s.situation === 'first' && s.domain === 'need') quoted.push('Help registering the domain, if you want it');
  }

  return {
    selection: s,
    once,
    monthly,
    quoted,
    paidToOthers,
    included,
    onceTotal: once.reduce((n, l) => n + l.amount, 0),
    onceIsFrom: once.some((l) => l.from),
    monthlyTotal: monthly.reduce((n, l) => n + l.amount, 0),
  };
}

/** How each situation reads inside a message. */
const SITUATION_SENTENCE: Record<Situation, string> = {
  first: 'We need our first website.',
  replace: 'We have a website and want a completely new one on the same domain.',
  'no-website': 'We do not need a website right now.',
  'our-site': 'You built our website.',
};

/** The WhatsApp message a visitor can read and edit before sending. */
export function estimateMessage(e: Estimate, money: (n: number) => string): string {
  const picked = [...e.once.map((l) => l.label), ...e.monthly.map((l) => `${l.label} each month`), ...e.quoted.filter((q) => !q.startsWith('Help '))];
  const totals = [
    e.onceTotal ? `${e.onceIsFrom ? 'from ' : ''}${money(e.onceTotal)} once` : '',
    e.monthlyTotal ? `${money(e.monthlyTotal)} a month` : '',
  ].filter(Boolean);
  return [
    "Hi CareInflow. I'd like a written quote.",
    SITUATION_SENTENCE[e.selection.situation],
    picked.length ? `I picked: ${picked.join(', ')}.` : '',
    totals.length ? `Your calculator showed ${totals.join(' and ')}.` : '',
    'Clinic name and city: ',
  ]
    .filter(Boolean)
    .join(' ');
}
