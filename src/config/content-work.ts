/**
 * Content design CareInflow can show without asking anyone: its own posts.
 *
 * Until 2026-12-23 the only evidence that this studio can design content was
 * two links to clients' Instagram accounts. Clients' posts still need their
 * permission before an image of one appears here (docs/context/proof-library.md),
 * but these were written, designed and published by CareInflow, for CareInflow.
 *
 * Only posts that are already public go in this file. The social studio's
 * unpublished calendar never does.
 */
import type { ImageMetadata } from 'astro';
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
}

/**
 * One complete carousel, slide by slide, built on our own count of clinics.
 *
 * Pages show the first six. Slides 7 and 8 tell a clinic to ask every patient
 * for a review, which a doctor on the medical register may no longer do for
 * promotion on social media (config/policy.ts, NMC). Do not put them back on
 * the site as advice.
 */
export const REVIEWS_CAROUSEL: Slide[] = [
  { src: reviews1, alt: 'Slide 1: “You have 4.9 stars? So does half the town.” A list of clinics, every one rated 4.9.' },
  { src: reviews2, alt: 'Slide 2: “Find your city. A normal clinic there has 4.9 stars.” Eight cities of Gujarat, all at 4.9.' },
  { src: reviews3, alt: 'Slide 3: “In Mehsana alone, 128 clinics have a perfect 5.” One dot for each of 283 rated clinics.' },
  { src: reviews4, alt: 'Slide 4: “Now look at the number next to the stars.” A bar chart of reviews for a normal clinic, from 48 in Mehsana to 466 in Ahmedabad.' },
  { src: reviews5, alt: 'Slide 5: “One angry patient can pull you down.” With 7 reviews the rating falls to 4.4; with 241 it stays at 4.7.' },
  { src: reviews6, alt: 'Slide 6: “How many reviews are normal for you?” A table for child, physiotherapy, skin and ENT clinics in three cities.' },
  { src: reviews7, alt: 'Slide 7: “Ask 10 patients every week.” If two of them write, that is about 104 reviews in a year.' },
  { src: reviews8, alt: 'Slide 8: “Say just this at the counter.” A sentence in Gujarati asking a patient to write about their visit on Google.' },
  { src: reviews9, alt: 'Slide 9: “What do patients see on your Google page?” Jaidev Jethi, founder, with the WhatsApp number.' },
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
