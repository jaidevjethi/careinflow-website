---
name: careinflow-images
description: Which pictures the CareInflow website may show, how to capture real client pages and posts, and the astro:assets pipeline. Use when adding, replacing or removing any image.
---

# Pictures on the CareInflow website

## What may be shown

1. **A client's live website,** where `docs/context/proof-library.md` clears it. Today that is
   Pramukh.
2. **Posts CareInflow made for itself** and has already published
   (`src/config/content-work.ts`). Never anything still in the calendar, unless the founder says it
   may be here first. The carousels are films: `scripts/carousel-films.mjs` makes the small copies
   and only reads the social project. Leave out a slide that tells a clinic to ask every patient for
   a review.
3. **Our own numbers,** drawn as a chart or table in the page.
4. **The founder's portrait,** `src/assets/jaidev-jethi-portrait.webp`: the close one, chosen by the
   founder over a wider version (2026-12-24). Its shoulders run off both sides, so **the frame has to
   meet them**: full width of the panel, no padding left or right, standing on the bottom edge. With
   space at the sides the sleeves end in mid-air and it looks badly cropped.
5. **A drawing** of something that cannot be photographed (a listing, a month's upkeep), in
   the page's colours, with a caption that says it is a drawing.

6. **A reel we edited,** if it is listed in `src/config/reels.ts`. Most of a clinic's reel stays
   on its own Instagram: cut to the part with no patient, mouth, X-ray, scan or discount in it.
   540 by 960, H.264, under 1.3MB, with a WebP still. A raw clip shown beside a reel has to be the
   real one: the founder clips of October 2026 were made by an image model and may not be used.
7. **A prototype,** `src/assets/work/gati-*` and `lavanya-*`, if the page says the clinic is
   invented and that photographs in it were made with AI (all of them in the physiotherapy one, the
   doctor and the rooms in the skin one; the files carry Google's mark). Among real clients' work it
   wears the word "Prototype". Its words follow the same rules as a real clinic's, and its buttons lead to us.

## What may not

- **Generated photographs.** A visitor cannot tell one from a real room or a real team, and
  should never have to wonder.
- Stock photographs of doctors and laptops.
- Another organisation's website, logo or listing, even in the background.
- Anything that identifies a patient. Before-and-after pictures.
- A client page whose words would not pass the 2026 rules for doctors.

The old files are still in `src/assets/editorial` and `src/assets/mockups`.
`npm run check:policy` fails if a page imports one.

## Capturing a client's page

Open the live page in Chrome, accept nothing, wait for the fonts, and capture at 1440 by 900 at
twice the density for a computer, 390 by 844 at three times for a phone. In both languages where
the page has two. For a picture that is drawn small, capture at 1200 wide instead of 1440: the words
stay readable. Show both languages next to each other rather than behind a switch: hardly anybody
presses one. Look for a patient, a name or an old price before you keep it. Save as WebP at
quality 80, 1920px wide or 780, in `src/assets/work/<client>-<page>-<phone?>-<lang>.webp`.

## In a page

- `import` the file and use `<Image>` from `astro:assets`. Never a bare `<img>` for a photograph.
- `widths` up to twice the size it is drawn at, and `sizes` that states the real width. Change
  both when the column changes.
- First screen: `loading="eager"`, and `fetchpriority="high"` on the largest one. Everything else
  `lazy`.
- `alt` says what a person would see and why it is there. A picture that only repeats the text
  beside it gets `alt=""`.
- Say what it is in a caption when a visitor could mistake it.

## The share card

`public/og-default.png` is a picture of `scripts/og-card.html` at 1200 by 630. The command is in
`scripts/generate-assets.mjs`. Case studies use their own cover.
