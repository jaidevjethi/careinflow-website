/**
 * What OTHER companies publish for clinic and hospital websites in India.
 *
 * Not our prices: those are in pricing.ts, and the two never mix. This file
 * exists so that the guide on cost can put the market beside our list with a
 * date on it, and so that a refresh changes every place at once.
 *
 * READ, NOT ESTIMATED. Each range is the lowest and the highest figure printed
 * on the public pages listed in SOURCES on the day in READ_ON. The exact lines
 * are in docs/private (they name other businesses and are not ours to publish
 * word for word). To refresh: open every source again, replace the numbers and
 * READ_ON together, and read the guide once.
 */
import { rupees } from './pricing';

export const READ_ON = '24 December 2026';

interface Range {
  from: number;
  to: number;
}

export const MARKET = {
  /** Five to ten pages for one doctor. Three publishers. */
  small: { from: 8000, to: 40000 },
  /** A clinic site with treatment pages, or booking. Four publishers. */
  clinic: { from: 15000, to: 250000 },
  /** Sold as a hospital website. Two publishers. */
  hospital: { from: 150000, to: 650000 },
  /** Any kind of small business website, once. Hostinger, February 2026. */
  freelancer: { from: 10000, to: 80000 },
  agency: { from: 50000, to: 200000 },
  /** A year. Hostinger, February 2026. */
  builder: { from: 2000, to: 6000 },
  domain: { from: 500, to: 1500 },
  hosting: { from: 2000, to: 8000 },
  upkeep: { from: 1500, to: 15000 },
} as const satisfies Record<string, Range>;

export type MarketKey = keyof typeof MARKET;

/** "₹8,000 to ₹40,000" */
export const marketRange = (key: MarketKey): string => `${rupees(MARKET[key].from)} to ${rupees(MARKET[key].to)}`;

/** The agencies whose own price pages were read. None has any connection with us. */
export const SOURCES = ['Global IT Solutions Group', 'Codingclave', 'Harvee Healthcare', 'ColorWhistle'];

export const GENERAL_SOURCE = {
  name: 'Hostinger’s guide for India',
  date: 'February 2026',
  url: 'https://www.hostinger.com/in/tutorials/website-cost',
};

/**
 * The same ranges for copy that cannot import TypeScript: `{{marketSmall}}` in
 * frontmatter becomes "₹8,000 to ₹40,000". Resolved in lib/prices.ts.
 */
export const MARKET_TOKENS: Record<string, string> = Object.fromEntries(
  (Object.keys(MARKET) as MarketKey[]).map((k) => [`market${k.charAt(0).toUpperCase()}${k.slice(1)}`, marketRange(k)]),
);
