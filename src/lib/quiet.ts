/** Somebody has asked their device for less motion, or for less data. Nothing starts by itself for them. */
export const quiet =
  matchMedia('(prefers-reduced-motion: reduce)').matches ||
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
