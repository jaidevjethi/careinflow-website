/** When the "Call now" line says somebody is there. Run: npm test */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answering } from '../src/lib/answering.ts';

const hours = { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '11:00', closes: '19:30' };
/** A moment by India's clock. 25 December 2026 is a Friday. */
const india = (date, time) => new Date(`2026-12-${date}T${time}:00+05:30`);

test('open on a working day, from the first minute to the last', () => {
  assert.deepEqual(answering(india('25', '11:00'), hours), { open: true, words: 'Open now, until 7:30pm' });
  assert.equal(answering(india('25', '19:29'), hours).open, true);
  assert.equal(answering(india('25', '19:30'), hours).open, false);
});

test('closed: it names the next time a call is answered', () => {
  assert.equal(answering(india('24', '09:15'), hours).words, 'Calls from 11am today. WhatsApp any time');
  assert.equal(answering(india('24', '22:00'), hours).words, 'Calls from 11am tomorrow. WhatsApp any time');
  assert.equal(answering(india('25', '20:00'), hours).words, 'Calls from 11am on Monday. WhatsApp any time');
  assert.equal(answering(india('26', '12:00'), hours).words, 'Calls from 11am on Monday. WhatsApp any time');
  assert.equal(answering(india('27', '23:59'), hours).words, 'Calls from 11am tomorrow. WhatsApp any time');
});

test('it goes by India’s clock, and says so to somebody abroad', () => {
  // 07:00 in London is 12:30 in Mehsana.
  assert.deepEqual(answering(new Date('2026-12-24T07:00:00Z'), hours, true), { open: true, words: 'Open now, until 7:30pm India time' });
  // Sunday evening in New York is already Monday morning in Mehsana.
  assert.equal(answering(new Date('2026-12-27T22:00:00-05:00'), hours, true).words, 'Calls from 11am India time today. WhatsApp any time');
});
