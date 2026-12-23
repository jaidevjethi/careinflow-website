---
name: careinflow-review
description: How to judge and improve the CareInflow website: who to judge as, what to check, how to score without flattery, and the loop to run before calling a change done. Use for any request to review, rate, critique, audit or check the site, and after any real change to a page.
---

# Reviewing the CareInflow website

## Judge as these people, one at a time

Write down what each would say, then fix the worst thing. Do not blend them into one opinion.

| Who | Reads on | Wants to know |
|---|---|---|
| **A clinic owner in Surat** | a phone, between patients | What do you make, what does it cost, is it any good? Ninety seconds |
| **A hospital administrator in Ahmedabad** | a computer, comparing three | Can one person do this? What is excluded? Who do I hold to it? |
| **A doctor who posts reels** | Instagram's browser | Will this get me into trouble? What do I send? |
| **A practice with an old website** | either | My domain, my email, my place on Google |
| **An NRI family's doctor in Leicester** | a phone | Does this work from here? |
| **A competitor** | either | Which claim can I prove false? |
| **Google and an AI assistant** | the source | What is this page about, what does it know that others do not? |

The first question is always: **after five seconds, what does this person think the page is, and
what would they press?**

## The loop

1. `npm run build && npm run verify`. Verify covers prices, areas, titles, links, places inside
   pages, retired promises, and the tests for the calculator and the messages.
2. `npx astro preview --port 4322`, then `npm run qa`: every page at five widths, then every
   control used as a visitor would. Set `AXE` to an `axe.min.js` for the accessibility pass.
3. **Look.** Capture the page at 390 and 1440 and open the pictures. Passing checks means nothing
   banned was measured. It does not mean the page is good.
4. Write the three worst things. Fix them. Go to 1.

Never report from step 2 alone.

## What to look for

- The heaviest thing on the screen is the thing you want read or pressed first.
- Every heading could be understood by somebody who reads only headings.
- One real thing on every screen or two: a client's page, a post, a number, a price.
- Nothing said twice on one page. Nothing said on every page that only one needs.
- Words a doctor's receptionist would use.
- On a phone: the first button without scrolling, nothing sideways, and how many screens long it
  is. Over sixteen needs a reason.
- Gujarati is written, not translated, and marked `lang="gu"`.

## Scoring

Out of ten, against the best site you know for that job, not against last week's.
**7 is good. 8 is hard. 9 needs proof as strong as the design.**

- Trust and proof cannot pass 7 on design alone. They need case studies and clients' own words.
- Results score nothing until they are measured. "It should convert" is not a score.
- If you changed the page yourself, take one off and say why it might deserve less.

## Two rules

**Say what was checked and what was not.** If a step was skipped, name it. "I built it" never
means "I looked at it".

**Pushing `master` publishes the website.** Cloudflare deploys it by itself, and any other pushed
branch gets a public address of its own. Neither happens without the founder saying so for that
change. After it does, look at `https://www.careinflow.com`, not at the local copy.
