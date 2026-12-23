/**
 * The calculator, checked against the practices that would use it.
 *
 * Every expected figure is read from pricing.ts rather than typed here, so a
 * repricing does not break these, but a wrong sum, a broken eligibility rule
 * or a price shown as free does.
 *
 * Run: npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALLOWED, MAX_EXTRA_PAGES, estimate, estimateMessage } from '../src/lib/estimate.ts';
import { ESTIMATE_RATES as R } from '../src/lib/estimate-rates.ts';
import { BUILDS, CONTENT_PACKAGES, GOOGLE_CARE, ONE_TIME_ITEMS, rupees } from '../src/config/pricing.ts';

const price = (start) => ONE_TIME_ITEMS.find((i) => i.item.startsWith(start)).price;
const build = (id) => BUILDS.find((b) => b.id === id);
const pack = (id) => CONTENT_PACKAGES.find((p) => p.id === id);

test('first website: the package price, marked as a starting point', () => {
  const e = estimate(R, { situation: 'first', build: 'practice-website', domain: 'have' });
  assert.equal(e.onceTotal, build('practice-website').from);
  assert.equal(e.onceIsFrom, true);
  assert.equal(e.monthlyTotal, 0, 'nothing monthly is chosen for the visitor');
});

test('nothing recurring is ever preselected', () => {
  for (const situation of Object.keys(ALLOWED)) {
    const e = estimate(R, { situation });
    assert.equal(e.monthlyTotal, 0, situation);
    assert.deepEqual(e.quoted.filter((q) => !q.startsWith('Help ')), [], situation);
  }
});

test('replacement website: domain kept, connection and redirects included, no new domain charged', () => {
  const e = estimate(R, { situation: 'replace', build: 'practice-website-google', domain: 'need' });
  assert.equal(e.onceTotal, build('practice-website-google').from);
  assert.equal(e.selection.domain, 'have', 'a replacement keeps the domain it has');
  assert.ok(e.included.some((i) => /domain you already own/.test(i)));
  assert.ok(e.included.some((i) => /Redirects/.test(i)));
  assert.ok(!e.paidToOthers.some((p) => /new domain/i.test(p)));
  assert.ok(!e.quoted.some((q) => /registering/i.test(q)));
});

test('customer who owns a domain is not told to buy one', () => {
  const e = estimate(R, { situation: 'first', build: 'practice-website', domain: 'have' });
  assert.ok(!e.paidToOthers.some((p) => /new domain/i.test(p)));
  assert.ok(e.included.some((i) => /domain you already own/.test(i)));
});

test('customer who needs a domain: a third-party cost and quoted help, never a line in our total', () => {
  const e = estimate(R, { situation: 'first', build: 'practice-website', domain: 'need' });
  assert.equal(e.onceTotal, build('practice-website').from);
  assert.ok(e.paidToOthers.some((p) => /new domain/i.test(p)));
  assert.ok(e.quoted.some((q) => /registering the domain/i.test(q)));
});

test('content only: the regular price, with the introductory rate beside it', () => {
  const e = estimate(R, { situation: 'no-website', content: 'content-growth' });
  assert.equal(e.onceTotal, 0);
  assert.equal(e.monthlyTotal, pack('content-growth').monthly);
  assert.equal(e.monthly[0].note, `intro:${pack('content-growth').intro}`);
});

test('Google only: the one-time rebuild and nothing else', () => {
  const e = estimate(R, { situation: 'no-website', gbpRebuild: true });
  assert.equal(e.onceTotal, price('Google Business Profile rebuild'));
  assert.equal(e.onceIsFrom, false);
  assert.equal(e.monthlyTotal, 0);
});

test('a website built elsewhere can never be given website work', () => {
  for (const care of ['google', 'website']) {
    const e = estimate(R, {
      situation: 'no-website', care, build: 'healthcare-seo', extraPages: 5, gujarati: true, domain: 'need',
    });
    assert.equal(e.selection.care, 'none', care);
    assert.equal(e.onceTotal, 0, care);
    assert.equal(e.monthlyTotal, 0, care);
    assert.deepEqual(e.quoted, [], care);
  }
});

test('listing care is offered to outside websites, quoted and not free', () => {
  const e = estimate(R, { situation: 'no-website', care: 'listing' });
  assert.equal(e.monthlyTotal, 0);
  assert.equal(e.quoted.length, 1);
  assert.match(e.quoted[0], /listing care/i);
});

test('existing CareInflow client: care, pages and Gujarati, with no build and no introductory rate', () => {
  const e = estimate(R, {
    situation: 'our-site', build: 'healthcare-seo', extraPages: 2, gujarati: true, care: 'google', content: 'content-starter',
  });
  assert.equal(e.selection.build, '');
  assert.equal(e.onceTotal, 2 * price('Extra treatment') + price('Gujarati version'));
  assert.equal(e.monthlyTotal, GOOGLE_CARE.monthly + pack('content-starter').monthly);
  assert.equal(e.monthly.find((l) => /Starter/.test(l.label)).note, undefined);
});

test('Website Care is listed as quoted, never as zero', () => {
  const e = estimate(R, { situation: 'our-site', care: 'website' });
  assert.equal(e.monthlyTotal, 0);
  assert.deepEqual(e.quoted, ['Website Care']);
});

test('the listing rebuild is not sold twice beside a new website', () => {
  for (const situation of ['first', 'replace']) {
    const e = estimate(R, { situation, build: 'practice-website-google', gbpRebuild: true });
    assert.equal(e.onceTotal, build('practice-website-google').from, situation);
    assert.ok(e.included.some((i) => /Google listing/.test(i)), situation);
  }
});

test('two languages and extra pages add up, and stay a starting point', () => {
  const e = estimate(R, { situation: 'first', build: 'healthcare-seo', extraPages: 3, gujarati: true });
  assert.equal(e.onceTotal, build('healthcare-seo').from + 3 * price('Extra treatment') + price('Gujarati version'));
  assert.equal(e.onceIsFrom, true);
});

test('a hospital build has its pages and languages agreed in the scope, not added one by one', () => {
  const e = estimate(R, { situation: 'first', build: 'multi-specialty', extraPages: 6, gujarati: true });
  assert.equal(e.selection.extraPages, 0);
  assert.equal(e.onceTotal, build('multi-specialty').from);
  assert.ok(e.quoted.some((q) => /Gujarati/.test(q)), 'the Gujarati version is quoted, not dropped');
});

test('odd input is made safe', () => {
  const pages = (v) => estimate(R, { situation: 'first', extraPages: v }).selection.extraPages;
  assert.equal(pages(-4), 0);
  assert.equal(pages(999), MAX_EXTRA_PAGES);
  assert.equal(pages(2.9), 2);
  assert.equal(pages('abc'), 0);
  assert.equal(pages(''), 0);
  const e = estimate(R, { situation: 'toString', build: 'constructor', content: '__proto__', care: 'free' });
  assert.equal(e.selection.situation, 'first');
  assert.equal(e.selection.build, BUILDS[0].id);
  assert.equal(e.selection.content, 'none');
  assert.equal(e.selection.care, 'none');
  assert.ok(Number.isFinite(e.onceTotal));
});

test('every combination produces a finite, whole, non-negative total', () => {
  let n = 0;
  for (const situation of Object.keys(ALLOWED))
    for (const b of [...BUILDS.map((x) => x.id), ''])
      for (const content of ['none', ...CONTENT_PACKAGES.map((p) => p.id)])
        for (const care of ['none', 'google', 'website', 'listing'])
          for (const extraPages of [0, 1, 20])
            for (const flag of [true, false]) {
              const e = estimate(R, { situation, build: b, content, care, extraPages, gujarati: flag, gbpRebuild: flag, domain: flag ? 'need' : 'have' });
              for (const t of [e.onceTotal, e.monthlyTotal]) assert.ok(Number.isInteger(t) && t >= 0);
              assert.ok(ALLOWED[situation].care.includes(e.selection.care));
              const msg = estimateMessage(e, rupees);
              assert.ok(!/undefined|NaN|null/.test(msg), msg);
              assert.ok(msg.length < 420, `message is ${msg.length} characters`);
              n++;
            }
  assert.ok(n > 1000);
});

test('the message says what was chosen and ends where the visitor types', () => {
  const e = estimate(R, { situation: 'replace', build: 'practice-website-google', care: 'google' });
  const msg = estimateMessage(e, rupees);
  assert.match(msg, /completely new one on the same domain/);
  assert.match(msg, /10-Page Practice Website/);
  assert.ok(msg.includes(rupees(build('practice-website-google').from)));
  assert.ok(msg.endsWith('Clinic name and city: '));
});
