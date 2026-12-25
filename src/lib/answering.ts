/**
 * Is anybody there to answer a call right now?
 *
 * "Call now" at ten at night rings in an empty room, and a doctor looks at
 * websites after the evening OPD. So beside the button the page says when a
 * call is answered, by India's clock, whatever the visitor's own clock says.
 * India has one time zone and no summer time: 5 hours 30 ahead of UTC all year.
 *
 * Nothing here imports anything, so that `npm test` can run it.
 */
export interface Hours {
  days: readonly string[];
  /** 24-hour, as schema.org wants them. */
  opens: string;
  closes: string;
}

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const minutes = (t: string): number => {
  const [h = 0, m = 0] = t.split(':').map(Number);
  return h * 60 + m;
};

/** "19:30" as a reader sees it: "7:30pm". */
export const clock = (t: string): string => {
  const [h = '0', m = '00'] = t.split(':');
  const hour = Number(h);
  const suffix = hour < 12 ? 'am' : 'pm';
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelve}${m === '00' ? '' : `:${m}`}${suffix}`;
};

export function answering(now: Date, hours: Hours, abroad = false): { open: boolean; words: string } {
  const there = new Date(now.getTime() + 330 * 60_000);
  const day = there.getUTCDay();
  const time = there.getUTCHours() * 60 + there.getUTCMinutes();
  const works = (d: number) => hours.days.includes(WEEK[d % 7]!);
  const zone = abroad ? ' India time' : '';
  if (works(day) && time >= minutes(hours.opens) && time < minutes(hours.closes)) {
    return { open: true, words: `Open now, until ${clock(hours.closes)}${zone}` };
  }
  let ahead = works(day) && time < minutes(hours.opens) ? 0 : 1;
  while (!works(day + ahead)) ahead += 1;
  const when = ahead === 0 ? 'today' : ahead === 1 ? 'tomorrow' : `on ${WEEK[(day + ahead) % 7]}`;
  return { open: false, words: `Calls from ${clock(hours.opens)}${zone} ${when}. WhatsApp any time` };
}
