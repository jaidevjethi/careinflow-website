/** The contact page's message helper. Run: npm test */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NEEDS, composeEnquiry } from '../src/config/enquiries.ts';

test('every need writes a message with nothing filled in, ending where the visitor types', () => {
  for (const n of NEEDS) {
    const m = composeEnquiry({ need: n.id });
    assert.ok(m.startsWith('Hi CareInflow.'), n.id);
    assert.ok(m.endsWith('Clinic and city: '), n.id);
    assert.ok(!/undefined|null|NaN/.test(m), n.id);
  }
});

test('what the visitor adds is used once, tidied, and closes the sentence', () => {
  const m = composeEnquiry({ need: 'rebuild', clinic: '  Your   Clinic ', city: 'Surat', detail: 'yourclinic.com . ' });
  assert.equal(
    m,
    "Hi CareInflow. We have a website and I'd like a quote for a completely new one on the same domain. Our website is yourclinic.com. Clinic: Your Clinic, Surat.",
  );
});

test('half an answer still leaves a prompt for the other half', () => {
  assert.ok(composeEnquiry({ need: 'website', clinic: 'A' }).endsWith('City: '));
  assert.ok(composeEnquiry({ need: 'website', city: 'Anand' }).endsWith('Clinic: '));
});

test('an unknown need falls back to the first, and long text is cut', () => {
  const m = composeEnquiry({ need: 'nope', detail: 'x'.repeat(1000) });
  assert.ok(m.startsWith(NEEDS[0].opening));
  assert.ok(m.length < 500);
});

test('no message promises a result or offers work we do not do', () => {
  for (const n of NEEDS) {
    const text = `${n.label} ${n.opening} ${n.ask}`;
    assert.ok(!/guarantee|rank|repair|fix my website|wordpress|takeover/i.test(text), n.id);
  }
});
