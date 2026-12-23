/**
 * What somebody can write to us about, and the message each one starts.
 *
 * The contact page turns these into a small helper: pick one, add a line, and
 * WhatsApp opens with the message written. Nothing is sent, stored or tracked
 * by this site; the message exists only in the visitor's browser until they
 * press send in WhatsApp themselves.
 *
 * It imports nothing, so scripts/enquiries.test.mjs can run it in Node.
 */

export interface Need {
  id: string;
  /** What the visitor taps. */
  label: string;
  /** One line under it, only where the label alone would leave a doubt. */
  note?: string;
  /** The first sentence of the message. */
  opening: string;
  /** One optional question, different for each need. */
  ask: string;
  /** How the answer is introduced in the message. */
  prefix: string;
}

export const NEEDS: Need[] = [
  {
    id: 'website',
    label: 'Our first website',
    opening: "Hi CareInflow. I'd like a written quote for our first website.",
    ask: 'What do you treat?',
    prefix: 'We treat',
  },
  {
    id: 'rebuild',
    label: 'A new website on the domain we have',
    opening: "Hi CareInflow. We have a website and I'd like a quote for a completely new one on the same domain.",
    ask: 'Your website address',
    prefix: 'Our website is',
  },
  {
    id: 'content',
    label: 'Reels, posts or carousels',
    opening: "Hi CareInflow. I'd like a quote for reels and posts.",
    ask: 'What would you like to explain to patients?',
    prefix: 'We want to explain',
  },
  {
    id: 'google',
    label: 'Our Google listing',
    opening: "Hi CareInflow. I'd like help with our Google listing.",
    ask: 'What is wrong with it, if you know?',
    prefix: 'The problem is',
  },
  {
    id: 'opening',
    label: 'We are opening a new clinic',
    opening: 'Hi CareInflow. We are opening a new clinic and need to be found from the first day.',
    ask: 'When do you open?',
    prefix: 'We open in',
  },
  {
    id: 'review',
    label: 'Not sure. Tell us what you would fix first',
    note: 'The free review, below',
    opening: "Hi CareInflow. I'd like the free digital review.",
    ask: 'Your website address, if you have one',
    prefix: 'Our website is',
  },
  {
    id: 'care',
    label: 'You built our website',
    opening: 'Hi CareInflow. You built our website and I have a question about it.',
    ask: 'What do you need?',
    prefix: 'We need',
  },
];

export interface Enquiry {
  need: string;
  clinic?: string;
  city?: string;
  detail?: string;
}

const tidy = (s: string | undefined, max: number): string =>
  (s ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

/** The finished message. Leaves a prompt for whatever the visitor has not said. */
export function composeEnquiry(e: Enquiry): string {
  const need = NEEDS.find((n) => n.id === e.need) ?? NEEDS[0]!;
  const clinic = tidy(e.clinic, 80);
  const city = tidy(e.city, 60);
  const detail = tidy(e.detail, 240).replace(/[.\s]+$/, '');
  const who =
    clinic && city ? `Clinic: ${clinic}, ${city}.` : clinic ? `Clinic: ${clinic}. City: ` : city ? `City: ${city}. Clinic: ` : 'Clinic and city: ';
  return [need.opening, detail ? `${need.prefix} ${detail}.` : '', who].filter(Boolean).join(' ');
}
