/**
 * What Google shows for clinics in eight cities of Gujarat: CareInflow's own
 * count, and the reason the city pages say something no other site can.
 *
 * SOURCE. 698 clinics that Google listed when we searched by specialty in each
 * city, counted on 10 October 2026, recounted for this file on 23 December
 * 2026. The raw list names real clinics and stays private; only these totals
 * are published, and no clinic is ever named. The same figures appear on our
 * Instagram.
 *
 * WHAT IT IS NOT. Not every clinic in a city, and not a random sample: these
 * are the clinics Google chose to show, so they lean towards the better known.
 * Specialties were not searched evenly in every city. Compare cities loosely,
 * and always print the date. Do not turn any of it into a promise.
 *
 * To refresh: count again, replace every row and COUNTED_ON together, and
 * check the prose on the city pages that quotes these numbers.
 */

export const COUNTED_ON = '10 October 2026';

export interface CityCount {
  city: string;
  /** Clinics counted. */
  clinics: number;
  /** The middle clinic's number of Google reviews. */
  medianReviews: number;
  /** The middle half of clinics falls between these two. */
  middleHalf: [number, number];
  /** Listings that link to a website of any kind. */
  withWebsite: number;
  /** Listings with no phone number on them. */
  withoutPhone: number;
}

export const CITY_COUNTS: CityCount[] = [
  { city: 'Ahmedabad', clinics: 80, medianReviews: 466, middleHalf: [277, 990], withWebsite: 57, withoutPhone: 5 },
  { city: 'Surat', clinics: 110, medianReviews: 372, middleHalf: [177, 854], withWebsite: 83, withoutPhone: 4 },
  { city: 'Vadodara', clinics: 60, medianReviews: 262, middleHalf: [150, 496], withWebsite: 42, withoutPhone: 3 },
  { city: 'Rajkot', clinics: 60, medianReviews: 241, middleHalf: [91, 526], withWebsite: 34, withoutPhone: 4 },
  { city: 'Gandhinagar', clinics: 132, medianReviews: 163, middleHalf: [67, 347], withWebsite: 88, withoutPhone: 5 },
  { city: 'Anand', clinics: 78, medianReviews: 89, middleHalf: [40, 257], withWebsite: 40, withoutPhone: 8 },
  { city: 'Palanpur', clinics: 115, medianReviews: 54, middleHalf: [18, 167], withWebsite: 41, withoutPhone: 24 },
  { city: 'Mehsana', clinics: 63, medianReviews: 48, middleHalf: [17, 166], withWebsite: 24, withoutPhone: 12 },
];

/** The middle rating was 4.9 in every one of the eight cities. */
export const MEDIAN_RATING = '4.9';

export const TOTAL_CLINICS = CITY_COUNTS.reduce((n, c) => n + c.clinics, 0);
export const TOTAL_WITH_WEBSITE = CITY_COUNTS.reduce((n, c) => n + c.withWebsite, 0);

export const cityCount = (city: string): CityCount | undefined => CITY_COUNTS.find((c) => c.city === city);

/** 83 of 110 → 75. Whole numbers: the sample does not support a decimal. */
export const websiteShare = (c: CityCount): number => Math.round((100 * c.withWebsite) / c.clinics);

/** One sentence of method, wherever the numbers appear. */
export const COUNT_METHOD = `Our own count of ${TOTAL_CLINICS} clinics Google listed for specialty searches in eight cities, ${COUNTED_ON}. Not every clinic in each city, and no clinic is named.`;

/* -------------------------------------------------------------------------
 * By specialty, inside each city
 *
 * Only specialties with at least ten clinics in the count: a median of three
 * is an anecdote. Sorted from most reviewed to least. Recounted 2026-12-23.
 * ---------------------------------------------------------------------- */

export interface SpecialtyCount {
  name: string;
  clinics: number;
  median: number;
  withWebsite: number;
}

export const SPECIALTY_COUNTS: Record<string, SpecialtyCount[]> = {
  Ahmedabad: [
    { name: 'Dental', clinics: 21, median: 745, withWebsite: 16 },
    { name: 'ENT', clinics: 14, median: 600, withWebsite: 11 },
    { name: 'Children', clinics: 17, median: 364, withWebsite: 9 },
    { name: 'Bones and joints', clinics: 19, median: 279, withWebsite: 12 },
  ],
  Surat: [
    { name: 'Skin', clinics: 29, median: 646, withWebsite: 27 },
    { name: 'Bones and joints', clinics: 22, median: 404, withWebsite: 17 },
    { name: 'ENT', clinics: 26, median: 372, withWebsite: 21 },
    { name: 'Physiotherapy', clinics: 17, median: 279, withWebsite: 10 },
    { name: 'Neurology', clinics: 13, median: 98, withWebsite: 5 },
  ],
  Vadodara: [
    { name: 'Dental', clinics: 20, median: 423, withWebsite: 18 },
    { name: 'Physiotherapy', clinics: 17, median: 206, withWebsite: 12 },
    { name: 'Neurology', clinics: 10, median: 132, withWebsite: 4 },
  ],
  Rajkot: [
    { name: 'Women’s health', clinics: 15, median: 359, withWebsite: 10 },
    { name: 'Physiotherapy', clinics: 21, median: 238, withWebsite: 17 },
    { name: 'Children', clinics: 16, median: 76, withWebsite: 4 },
  ],
  Gandhinagar: [
    { name: 'ENT', clinics: 20, median: 396, withWebsite: 16 },
    { name: 'Dental', clinics: 26, median: 295, withWebsite: 20 },
    { name: 'Skin', clinics: 19, median: 193, withWebsite: 15 },
    { name: 'Women’s health', clinics: 14, median: 128, withWebsite: 11 },
    { name: 'Bones and joints', clinics: 11, median: 106, withWebsite: 8 },
    { name: 'Physiotherapy', clinics: 22, median: 90, withWebsite: 11 },
    { name: 'Children', clinics: 16, median: 71, withWebsite: 4 },
  ],
  Anand: [
    { name: 'ENT', clinics: 12, median: 166, withWebsite: 8 },
    { name: 'Children', clinics: 17, median: 96, withWebsite: 7 },
    { name: 'Skin', clinics: 19, median: 83, withWebsite: 11 },
    { name: 'Physiotherapy', clinics: 17, median: 71, withWebsite: 4 },
  ],
  Mehsana: [
    { name: 'Women’s health', clinics: 17, median: 53, withWebsite: 8 },
    { name: 'ENT', clinics: 12, median: 48, withWebsite: 4 },
    { name: 'Eyes', clinics: 15, median: 35, withWebsite: 5 },
    { name: 'Skin', clinics: 17, median: 29, withWebsite: 7 },
  ],
  Palanpur: [
    { name: 'Women’s health', clinics: 14, median: 266, withWebsite: 7 },
    { name: 'ENT', clinics: 23, median: 60, withWebsite: 11 },
    { name: 'Skin', clinics: 16, median: 54, withWebsite: 6 },
    { name: 'Physiotherapy', clinics: 20, median: 40, withWebsite: 7 },
    { name: 'Children', clinics: 18, median: 28, withWebsite: 3 },
    { name: 'Eyes', clinics: 12, median: 21, withWebsite: 2 },
  ],
};

/* -------------------------------------------------------------------------
 * How far the studio is
 *
 * Rounded road distances from Mehsana, north to south, in the order the towns
 * sit along the road that runs from Palanpur to Surat. `spur` marks a place
 * that is off that road.
 * ---------------------------------------------------------------------- */

export interface Stop {
  city: string;
  km: number;
  spur?: boolean;
}

export const ROAD: Stop[] = [
  { city: 'Palanpur', km: 75 },
  { city: 'Siddhpur', km: 40 },
  { city: 'Patan', km: 55, spur: true },
  { city: 'Unjha', km: 25 },
  { city: 'Visnagar', km: 25, spur: true },
  { city: 'Mehsana', km: 0 },
  { city: 'Kalol', km: 45 },
  { city: 'Gandhinagar', km: 65, spur: true },
  { city: 'Ahmedabad', km: 75 },
  { city: 'Rajkot', km: 250, spur: true },
  { city: 'Anand', km: 150 },
  { city: 'Vadodara', km: 185 },
  { city: 'Surat', km: 340 },
];
