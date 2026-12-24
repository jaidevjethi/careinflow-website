/**
 * Single source of truth for business facts, URLs, and navigation.
 * Canonical URLs always use CANONICAL_HOST, including on the GitHub Pages
 * mirror, so search engines treat one host as the one real site.
 *
 * That host is the **www** subdomain. Cloudflare serves the site there and
 * 301s the apex to it, so a canonical on the bare domain pointed every page
 * at a URL that redirects — telling Google the preferred address is one it
 * has to be forwarded away from. Change this and the canonicals, `og:url`,
 * sitemap, robots.txt, llms.txt and every JSON-LD `@id` move with it.
 */

// Declared in a leaf module so a browser script can import the host on its
// own without pulling this file’s computed exports in behind it. See the
// note in config/canonical-host.ts. This stays the place to import it from.
import { CANONICAL_HOST } from './canonical-host';

export { CANONICAL_HOST };

/**
 * True only for the build that is actually served on CANONICAL_HOST.
 *
 * The GitHub Pages mirror publishes the same 37 pages on a second host. Their
 * canonicals point here, which is most of the defence, but a canonical is a
 * hint and a second crawlable copy of a small site is a liability with no
 * upside — the mirror exists as a deploy fallback, not as an audience. On a
 * non-canonical build every page goes out `noindex, follow` and robots.txt
 * disallows everything, so production is the only copy that can be indexed.
 *
 * `import.meta.env.SITE` is whatever `site` was set to in astro.config, which
 * the mirror workflow overrides via the SITE environment variable.
 */
export const IS_CANONICAL_HOST = import.meta.env.SITE === CANONICAL_HOST;

export const BUSINESS = {
  name: 'CareInflow',
  legalName: 'CareInflow',
  /**
   * The same name as people type and hear it, for the structured data only.
   * On 2026-12-24 Google "corrected" a search for CareInflow to Careerflow, a
   * different company, and showed careinflow.com where the site's name goes.
   */
  otherNames: ['Care Inflow'],
  tagline: 'Website design, content and Google profiles for doctors, clinics and hospitals',
  founder: 'Jaidev Jethi',
  /**
   * WhatsApp is the route the site pushes first — it is how clinic owners here
   * reach a supplier, and a message gets answered faster than an inbox ever
   * does. The phone is the same number.
   *
   * BOOKING_URL below is no longer the quiet third option it was. Since
   * 2026-08-26 it is a button in the /contact hero and a section of its own,
   * and the funnel treats booking as a genuine second route rather than a
   * footer link (see the careinflow-funnel skill).
   *
   * If you add another route, search for "two" first — several pages state the
   * count as a fact. Promoting this one already meant correcting /contact's own
   * lede, which opened "No form and no slide deck".
   */
  /** E.164, displayed as +91 97734 56668 */
  phone: '+919773456668',
  phoneDisplay: '+91 97734 56668',
  /**
   * The mailbox behind the Google account that owns the Business Profile.
   *
   * Published in structured data and in llms.txt, because a LocalBusiness that
   * declares no way to write to it is a thinner entity than one that does, and
   * because directories that hold a different address need a source to be
   * corrected against. Deliberately NOT promoted as a contact route in the
   * page copy: the funnel is WhatsApp first by design, and an inbox competing
   * with it would slow the one thing that gets answered same-day.
   */
  email: 'careinflow.support@gmail.com',
  address: {
    street: 'F-27, Platinum Plaza, Radhanpur Rd',
    locality: 'Mehsana',
    region: 'Gujarat',
    postalCode: '384005',
    country: 'IN',
  },
  /**
   * Studio coordinates, taken from the Google Business Profile pin itself so
   * the schema and the listing agree. They were 23.5985, 72.3693 until the
   * listing existed to check against — 2.9km out, which is a different part
   * of Mehsana. A `LocalBusiness` whose geo disagrees with its own listing is
   * publishing a contradiction about the one fact local search is built on.
   */
  geo: { latitude: 23.6174258, longitude: 72.3491067 },
  /**
   * Published hours. Stated because a LocalBusiness without them is a weaker
   * local-search entity, and because a doctor deciding when to ring should
   * not have to guess.
   */
  hours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '11:00',
    closes: '19:30',
  },
  /**
   * Cities and towns served, largest healthcare markets first.
   *
   * The order is a decision, not geography (founder, 2026-12-23): CareInflow
   * wants to be found by practices across Gujarat, not only near the studio.
   * It used to open with Mehsana and run outward, and Surat and Vadodara, two
   * of the three biggest markets in the state, were not on it at all.
   *
   * Places served, never places staffed: there is one studio, in Mehsana.
   * Every name here must have a page at `/areas/<lowercased>`, because the
   * footer links all of them. `check-areas.mjs` fails the build otherwise.
   */
  serviceAreas: [
    'Ahmedabad',
    'Surat',
    'Vadodara',
    'Rajkot',
    'Gandhinagar',
    'Anand',
    'Mehsana',
    'Palanpur',
    'Patan',
    'Visnagar',
    'Unjha',
    'Kalol',
    'Siddhpur',
  ],
} as const;

/**
 * Opening hours as a reader sees them, derived from `BUSINESS.hours` rather
 * than written out again.
 *
 * The day range used to be the string "Monday to Saturday", typed by hand into
 * the footer, /contact and llms.txt while the times came from config. So when
 * the hours changed, three pages kept the old days and the schema had the new
 * ones — the same drift the address had, and the reason a listing and a site
 * stop agreeing. Both now come from one place.
 *
 * 24-hour values stay in `BUSINESS.hours` because that is what schema.org's
 * `openingHoursSpecification` requires. These are for prose only.
 */
const clock = (t: string): string => {
  const [h = '0', m = '00'] = t.split(':');
  const hour = Number(h);
  const suffix = hour < 12 ? 'am' : 'pm';
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelve}${m === '00' ? '' : `:${m}`}${suffix}`;
};

/** "Monday to Friday" — first and last of the open days. */
export const HOURS_DAYS = `${BUSINESS.hours.days[0]} to ${BUSINESS.hours.days.at(-1)}`;

/** "11am to 7:30pm" */
export const HOURS_TIMES = `${clock(BUSINESS.hours.opens)} to ${clock(BUSINESS.hours.closes)}`;

/** "11am to 7:30pm, Monday to Friday" */
export const HOURS_LABEL = `${HOURS_TIMES}, ${HOURS_DAYS}`;

export const WHATSAPP_URL = `https://wa.me/${BUSINESS.phone.replace('+', '')}`;

/**
 * The studio's Instagram. A profile, not a contact route — it is deliberately
 * kept out of the "Reach us" list, which states three ways to reach the studio
 * and is quoted as a count elsewhere.
 */
export const INSTAGRAM_URL = 'https://www.instagram.com/careinflowindia/';
export const INSTAGRAM_HANDLE = '@careinflowindia';

/**
 * Scheduling link, for visitors who would rather book a time than send a
 * message.
 *
 * The event itself, not the profile page that lists every event type. The
 * embedded calendar on /contact has to name one event, and a footer link that
 * landed somewhere else would make the two controls behave differently for no
 * reason a visitor could see.
 *
 * Linked, never embedded, and that was tested rather than assumed. The
 * calendar was put in a frame on /contact and at the width that section allows
 * it measured 880x700 and never resized itself, so the booking UI scrolled
 * inside its own box. Their page is responsive and gets the whole viewport.
 *
 * Every link to it opens in a new tab, and because nothing of Calendly's loads
 * here, public/_headers needs no script or frame host for them and /privacy can
 * go on saying the site runs no third-party scripts but Clarity.
 */
export const BOOKING_URL = 'https://calendly.com/careinflow/1-on-1-meeting';

/**
 * The Google Business Profile listing.
 *
 * This is the `cid` form rather than the `maps.app.goo.gl` short link or the
 * long `/maps/place/…` URL. The short link is a redirect that Google can
 * retire; the long one carries a session token and a viewport that change
 * every time it is copied. The CID is the listing's permanent identifier, so
 * it is the form that belongs in structured data.
 */
export const GBP_URL = 'https://www.google.com/maps?cid=4850821887290042955';

/** Place feature id, for the embed and anything else that needs the pin. */
export const GBP_PLACE_ID = '0x395c43110e8cd923:0x435194ce449cea4b';

/**
 * The Open Location Code the listing itself publishes. Read off the profile
 * rather than derived, so it is the same string Google prints — a second,
 * independent way to state where this studio is that does not depend on the
 * street address being parsed correctly.
 */
export const PLUS_CODE = 'J88X+XJ Mehsana, Gujarat';

/**
 * Profiles published in `sameAs`. Only list a profile that exists and has real
 * content on it. An empty page costs more trust than an absent one, and a
 * studio that sells Google Business Profile management is judged on its own.
 *
 * `sameAs` is for pages that *are* the entity somewhere else — a listing, a
 * profile, a page a search engine can reconcile against this one. It held a
 * wa.me link once, which is a click-to-chat handoff rather than a page about
 * CareInflow, and asserted an identity that did not exist at that URL.
 *
 * Instagram qualifies on that test — it is a page about the studio, not a
 * handoff — and it was checked live (HTTP 200) before being added here.
 */
export const PROFILES: string[] = [GBP_URL, INSTAGRAM_URL];

export const whatsappWithMessage = (text: string): string =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;

/**
 * Opens WhatsApp on the visitor's own list of contacts, with a text to forward.
 * Not a message to us: there is no number in it, and it is not counted as one.
 */
export const whatsappShare = (text: string): string => `https://wa.me/?text=${encodeURIComponent(text)}`;

/**
 * WhatsApp openings. Each page starts the conversation with the message that
 * matches what the visitor was just reading, short enough to read before
 * sending, and ends where they type.
 *
 * Nothing personal is ever put in one: these are URLs. No patient details, and
 * nothing a page has learned about the visitor.
 */
export const PREFILLS = {
  default: "Hi CareInflow. I'd like the free digital review for my clinic. Clinic name and city: ",
  /** The main ask, sitewide. */
  quote: "Hi CareInflow. I'd like a written quote. What we need: ",
  website: "Hi CareInflow. I'd like a written quote for a new website. Clinic name and city: ",
  rebuild:
    "Hi CareInflow. We already have a website and want a completely new one on the same domain. Our website is: ",
  opening: "Hi CareInflow. We are opening a new clinic and need a website and a Google listing. City and opening month: ",
  gbp: "Hi CareInflow. I'd like help with my clinic's Google listing. Clinic name and city: ",
  seo: "Hi CareInflow. I'd like to ask about Local SEO & Google Care. Clinic name and city: ",
  /** For websites CareInflow built. The page it sits on says so. */
  care: "Hi CareInflow. You built our website and I'd like to ask about Website Care. Clinic name: ",
  pricing: "Hi CareInflow. I'd like a written quote. What we need: ",
  work: "Hi CareInflow. I've seen your work and I'd like a written quote. Clinic name and city: ",
  content: "Hi CareInflow. I'd like a quote for reels and posts. Clinic name and city: ",
  /** The sample-video offer: the next thing they send is the clip. */
  reel: "Hi CareInflow. I have a video I'd like turned into a reel. I'll send the topic and the clip here. Clinic name: ",
  domain: "Hi CareInflow. I have a question about my domain and website: ",
  abroad: "Hi CareInflow. My practice is outside India and I'd like a written quote. Country, and what we need: ",
} as const;

export type PrefillKey = keyof typeof PREFILLS;

export const whatsappFor = (key: PrefillKey = 'default'): string =>
  whatsappWithMessage(PREFILLS[key]);

/*
 * "Work", at /work/. It was labelled "Portfolio" until 2026-12-23. Change the
 * label if you must, never the path: those URLs are indexed.
 *
 * Services opens the menu below rather than linking straight to /services.
 */
export const NAV_ITEMS = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Resources', href: '/resources' },
] as const;

/**
 * The Services menu: every service page, grouped by the three things the
 * studio does. Websites lead: they are the larger project, and what most
 * practices arrive looking for.
 *
 * The labels are the words a doctor would type, not ours (2026-12-24). They are
 * also the link text on every page, which is one of the few plain signals a
 * search engine gets about what a page is for. "Healthcare websites" and
 * "Replace your website" said neither "design" nor "redesign", and nobody
 * searches for them.
 */
export const SERVICE_MENU = [
  {
    group: 'Websites',
    items: [
      { label: 'Website design', href: '/services/healthcare-websites', note: 'New websites for doctors, clinics and hospitals' },
      { label: 'Website redesign', href: '/services/website-rebuild', note: 'A new one, on the domain you own' },
      { label: 'Website care', href: '/services/website-care', note: 'Upkeep, for websites we built' },
    ],
  },
  {
    group: 'Content',
    items: [
      { label: 'Social media content', href: '/services/healthcare-content', note: 'Reels, posts and carousels each month' },
      { label: 'Reel editing', href: '/services/reel-editing', note: 'One reel at a time' },
    ],
  },
  {
    group: 'Google',
    items: [
      { label: 'Google Business Profile', href: '/services/google-business-profile', note: 'Your listing, set up or rebuilt' },
      { label: 'Local SEO', href: '/services/local-seo', note: 'Monthly work on being found' },
    ],
  },
] as const;

export const FOOTER_GROUPS = [
  {
    title: 'Services',
    links: [
      { label: 'Website design', href: '/services/healthcare-websites' },
      { label: 'Website redesign', href: '/services/website-rebuild' },
      { label: 'Social media content', href: '/services/healthcare-content' },
      { label: 'Reel editing', href: '/services/reel-editing' },
      { label: 'Google Business Profile', href: '/services/google-business-profile' },
      { label: 'Local SEO', href: '/services/local-seo' },
      { label: 'Website care', href: '/services/website-care' },
    ],
  },
  {
    title: 'By specialty',
    links: [
      { label: 'Hospital websites', href: '/specialties/multi-specialty-hospitals' },
      { label: 'Dental websites', href: '/specialties/dental-clinics' },
      { label: 'Skin clinic websites', href: '/specialties/dermatology-clinics' },
      { label: 'Eye clinic websites', href: '/specialties/ophthalmology-clinics' },
      { label: 'Physiotherapy websites', href: '/specialties/physiotherapy-clinics' },
      { label: 'Laboratory websites', href: '/specialties/diagnostic-centres' },
      { label: 'All specialties', href: '/specialties' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { label: 'Work', href: '/work' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'About', href: '/about' },
      { label: 'How a project runs', href: '/process' },
      { label: 'Your domain and accounts', href: '/website-ownership' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Contact', href: '/contact' },
      { label: 'Check your Google listing', href: '/resources/google-listing-check' },
      { label: 'What a website costs', href: '/resources/clinic-website-cost-india' },
      { label: 'How to choose a designer', href: '/resources/how-to-choose-a-clinic-website-designer' },
      { label: 'Questions', href: '/faq' },
      { label: 'All guides', href: '/resources' },
      { label: 'Practices outside India', href: '/international' },
      { label: 'Privacy', href: '/privacy' },
    ],
  },
] as const;
