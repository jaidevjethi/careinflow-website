/**
 * Commercial policy: what CareInflow builds, for whom, and what stays the
 * client's. The single source for every page, FAQ and llms.txt that states a
 * rule about eligibility, domains, hosting or the free review.
 *
 * Plain-language version for people and other tools (the Instagram system reads
 * it too): docs/context/business-policy.md. Change both together.
 *
 * THE RULE THAT CHANGED ON 2026-12-23. New website work is new websites only.
 * CareInflow does not repair, finish, take over or maintain a website somebody
 * else built. Agreements made before that date are honoured as they were
 * written; this governs what is offered from now on.
 *
 * Say it as an offer, not a refusal. A practice with an old website is one of
 * the best clients there is. The page tells them what they keep and what they
 * get; the short list of what we do not take on sits once on the page where
 * somebody would otherwise ask for it, and nowhere else.
 */

/* -------------------------------------------------------------------------
 * New websites only
 * ---------------------------------------------------------------------- */

export const REBUILD = {
  headline: 'Already have a website? Keep your domain.',
  line: 'We build your new website from the ground up.',
  /** The whole offer in two sentences, wherever one paragraph is all there is room for. */
  short:
    'If you already have a website, you keep your domain name and we build a completely new website on it. We look at what your current site does well first, so nothing useful is lost.',
  keeps: [
    { title: 'Your domain name', text: 'The address patients already know stays the same.' },
    { title: 'Your business email', text: 'We leave it exactly where it is. Moving a website does not mean moving email.' },
    { title: 'Page addresses that already work', text: 'Where a page brings people in, we keep its address or redirect it to the new one.' },
    { title: 'Your own words and photographs', text: 'Anything you own and want to keep comes across, within your page limit.' },
  ],
  isNew: [
    { title: 'The design', text: 'Planned for your practice and for a phone screen.' },
    { title: 'The code', text: 'Written new. We do not build on top of the old site.' },
    { title: 'The pages', text: 'Chosen from what your patients need to know, not copied from the old menu.' },
  ],
  /** Said once, plainly, where a visitor would otherwise ask. */
  notOffered: [
    'Repairs or edits to a website someone else built',
    'WordPress, theme or plugin support',
    'Finishing a project another developer started',
  ],
  /** When a rebuild is the wrong answer. Keeps the offer honest. */
  honest:
    'If your current website is doing its job, we will tell you that and suggest something smaller, or nothing.',
  risk:
    'Search results can move for a while after any website is replaced, even when it is done carefully. We redirect every address that changes and check them after launch, but nobody can promise that rankings or traffic stay the same.',
};

/** How a replacement runs. Four steps, in the order they happen. */
export const REBUILD_STEPS: Array<{ title: string; text: string }> = [
  {
    title: 'List what is there',
    text: 'Every page on the old site, which ones Google shows, what your domain settings are, and what else depends on them, email included.',
  },
  {
    title: 'Agree what stays',
    text: 'Which addresses, words and photographs come across, and where each old address will lead. In writing, before design starts.',
  },
  {
    title: 'Build the new site separately',
    text: 'Your current website stays up and unchanged while we work. You see the new one privately first.',
  },
  {
    title: 'Switch, then check',
    text: 'We point your domain at the new site, test every redirect, and keep a way back to the old one until you are happy.',
  },
];

/* -------------------------------------------------------------------------
 * Who owns what, and who pays whom
 * ---------------------------------------------------------------------- */

export interface OwnedThing {
  item: string;
  /** What it is, for somebody who has never bought one. */
  plain: string;
  owner: string;
  paidTo: string;
  /** What CareInflow does about it. */
  ours: string;
}

export const OWNERSHIP: OwnedThing[] = [
  {
    item: 'Domain name',
    plain: 'The address people type, such as yourclinic.com.',
    owner: 'You',
    paidTo: 'The registrar, every year',
    ours: 'We connect the one you own. If you need a new one, it is registered in your name.',
  },
  {
    item: 'Domain settings (DNS)',
    plain: 'The signposts that tell your domain where your website and email live.',
    owner: 'You',
    paidTo: 'Usually included with the domain',
    ours: 'We change only what the website needs, and note everything first so it can be put back.',
  },
  {
    item: 'Hosting',
    plain: 'Where the website’s files are kept so that people can open it.',
    owner: 'You',
    paidTo: 'The hosting provider, if there is a charge',
    ours: 'We recommend one that suits your site, set it up in your account and deploy to it.',
  },
  {
    item: 'The website',
    plain: 'The design, the code and the words.',
    owner: 'You',
    paidTo: 'CareInflow, once',
    ours: 'We design it, write it, build it and hand it over.',
  },
  {
    item: 'Business email',
    // No sample address with an @ in it: Cloudflare hides anything shaped like
    // one from robots, which left a gap in this sentence for those that read it.
    plain: 'An address that ends in your clinic’s own name, in place of a Gmail one.',
    owner: 'You',
    paidTo: 'The email provider',
    ours: 'We leave it alone. Setting up or moving email is quoted separately.',
  },
  {
    item: 'Google Business Profile',
    plain: 'Your clinic’s listing on Google Search and Maps.',
    owner: 'You',
    paidTo: 'Nobody. Google does not charge for it',
    ours: 'You give us access as a manager. You stay the owner.',
  },
  {
    item: 'Search Console and statistics',
    plain: 'Google’s report on how people find your website.',
    owner: 'You',
    paidTo: 'Nobody',
    ours: 'We set it up in your account and show you where to look.',
  },
];

/** The four situations a domain question comes in. */
export const DOMAIN_SITUATIONS: Array<{ question: string; answer: string }> = [
  {
    question: 'I already have a domain',
    answer:
      'Keep it. You either give us limited access through your registrar, or we send you the exact settings and you make the change yourself. We never need your personal password, and there is no need to transfer the domain to us.',
  },
  {
    question: 'I need a new domain',
    answer:
      'It is registered in your own name, with your own email and card, so the renewal notices come to you. You pay the registrar directly. If you would like us to help choose and set it up, we quote that before we start.',
  },
  {
    question: 'I have a website and business email on it',
    answer:
      'Before anything changes we write down every setting your email depends on. Moving the website does not move the email, and your messages keep arriving throughout.',
  },
  {
    question: 'I have lost access to my domain',
    answer:
      'That has to be sorted out first, because only the person who controls a domain can point it anywhere. We can tell you who to contact and what they will ask for. Whether the account is recovered is the registrar’s decision, and longer help is quoted separately.',
  },
];

export const IF_YOU_LEAVE =
  'Your website stays online, and the domain, hosting and Google accounts are already in your name. We hand over the files and the notes another developer would need, and that is the end of it.';

/* -------------------------------------------------------------------------
 * The free review: a first look, with edges
 *
 * It used to promise six areas, "three to five pages", the three clinics
 * ranking above you and AI answer readiness, free, to anyone who sent a name.
 * That is most of a paid audit from a studio of one. The Instagram posts that
 * send people here promise "your reviews, Google profile and website, in two
 * working days, free", and this keeps exactly that promise and no larger one.
 * ---------------------------------------------------------------------- */

export const REVIEW = {
  name: 'Free digital review',
  time: 'two working days',
  covers: [
    'Whether Google shows the right name, number, address and hours',
    'What your recent Google reviews say to a new patient',
    'Whether your website opens and reads properly on a phone',
    'How easily a patient can call, message or book',
  ],
  result: 'A short written note: what already works, and the one or two things worth fixing first.',
  edge:
    'It is a first look, not a full audit. Search research, a study of nearby practices and a page plan are part of a paid project.',
};

/* -------------------------------------------------------------------------
 * Where we work
 *
 * One studio, in Mehsana. The work runs in writing, so where the practice is
 * matters less than it looks. Gujarat first, then the rest of India, then
 * abroad (founder, 2026-12-23).
 * ---------------------------------------------------------------------- */

export const REACH = {
  short: 'Studio in Mehsana. Working with practices across Gujarat, the rest of India and abroad.',
  how: 'The work runs in writing, on WhatsApp and email, so it goes the same way whichever city you are in.',
  photos: 'If you need photographs, we give you a shot list for a photographer near you, or quote a visit.',
};

/* -------------------------------------------------------------------------
 * The rules our clients publish under
 *
 * On 6 October 2026 the National Medical Commission issued guidelines on
 * advertising, in force the same day. Read from the notice itself on
 * 2026-12-23. They bind doctors on the National or a State Medical Register,
 * and clinical establishments alongside their own State law; dentists and
 * physiotherapists answer to their own councils. Five of them shape what this
 * site offers:
 *
 *   - 8.1 (ii) and (xi): a registered doctor shall not "engage any third party
 *     for marketing medical services", and nobody may do for a doctor what the
 *     doctor may not do. 8.1 (viii) then regulates how agencies are paid. So for
 *     a registered doctor we make information, which teaches, announces or states
 *     a fact, and we turn down promotion. The pages say "content" and "teaching"
 *     because that is what the work is (reread from the text, 2026-12-24).
 *   - 8.1 (xii): no manipulating rankings or visibility to give a misleading
 *     impression. Another reason for no bought links or reviews.
 *   - 3.2 (Explanation V): a registered doctor may not request or share
 *     patient testimonials, endorsements or reviews for professional promotion
 *     on social media. So we never sell "ask every patient for a review" as a
 *     default, and never publish a doctor's testimonials without checking.
 *   - 8.1 (viii): an agency's pay may not be tied to procuring patients. Our
 *     prices are for work, never per enquiry.
 *   - 4.4: using an agency does not move the responsibility off the doctor.
 *
 * Owner's rule, separate from this: the guidelines do not govern CareInflow's
 * own posts. They do govern what we make for doctors.
 * ---------------------------------------------------------------------- */

export const NMC = {
  title: 'Guidelines on Ethical Advertising and Public Communication',
  date: '6 October 2026',
  notice: 'https://www.nmc.org.in/whats-new/download/1874',
  guide: '/resources/nmc-advertising-guidelines',
  /**
   * Founder, 2026-12-23: teach what a doctor CAN do, and that the rules favour
   * the ones who explain things well. Never "loophole" or "workaround". Where a
   * clause is unclear, the page says to ask the council; it never guesses.
   */
  headline: 'The new rules favour doctors who explain things well.',
  short:
    'Since October 2026 a registered doctor cannot promote with testimonials, success rates or “No. 1”. When nobody may shout, the doctor who explains is the one patients hear. This is still open to you:',
  line: 'Since October 2026 a registered doctor cannot promote with testimonials, success rates or “No. 1”. Teaching, facts and clear information are still open to you, and they are what patients trust. That is the work we do.',
  /** Permitted, with the clause each one rests on. Read from the notice itself. */
  canDo: [
    { title: 'Teach', text: 'Explain a condition, a procedure or what to do afterwards, without asking people to come to you.', clause: '5.1' },
    { title: 'Announce', text: 'A new practice, a new address, days you are away, the day you are back.', clause: '8.2 and 9.3' },
    { title: 'Publish your charges', text: 'Consultation fees and packages, stated as facts.', clause: '8.1 (x) and 9.3' },
    { title: 'State what you have', text: 'Departments, equipment, emergency services and accreditation, without comparing yourself to anyone.', clause: '3.2 and 8.3' },
    { title: 'List your doctors', text: 'On a hospital website: names, qualifications, specialties, registration details and availability.', clause: '9.1' },
    { title: 'Sign what you post', text: 'Your name, qualification and registration number belong on every post.', clause: '3.2' },
  ],
};
