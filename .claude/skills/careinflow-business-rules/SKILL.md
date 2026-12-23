---
name: careinflow-business-rules
description: What CareInflow takes on and for whom (new websites only), domains and hosting, the free review, prices, and the October 2026 NMC advertising rules for doctors. Use before writing or changing any offer, package, FAQ, price, quote, enquiry reply, or anything a doctor would publish.
---

# CareInflow business rules

The full text is [docs/context/business-policy.md](../../../docs/context/business-policy.md).
The code reads [src/config/policy.ts](../../../src/config/policy.ts) and
[src/config/pricing.ts](../../../src/config/pricing.ts). Never restate a rule in a page:
import it.

## Four questions, in this order

1. **Who built their website?** That decides everything. Nobody, or somebody else and they
   want a new one: a new website. Somebody else and they are keeping it: Google and content
   only. We did: anything.
2. **Is it a new website or a repair?** Repairs, takeovers, WordPress help and finishing other
   people's work are not offered. Offer the replacement, on their own domain.
3. **Does it stay inside a limit?** Pages, pieces, rounds of changes. If not, it is quoted
   before it starts.
4. **Is the price approved?** If it is not in `pricing.ts`, it is "quoted in writing". Never
   invent a figure, and never publish a changed one without the founder's yes.

## Changing an offer

Change `policy.ts` or `pricing.ts` first. Then `business-policy.md`, `src/lib/estimate.ts` if
who can have what has moved, and `scripts/check-policy.mjs` if a promise is being retired.
`npm test` and `npm run verify` find most of what is left. The rest is prose in
`src/content/`: search for it.

## Domains, hosting, email

Always in the client's name. Never promise free hosting. Never ask for a personal password.
Email is left alone. Checklists: `docs/context/domain-onboarding.md`.

## What doctors may publish

Source: the NMC notice of 6 October 2026. Read it again before quoting it; it can be
clarified at any time.

- Open: teaching (5.1), announcements and charges (8.2, 9.3), facts about departments and
  equipment (3.2, 8.3), a hospital's list of doctors (9.1), greetings (8.2).
- Every doctor's post shows name, qualifications, registration status and number (3.2).
- Closed: testimonials and reviews requested or shared for promotion on social media (3.2),
  success rates and "best" (8.1), before-and-after pictures as promotion (8.1), bought
  engagement (8.1), unmarked AI promotion (7.2).
- Closed to a registered doctor: engaging anybody "for marketing medical services" (8.1 ii),
  and having a third party do what the doctor may not (8.1 xi). So our work for one is
  information: it teaches, announces or states a fact, and a request for promotion is turned
  down. Offer content and teaching, not marketing, because that is what it has to be. Where the
  line falls is not defined: "ask your council".
- Our fee may never depend on patients brought in (8.1).
- Dentists, physiotherapists and others have their own councils.

Lead with what is open: that is the founder's instruction, and it is also the more useful
half. Never write about loopholes or ways round. Unclear means "ask your council".
