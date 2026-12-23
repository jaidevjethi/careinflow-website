---
name: careinflow-city-page
description: How to add or refresh a CareInflow city page so it deserves to exist: the clinic count, what makes a city different, the checks, and what Google treats as spam. Use when adding a city, updating the count, or working on ranking outside Mehsana.
---

# City pages

We have one address. Google Maps will not show us in Surat, so a city page has to win as an
ordinary page, by saying something true about that city which nobody else says.

**The test:** cover the city's name. If the page could be about the next city, it is not
finished. A set of near-identical city pages is what Google calls a doorway, and it can cost
the whole site.

## Adding a city

1. **Count.** Search Google by specialty, about eight specialties, and write down for each
   clinic shown: rating, reviews, phone, website, area. Sixty clinics or more. Keep the list
   private; it names people.
2. **Totals only** go into `src/config/city-data.ts`: clinics, the middle number of reviews,
   the middle half, how many have a website, how many have no phone. A specialty needs at
   least ten clinics to be shown. Change `COUNTED_ON` when the count changes.
3. Add the name to `BUSINESS.serviceAreas`, and to `ROAD` with the distance from Mehsana.
4. Write `src/content/areas/<city>.mdx`. Unique `order`. Then `npm run verify`.

## What goes on it

In this order, because the reader typed "website design for doctors in" and a city:

1. The live website we built, on the first screen, with the price beside the button.
2. The three things we do there, each with its price (`PRICE_TOKENS`, never typed).
3. Our count, or what is particular about a town we have not counted.
4. What we would do first, beside how the work runs from there.
5. The specialties, the city's questions, one ask.

The template does all of that. What you write:

- **Title and headline:** "Website design and SEO for doctors in …", or for a town "Clinic website
  design in …" and what is particular about it.
- **`buildNote`:** what a website there has to get right, in one sentence, true of this city and not
  of the next.
- **Summary:** the most surprising true thing the count shows, and what it means.
- **Four notes:** two from the count, two about how people there live, travel, work or speak.
- **"What would we do first for a … clinic?"** A real answer, different for each city.
- **"Where is there room?"** The specialties with few websites or few reviews.
- **Three questions** a doctor in that city would ask.
- A link or two to the specialty pages that fit.

Do not open by saying we are not based there. The page says it once, with the distance.
Do not write "most clinics here" unless we counted them.

## Keeping it true

Every number in the prose comes from the count. When it is refreshed, read all the city pages
and the article `google-reviews-of-clinics-in-gujarat`, because they quote it. Once a year is
enough; print the date.

## Beyond the page

A page alone will not rank in Ahmedabad. What helps: a client there with a case study, a link
from a local medical association or a doctor's own site, and posts about that city that send
people to the page. Watch Search Console by page, not by site.
