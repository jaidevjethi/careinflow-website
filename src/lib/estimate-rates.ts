/**
 * The calculator's rates, taken from pricing.ts and nowhere else. Kept apart
 * from estimate.ts so the browser never downloads the whole price file. The
 * relative imports carry their extension so Node can run this in the tests.
 */
import {
  BUILDS,
  CONTENT_INTRO_MONTHS,
  CONTENT_PACKAGES,
  GOOGLE_CARE,
  LISTING_CARE,
  ONE_TIME_ITEMS,
  WEBSITE_CARE,
  packageLabel,
} from '../config/pricing.ts';
import type { Rates } from './estimate.ts';

const once = (start: string): number => {
  const item = ONE_TIME_ITEMS.find((i) => i.item.startsWith(start));
  if (!item) throw new Error(`No one-time price starts with "${start}" in pricing.ts`);
  return item.price;
};

export const ESTIMATE_RATES: Rates = {
  builds: Object.fromEntries(
    BUILDS.map((b) => [b.id, { label: b.label, from: b.from, pages: b.pages, listing: b.stack.listing, ...(b.custom ? { custom: true } : {}) }]),
  ),
  content: Object.fromEntries(
    CONTENT_PACKAGES.map((p) => [p.id, { label: `${p.name} (${packageLabel(p)})`, monthly: p.monthly, intro: p.intro }]),
  ),
  introMonths: CONTENT_INTRO_MONTHS,
  extraPage: once('Extra treatment'),
  gujarati: once('Gujarati version'),
  gbpRebuild: once('Google Business Profile rebuild'),
  googleCare: { label: GOOGLE_CARE.name, monthly: GOOGLE_CARE.monthly },
  websiteCareLabel: WEBSITE_CARE.name,
  listingCareLabel: LISTING_CARE.name,
};
