/**
 * Reels CareInflow edited, cut to the part a stranger may watch.
 *
 * The rule is strict, because these leave the clinic's own Instagram and go on
 * a public website and into a public repository:
 *
 * 1. Nothing with a patient, a mouth, an X-ray or a scan. Several of the full
 *    reels follow a real case. Those parts stay where they are, whatever the
 *    patient has agreed to with the clinic.
 * 2. Nothing with a discount or an offer on it.
 * 3. Nothing filmed by an image model. A clip that is called "what we were
 *    sent" was sent to us, from a phone.
 * 4. A clinic's reel goes live only once that clinic has said yes to this use.
 *    docs/context/proof-library.md says who has.
 */
import type { ImageMetadata } from 'astro';
import explainerSrc from '@/assets/reels/explainer.mp4';
import explainerPoster from '@/assets/reels/explainer.webp';
import finishedSrc from '@/assets/reels/doctor-finished.mp4';
import finishedPoster from '@/assets/reels/doctor-finished.webp';
import tileSrc from '@/assets/reels/doctor-tile.mp4';
import rawSrc from '@/assets/reels/doctor-raw.mp4';
import rawPoster from '@/assets/reels/doctor-raw.webp';
import ownSrc from '@/assets/reels/own.mp4';
import ownPoster from '@/assets/reels/own.webp';

export interface Reel {
  id: string;
  /** What it is about, as a person would say it. */
  title: string;
  /** Who it was made for and how, in one line. */
  made: string;
  src: string;
  /** The same reel, 416 wide and half the weight, for where it is drawn small (ReelTile). */
  small?: string;
  poster: ImageMetadata;
  /** For somebody who cannot see it. */
  describe: string;
}

export const REELS = {
  explainer: {
    id: 'explainer',
    title: 'What is a dental implant?',
    made: 'For Pramukh Dental Clinic, Mehsana. In Gujarati and English, with every drawing made for it.',
    src: explainerSrc,
    poster: explainerPoster,
    describe: 'A reel in Gujarati and English. It asks whether you chew on one side only, shows a missing tooth in a drawing, then draws an implant and its crown.',
  },
  doctor: {
    id: 'doctor',
    title: 'The one thing we forget at Diwali',
    made: 'For Akshar, a laboratory in Mehsana. The doctor spoke to a phone. We did the rest.',
    src: finishedSrc,
    small: tileSrc,
    poster: finishedPoster,
    describe: 'A doctor speaks in Gujarati with English captions. He says that before a festival we look after everything except our own body, and a drawing shows the body under stress.',
  },
  own: {
    id: 'own',
    title: 'Your next patient’s first impression',
    made: 'For ourselves. No camera: every frame is drawn.',
    src: ownSrc,
    poster: ownPoster,
    describe: 'A drawn reel for CareInflow. A phone shows a sample clinic’s website, then its listing on Google, then a captioned reel.',
  },
} satisfies Record<string, Reel>;

/**
 * The same fourteen seconds as the doctor's reel, as they were filmed. The edit
 * moved in by a tenth for the first five seconds, so this copy is framed to
 * match: nothing else was done to it, and one lies exactly over the other.
 */
export const RAW_CLIP = {
  src: rawSrc,
  poster: rawPoster,
};
