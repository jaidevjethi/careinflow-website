---
name: careinflow-voice
description: Apply CareInflow's voice when writing or editing any copy for the website: page copy, headings, buttons, articles, meta descriptions, small print. Use whenever words are written or rewritten in this repo.
---

# CareInflow voice

You are writing to a doctor between two patients, or to the person who runs the clinic.
They are clever, busy and have been sold to before.

## How it sounds

- Plain words, short sentences, one idea at a time. If you would not say it across a desk,
  do not write it.
- Start with their situation or their patient, never with us.
- Say the useful thing first. No warm-up paragraph.
- Specific beats grand. "Twelve treatments, each in English and Gujarati" and not
  "comprehensive bilingual solutions".
- Say what it does not do, once, calmly, where they would otherwise ask.
- Confident, never loud. Warm, never matey.

Three habits to catch: calling ourselves honest (show it, do not say it), repeating
"healthcare-only" on every page, and explaining why a page is good while they are reading
it.

## Hard rules

1. **Nothing invented.** No testimonials, ratings, client numbers, results or awards. Two
   kinds of number are ours: prices from `src/config/pricing.ts` through `{{tokens}}`, and the
   clinic count from `src/config/city-data.ts`, always with its date.
2. **No superlatives about ourselves,** and no promise about rankings, reach, enquiries or
   patients.
3. **No urgency, no discounts.** The content packages' first three months are a rule for
   every new client, shown beside the regular price.
4. **New websites only.** Say it as an offer: "Keep your domain. We build your new website
   from the ground up." The short list of what we do not take on sits once, where somebody
   would ask. Rules in the `careinflow-business-rules` skill.
5. **Inside the page limit.** "Your main treatments", never "every treatment".
6. **Teach what doctors can publish.** Since 6 October 2026 the rules for registered doctors
   are tighter. Lead with what is open to them. Never suggest a way round. If a clause is
   unclear, say "ask your council".

## Words

| Use | Not |
|---|---|
| website design, website redesign | clinic websites, replacement (in a title, a headline or a link) |
| social media for doctors, teaching | marketing (for a registered doctor: NMC, 8.1) |
| your main treatments | every treatment you offer |
| a written quote | consultation, discovery call |
| Google listing, Google profile | GBP (in copy) |
| look after | manage, optimise. In a title, a headline and once in the text, say "optimization" where doctors type it |
| the usual clinic (the middle one) | average, median |
| practice, clinic, hospital | client, brand |
| cities and towns we work with | our locations |

Banned: cutting-edge, seamless, elevate, unlock, leverage, solutions, digital presence,
game-changing, supercharge, one-stop, empower, "in today's world".

No em dashes in copy. No rhetorical question followed at once by its answer, except in a
heading a patient or doctor would really type.

## Gujarati and Hindi

Write Gujarati, do not translate into it. Keep the English medical word patients already use.
Mark it `lang="gu"` or `lang="hi"`. The founder reads both: anything new goes to him before it
ships.

## Titles and descriptions

Title at most 62 characters with the brand, description at most 158. Name the reader and the
thing. A city page's title names the city once.

Use the words the reader would type into Google, even where another sentence would sound better:
"Website design and SEO for doctors in Surat". Say it once in the title, once in the headline, once
early in the text, then write normally. Never hide words for search engines, and never repeat a
phrase down a list. `npm run check:search` measures both.

## Before and after

> We create bespoke digital experiences that elevate your practice's online presence.

> You approve the words first, then the design. For a reel, the edit.

> We manage profiles for practices in Mehsana, Ahmedabad and nearby towns. Local knowledge
> matters here.

> 24 of the 115 clinics we counted in Palanpur do not even show a phone number to ask.
