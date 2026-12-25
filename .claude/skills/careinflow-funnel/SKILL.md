---
name: careinflow-funnel
description: How CareInflow's pages ask for the next step, which button belongs where, what each WhatsApp message says and what is counted. Use when adding a page, editing a button or link, or changing navigation.
---

# CareInflow funnel

Everything ends in one WhatsApp message to 97734 56668. There are three ways to start it,
and one page, `/contact`, that carries all three.

| Ask | For | Where it lives |
|---|---|---|
| **Get a written quote** | Anybody who knows what they need. The main ask, sitewide | `/contact`, the header, every `CtaPanel` |
| **Free review** | Anybody who does not | `/contact/#review` |
| **Send a sample clip** | Doctors who already record | `/contact/#content`, the content pages |

A page asks for one of them. The other sensible step goes in `nextStep`, as a link. Never
invent a fourth route or a second enquiry page.

**Two buttons, side by side: Call now, and WhatsApp** (founder, 2026-12-25). `Ask.astro` is the only
place they are made: yellow and green, the number on a computer because a computer cannot dial, and
under them whether somebody is there right now, by India's clock (`src/lib/answering.ts`).

**The work still runs in writing.** A call is offered, never a condition. Never write "let's hop on a
call", never state how long one takes, and never put "no call needed" beside a call button.

## What goes where

| Placement | Component | Rule |
|---|---|---|
| Header | The number from 1280px, and "Get a written quote" → `/contact` | Quiet, so that the hero's two buttons stay the loudest |
| Homepage hero | `Ask`: Call now, WhatsApp | At the left, straight under the headline |
| Hero of a service, city or specialty page, About, Contact | `Ask` with that page's message, plus one link in its slot | The message names the city or specialty. **A green button says WhatsApp, or what you send on it.** "Get a written quote" always opens `/contact`: the same words may not lead to two places |
| A guide | Beside the text: the service it explains, with its price (`SERVICE_FOR` in `resources/[slug].astro`) | Google shows the guides, not the service pages, so the way across is near the top |
| Beside the form, and beside the work | `ClientWords` | A client's own words from Google, where somebody decides |
| `/contact` | `EnquiryHelper` | Seven needs, one optional line, name, city. It writes the message in the browser |
| `/pricing` | `PriceEstimator` | Situation first. Nothing monthly preselected. "Send this on WhatsApp" |
| Page close | `CtaPanel` | `offer` picks the words. `beside`: a page that sells ends in the conversation that follows, a page to read or to find a city on ends with the founder's face. One per page. A guide closes on the free review, on a clip if it is about content, on a website quote if its topic is `choosing` |
| Phone and small tablet | The bar in `BaseLayout` | Call now and WhatsApp, on every page. Where the hero has its own buttons, give their row the class `hero-ask`: the bar then waits until they have scrolled away |

## Messages

Never link a bare `wa.me`. Use `whatsappFor(key)` or `whatsappWithMessage(text)` from
`src/config/site.ts`. The one exception is `whatsappShare(text)`: no number, for a visitor to forward
something to a person of their own, as with the twelve questions. It is not counted as an enquiry. A message says what they want in their own words and ends where they
type. Nothing in it promises a result.

**A clinic's name never goes into a link in the page.** The helper builds the final address
at the moment of the click, because session replay can read attributes.

## Navigation

Services ▾ · Work · Pricing · About · Resources, and the quote button. `SERVICE_MENU`,
`NAV_ITEMS` and `FOOTER_GROUPS` in `site.ts` are the only lists. "Work" lives at `/work/`:
change the label if you must, never the path. Every city in `serviceAreas` is in the
footer.

## What is counted

`Analytics.astro` sends Microsoft Clarity seven names and nothing else: `whatsapp_open`,
`phone_call`, `booking_open`, `client_site_open`, `instagram_open`, `calculator_used`,
`message_helper_used`. No text, no choices, no address. A new event needs a line in
`/privacy`; a new tool is the founder's decision.

## A new page

1. One question it answers, and the H1 says so.
2. Real work, a number of our own or a drawing near the top.
3. A price, or where to find it.
4. Two to six questions people really ask, in `faqs.json` or the frontmatter.
5. One `CtaPanel`, with the right `offer` and a `nextStep`.
6. A link in from the menu, the footer or two related pages.
7. `npm run build && npm run verify`.
