/**
 * Content design CareInflow can show without asking anyone: its own posts.
 *
 * Until 2026-12-23 the only evidence that this studio can design content was
 * two links to clients' Instagram accounts. Clients' posts still need their
 * permission before an image of one appears here (docs/context/proof-library.md),
 * but these were written, designed and published by CareInflow, for CareInflow.
 *
 * Only posts that are already public go in this file, or one the founder has
 * said may be here first. The social studio's unpublished calendar never does.
 */
import type { ImageMetadata } from 'astro';
import { TOTAL_CLINICS } from '@/config/city-data';
import reviews1 from '@/assets/content/reviews-01.webp';
import reviews2 from '@/assets/content/reviews-02.webp';
import reviews3 from '@/assets/content/reviews-03.webp';
import reviews4 from '@/assets/content/reviews-04.webp';
import reviews5 from '@/assets/content/reviews-05.webp';
import reviews6 from '@/assets/content/reviews-06.webp';
import reviews7 from '@/assets/content/reviews-07.webp';
import reviews8 from '@/assets/content/reviews-08.webp';
import reviews9 from '@/assets/content/reviews-09.webp';
import opdTimetable from '@/assets/content/opd-timetable-en.webp';
import physioQuestions from '@/assets/content/physio-questions-hi.webp';
import websiteCheck from '@/assets/content/website-check-gu.webp';
import aiAnswers from '@/assets/content/ai-answers-en.webp';
import labQuestions from '@/assets/content/lab-questions-hi.webp';
import oneClip from '@/assets/content/one-clip-hi.webp';

export interface Slide {
  src: ImageMetadata;
  alt: string;
  /** The slide as Instagram plays it: a few seconds, no sound, about 90KB. */
  film?: string;
  /** Seconds into the film at which the drawing is complete, as on the still. */
  rest?: number;
  /** It asks for a message, so on the website it opens one. */
  asks?: boolean;
}

/** Made by scripts/carousel-films.mjs from the finished posts. */
const FILMS = import.meta.glob<string>('/src/assets/carousels/*/*.mp4', { eager: true, import: 'default' });
const STILLS = import.meta.glob<ImageMetadata>('/src/assets/carousels/*/*.webp', { eager: true, import: 'default' });
function asset<T>(from: Record<string, T>, name: string, n: number, kind: string): T {
  const path = `/src/assets/carousels/${name}/${String(n).padStart(2, '0')}.${kind}`;
  const found = from[path];
  if (!found) throw new Error(`No ${path}. Make it with scripts/carousel-films.mjs`);
  return found;
}
const counted = (n: number) => asset(FILMS, 'counted', n, 'mp4');
/** A slide whose still and film were made together. */
const slide = (name: string, n: number, alt: string): Slide => ({ src: asset(STILLS, name, n, 'webp'), film: asset(FILMS, name, n, 'mp4'), alt });

/**
 * One complete carousel, slide by slide, built on our own count of clinics.
 *
 * Pages show the first six. Slides 7 and 8 tell a clinic to ask every patient
 * for a review, which a doctor on the medical register may no longer do for
 * promotion on social media (config/policy.ts, NMC). Do not put them back on
 * the site as advice.
 */
export const REVIEWS_CAROUSEL: Slide[] = [
  { src: reviews1, film: counted(1), rest: 5.9, alt: '“You have 4.9 stars? So does half the town.” A list of clinics, every one rated 4.9.' },
  { src: reviews2, film: counted(2), rest: 6.5, alt: '“Find your city. A normal clinic there has 4.9 stars.” Eight cities of Gujarat, all at 4.9.' },
  { src: reviews3, film: counted(3), rest: 6.5, alt: '“In Mehsana alone, 128 clinics have a perfect 5.” One dot for each of 283 rated clinics.' },
  { src: reviews4, film: counted(4), rest: 5.6, alt: '“Now look at the number next to the stars.” A bar chart of reviews for a normal clinic, from 48 in Mehsana to 466 in Ahmedabad.' },
  { src: reviews5, film: counted(5), rest: 5.3, alt: '“One angry patient can pull you down.” With 7 reviews the rating falls to 4.4; with 241 it stays at 4.7.' },
  { src: reviews6, film: counted(6), rest: 7.9, alt: '“How many reviews are normal for you?” A table for child, physiotherapy, skin and ENT clinics in three cities.' },
  { src: reviews7, alt: '“Ask 10 patients every week.” If two of them write, that is about 104 reviews in a year.' },
  { src: reviews8, alt: '“Say just this at the counter.” A sentence in Gujarati asking a patient to write about their visit on Google.' },
  { src: reviews9, film: counted(9), asks: true, alt: '“What do patients see on your Google page?” Jaidev Jethi, founder, with the WhatsApp number.' },
];

export interface Carousel {
  id: string;
  /** What we did for it, said the way we would say it. */
  title: string;
  about: string;
  slides: Slide[];
}

/**
 * Three carousels about one subject, in the order they went out on Instagram
 * (23, 24 and 25 December 2026). One counts, one reads research, one writes the
 * words: the three things this studio can put in a post.
 */
export const CAROUSELS: Carousel[] = [
  {
    id: 'counted',
    title: 'We count',
    about: `How ${TOTAL_CLINICS} clinics look to a patient on Google, in eight cities of Gujarat.`,
    slides: [...REVIEWS_CAROUSEL.slice(0, 6), REVIEWS_CAROUSEL[8]!],
  },
  {
    id: 'research',
    title: 'We read the research',
    about: 'Why good doctors get bad reviews. Two American studies, in everyday words.',
    slides: [
      slide('research', 1, '“Why do good doctors get bad reviews?” One-star bubbles hit the clock, the phone and the counter bell. None of them touches the doctor.'),
      slide('research', 2, '“Patients complain 2x more about the clinic than the treatment.” Slips of paper fall into three trays, and the clinic’s tray is the fullest.'),
      slide('research', 3, '“See the difference in 100 comments.” Of each hundred, 20 were bad about treatment, 31 about behaviour and 40 about the clinic.'),
      slide('research', 4, '“Doctors with better stars had 5 things. Only 1 was knowledge.” Easy to book, time given, waiting time, behaviour, knowledge. From 2,185 reviews of bone surgeons in America.'),
      slide('research', 5, '“Now read your own last 20 reviews.” A pen writes T for treatment, B for behaviour or C for clinic beside each complaint.'),
      slide('research', 6, '“Too many Cs? Fix them like this.” Four complaints in Gujarati, each with its fix: one person for the phone, the waiting time at the door, two people at the counter at 6 pm, one message with a map pin.'),
      slide('research', 7, '“Trust your own 20 reviews more.” On a scale, twenty reviews of your own outweigh two thick American studies.'),
      { ...slide('research', 8, '“Want to know what your reviews really say?” Jaidev Jethi, founder, with the WhatsApp number.'), asks: true },
    ],
  },
  {
    id: 'reply',
    title: 'We write the words',
    about: 'What to say under a one-star review, in English, Gujarati and Hindi.',
    slides: [
      slide('reply', 1, '“Got a 1-star review? Don’t reply yet!” An angry reply types itself under a review, and is deleted again.'),
      slide('reply', 2, '“This honest reply can get a doctor in trouble.” In a reply to a review, the facts only her doctor knew light up in yellow.'),
      slide('reply', 3, '“You are not really replying to her.” She walks away. A line of other people stands reading on their phones, at night.'),
      slide('reply', 4, '“4 lines are enough.” Say thank you. Say sorry for the visit, not the treatment. Say what you do now. Give a name and a number.'),
      slide('reply', 5, 'The reply in English: “Thank you for telling us. I am sorry your visit went like this. Now we tell everyone the waiting time at the counter. Please call me on [number]. I want to hear everything.”'),
      slide('reply', 6, 'The same reply in Gujarati.'),
      slide('reply', 7, 'The same reply in Hindi.'),
      slide('reply', 8, '“Never write these.” Struck through: As per your report. You came only once. We have 300 happy patients. We will take legal action.'),
      { ...slide('reply', 9, '“Got a bad review? Let me see your Google page.” Jaidev Jethi, founder, with the WhatsApp number.'), asks: true },
    ],
  },
];

export interface Post {
  src: ImageMetadata;
  alt: string;
  language: 'English' | 'Gujarati' | 'Hindi';
  /** Who it was written for. */
  about: string;
}

export const OWN_POSTS: Post[] = [
  {
    src: websiteCheck,
    language: 'Gujarati',
    about: 'Five checks for a clinic website',
    alt: 'A Gujarati cover on midnight blue asking whether your clinic’s website passes five checks, with a large figure 5.',
  },
  {
    src: opdTimetable,
    language: 'English',
    about: 'OPD timings, for hospitals',
    alt: '“Is the skin specialist in today? Your website should answer first.” A drawn timetable of four departments across the week.',
  },
  {
    src: physioQuestions,
    language: 'Hindi',
    about: 'What patients wonder before a first physiotherapy visit',
    alt: 'A Hindi cover saying patients have five questions in mind before they book an appointment, with a large figure 5.',
  },
  {
    src: labQuestions,
    language: 'Hindi',
    about: 'Four questions a lab’s reception answers all day',
    alt: 'A Hindi cover about the four questions asked at a lab’s reception, with a drawn page answering them for a thyroid test.',
  },
  {
    src: aiAnswers,
    language: 'English',
    about: 'What an AI answer reads about a clinic',
    alt: '“When a patient asks AI about clinics near them, what does it read?” A drawn answer that names its sources.',
  },
  {
    src: oneClip,
    language: 'Hindi',
    about: 'One 60-second video, used in four places',
    alt: 'A Hindi cover showing one 60-second video becoming a reel, a post, a carousel and a website answer.',
  },
];
