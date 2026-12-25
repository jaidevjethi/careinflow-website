---
name: careinflow-design
description: The CareInflow design system: colour rules and their arithmetic, type, layout, pictures, motion and components. Use whenever building or editing any page, component or style in this repo.
---

# CareInflow design system

Tokens live in `src/styles/global.css` under `@theme`. Use the token, never a raw hex.

**The idea.** We design what patients see before they visit, so the site shows what patients
see: a clinic's live pages, a phone in one hand, posts people can read, and numbers we counted
ourselves. When a page feels thin, the answer is a real piece of work, larger. It is never an
ornament.

## Colour

One cool family. Every neutral measures b\* ≤ 0 in Lab: nothing warm, no cream. **One exception, and
it has one meaning:** the call button is the yellow of our Instagram posts (`call #FFD94B`, ink on it
11.5:1). Nothing else on the site may be yellow, or the button stops being the first thing seen.

| Ground | Token | Use |
|---|---|---|
| White | `surface #FFFFFF` | sections, panels on a tinted ground |
| Default body | `canvas #F4F7FD` | the page |
| Quiet bands | `powder #E9EEF9`, `mist #DDE4F4` | `.band-powder`, `.band-mist` |
| Periwinkle | `vivid #818CF8` | one full-width band a page, for the thing that matters most there |
| Midnight | `panel #0B2440`, `panel-section #0E1B33` | header, hero, closing panel, footer, and at most one or two sections |

- `ink`, `body-deep`, `body`, `muted` and `surgical` clear AA on all four light grounds. On
  midnight use the `panel-*` text tokens.
- **On `vivid`, only `ink`.** It measures 5.29:1. White fails, and so does every softer text
  colour: `body-deep` on it is 3.93.
- `whatsapp #25D366` takes ink, never white (1.98:1). `whatsapp-deep` for links in text.
  `whatsapp-tint` is a chat bubble and nothing else. WhatsApp green and `pass` are the only
  greens.
- The five service accents (`a-web`, `a-seo`, `a-gbp`, `a-care`, `a-social`) are for drawings
  and small marks. They do not colour sections or card tops.
- Adding a colour: compute contrast on every ground it will sit on. Do not eyeball it.

## Type

One family, Manrope. JetBrains Mono went on 2026-12-23: it set 146 small capital labels nobody
could read.

| Role | Size |
|---|---|
| Homepage H1 | clamp to 94px, tracking −0.052em |
| Page H1 | clamp to 60px with a picture, 68px without |
| H2 | clamp to 50px, tracking −0.04em |
| H3 | 20 to 26px, 800 |
| Text | 17 to 18px. Smallest anywhere 14px |

- Headings are sentences or plain names, `text-balance`, two lines on a desktop where they can
  be.
- **No labels above headings.** If a heading needs one to make sense, rewrite the heading.
- No letter-spaced capitals, no numbers like 01, no tick rules, no coloured words in a
  headline.
- `.label-text` names a column. `.meta` is a small fact beside something. `.chip` says one
  thing about an item ("Our recommendation"). Sparingly.

## Layout

- 1440px shell, margins 20 / 40 / 80. Sections 112px apart, 72 on a phone.
- Radii 10, 12, 16. One shadow recipe, and only on things that float.
- **Rows, tables and columns before cards.** Thin rules divide a list. A box is for something
  you can use (a calculator, a price, a phone), not for a paragraph.
- A section uses its width: text on one side, its picture, list or numbers on the other.
- Neighbouring sections do not share a layout.
- Long pages: a list of contents beside the text from `lg`.
- A table written in Markdown becomes stacked rows on a phone, with its first cell as the heading.
  Write cells that make sense without the column title.
- Nothing crosses the edge from 320px to 1920px. Things that scroll sideways do it inside
  their own box, with `data-scroll-x`, a name and `tabindex="0"`.

## Pictures

In order: **real work**, **our own numbers**, **a drawing that says it is one**, or nothing.

- Never a generated photograph: no meetings, offices, doctors, teams or landmarks. Everything
  in `src/assets/editorial` and `src/assets/mockups` was made by an image model, and
  `npm run check:policy` fails if a page uses it.
- The founder's portrait is the one photograph of a person.
- Client work: only what `docs/context/proof-library.md` clears.
- A picture that is moved in a redesign is replaced by a better one, never by text (owner).

**A hero shows what its headline names, and nothing that could belong to another page.** The list
of what each one shows, and why the first button stands at the left, is in
`docs/context/website-strategy.md`, "Where eyes go". A frame that crops a tall picture needs
`min-height: 0`: `overflow: clip` alone lets the picture stretch it.

Which component shows what: `Shelf` (the homepage's first picture: website, reel, Google profile),
`Sites` (one clinic in two languages and two prototypes), `SiteArt` (a page on a computer with a
phone in front), `PhoneRow` (two or three phones), `ReelTile` (a reel among other pictures),
`ReelCompare` (what we were sent, what we gave back), `ListingDrawing`, `AnswerList` (a list, and
beside it the page that answers the line you point at), `GuideThumb`, `ServiceArt`, `SpecialtyArt`, `ArticleArt`, `ClientStage` (one site,
two languages), `CarouselReader` (a row: one slide moves at a time), `CarouselDeck` (one post, slide
by slide, as on Instagram), `ReelPlayer`, `ReelCompare`, `ScrollShot`, `WorkWall`, `OwnPosts`, `CityArt` (a city's
clinics, one dot each), `OpdBoard` (a timetable that knows the day), `ClientWords`, `ListingGaps`, `PatientPhone`, `CityReviews`, `CitySpecialties`,
`RoadMap`, `Pieces` (a package drawn as the number of things in it), `DomainMap`, `RebuildArt`.

## Interaction

- Tabs and switches are radio buttons with `:has()`. No script, and the keyboard works.
- The calculator and the message helper arrive with their first answer already in the page, so
  nothing jumps. Without scripts there is a plain alternative.
- Hover only under `(hover: hover)`. Focus is a 2px outline that can be seen on every ground.
  Targets are at least 24px, 44 where a thumb is likely.

## Things that move by themselves

`src/lib/auto-choice.ts` walks a radio group through its choices (the homepage phone, the searches on
a specialty page). It stops for good when somebody chooses, has a button, and never starts for
somebody who asked for less motion. `.grow-bar` grows a chart's bar as it scrolls in, with no script.
Give a movement a job: it answers, counts or shows how something is used. If it only decorates, leave
it out. A box that looks like a button has to be one.

`Fold` is a list that stands open on a computer and is a heading that opens on a phone.

## Motion

The call button shines and its handset rings twice when it comes into view, then it is still
(`.btn-call`). One easing (`--ease-instrument`), four durations, `opacity` and `transform`/`translate` only.
Text never waits to appear. A film plays without sound and only while it is on
the screen, has a button that stops it, and starts for nobody who asked for less motion or less data. A drawing may put itself together as it scrolls in
(`.v-assemble`, `.v-part`). The FAQ's height is the one exception.
`prefers-reduced-motion` stops all of it.

## Before you call it done

`npm run build && npm run verify`, then `npx astro preview --port 4322` and `npm run qa`. Then
look at the page at 390 and 1440 with the `careinflow-review` skill.
