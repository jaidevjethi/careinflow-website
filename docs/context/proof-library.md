# Proof library

> What CareInflow may say publicly about each real client, what is still to be
> collected, and the rules that keep the evidence honest. Read this before
> adding a client's name, logo, link, quote, screenshot or number anywhere on
> the site. The client list itself lives in
> [`src/config/clients.ts`](../../src/config/clients.ts).

CareInflow is new, and real practices already trust it with meaningful work.
That is the message, and three real relationships stated precisely carry it
better than any logo wall could. The aim is to look more *proven*, never bigger.

## The order of proof

Strongest first. Never mix the categories, and never let a visitor mistake one
for another.

1. Real client + real work + public case study
2. Real client + real work + permission to show the name and logo
3. Real client + real work + permission to link to the work
4. Real client relationship without public attribution
5. Sample or demonstration work, labelled as a sample wherever it appears

## Status, as of 2026-12-23

| | Pramukh Multispeciality Dental Clinic | Akshar Wellness | Sadbhav Physiotherapy Clinic |
|---|---|---|---|
| Where | Mehsana | Mehsana | Mehsana |
| Trusted with | The website | Healthcare content: reels, posts, clinic creatives, flyers | Healthcare reels |
| Proof level today | 1: public case study | 3: name and link | 3: name and link |
| Name on the site | Yes | Yes. "Akshar Wellness" is the public name the owner confirmed on 2026-10-08 | Yes |
| Link | pramukhdentalclinic.com and /work/pramukh-dental/ | instagram.com/akshar_360_wellness | instagram.com/sadbhav_physiotherapy_clinic |
| Logo | Cleared for the printed flyer (owner, 2026-10-09). Site use not yet decided | Cleared for the printed flyer (owner, 2026-10-09). Site use not yet decided | Cleared for the printed flyer (owner, 2026-10-09). Site use not yet decided |
| Doctor named in print | Dr. Chinmay H. Patel. Cleared for the printed flyer (owner, 2026-10-09) | Dr. Dipesh Prajapati. Cleared for the printed flyer (owner, 2026-10-09) | Dr. Ketul Oza. Cleared for the printed flyer (owner, 2026-10-09) |
| Name on the printed flyer | Pramukh Multi-Speciality Dental Clinic | Akshar Wellness | Sadbhav Neurodiagnostic and Physiotherapy Clinic |
| Testimonial | Public, on Google, from Dr. Chinmay Patel. Quoted on the site on the owner's instruction (2026-12-24) | Public, on Google, from Akshar Laboratory. Quoted on the site on the owner's instruction (2026-12-24) | None. Ask |
| Screenshots of the work | Website screenshots in the case study. One reel excerpt, listed below: yes (owner, 2026-12-24) | One reel excerpt, listed below: yes (owner, 2026-12-24). Anything else: ask first | None on the site. Ask first |
| Numbers | Build facts only: 16 treatment pages and 33 pages in each language, English + Gujarati (counted 2026-12-25). No speed figure until it is measured again | None recorded yet | None recorded yet |

Name and link permission for Akshar Wellness and Sadbhav comes from the owner,
who placed them on the site as real clients for social-media work. Nothing
further — logo, quote, screenshot, figure — goes up until the client has agreed
to that specific use. Logo use is never a condition of working together.

Print is recorded separately from the site. On 2026-10-09 the owner confirmed
that all three practices agreed to their logo and their doctor's name appearing
on the printed front-side flyer, under the names in the last row above (Pramukh
and Sadbhav are written differently there than on the site). That clearance
covers the flyer only; putting a logo or a doctor's name on the website is a
separate decision, still to be made.

## What to collect next

Only real, recorded evidence. Build it up over time; do not rush three
artificial case studies.

**Akshar Wellness (content):**
- How many reels, posts, creatives and flyers have been delivered, and over which months
- Turnaround from footage received to finished piece, logged per piece
- Before and after examples of one piece, with the client's consent
- A sentence in their own words

**Sadbhav Physiotherapy Clinic (reels):**
- Number of reels delivered and the formats (explainer, exercise, testimonial)
- Turnaround, logged per reel
- Examples, with consent
- A sentence in their own words

**Pramukh (website):**
- Anything new on the listing or the site that the clinic is comfortable sharing, with its date
- A sentence in their own words

Never publish reach, follower growth, leads, appointments or revenue unless the
number was genuinely recorded and the client has agreed to its use. A case study
can be strong on volume, turnaround, consistency, examples and process alone.

## Testimonials

- **From Google (2026-12-24).** The owner asked for the reviews on our Google listing to be shown. Of the
  seven there, two are from practices we worked for and say what they liked. Those two are used, word for
  word, beside the work they are about, each with a link to Google. The other five praise the services in
  general and do not say what we made, so they stay on Google. If one of them turns out to be a client,
  add the work first and the words with it.
- No stars and no "4.9" beside them: our own carousel tells doctors that 4.9 is ordinary.
- Never written on a client's behalf and presented as their quote.
- Never edited so heavily it stops being their voice. Fix spelling; keep the meaning and the words.
- Specific beats warm. "They turn our raw videos into ready-to-post reels within the agreed turnaround" is worth more than "Great service!"
- Stored in `src/content/testimonials/` only once approved, with the date. That collection renders nothing while it is empty, which is correct.
- Never in JSON-LD as a `Review` — the metadata guard fails the build on one.

## Privacy rules for anything from a client's account or clinic

Healthcare first. Before any screenshot, clip or example goes on the site, blur
or remove:

- patient names, faces and phone numbers
- treatment records, reports and appointment details
- WhatsApp conversations
- identifying photographs, unless the patient's written consent covers this use

If in doubt, leave it out.

## Asking a client

Short, in plain words, and it must be easy to say no. Something like:

> Hi Dr. ___, one quick question. We'd like to show the work we've done together
> on the CareInflow website. Would you be comfortable with us (1) showing your
> clinic's logo, (2) linking to your Instagram or website, and (3) quoting one
> line from you about working with us? Any one of these is fine, or none. It
> changes nothing about our work together either way.

Record the answer and its date in the status table above.

## Our own work as proof (2026-12-23)

CareInflow's own Instagram posts need nobody's permission, and until this date the site
showed none of them. They are in `src/config/content-work.ts`. Only posts that are
already public go in. Slides 7 and 8 of the reviews carousel stay off the site: they tell
a clinic to ask every patient for a review.

The clinic count (`src/config/city-data.ts`) is ours too. Publish totals only. Never a
clinic's name, never the raw list, always the date.

Choose pages whose wording would pass the 2026 rules for doctors.

## Reels on the site (2026-12-24)

The owner asked for real reels from the project folders of Pramukh and Akshar. What may be in
one is in `src/config/reels.ts`, and these are the only excerpts in the repository:

| Reel | What is shown | What was left out |
|---|---|---|
| Pramukh, dental implants | The first 20 seconds: a question, then drawings | The clinical case that follows |
| Akshar, before Diwali | 14 seconds of the doctor speaking, as filmed and as edited | The offer at the end |
| CareInflow's own | All of it | Nothing |

**The owner confirmed on 2026-12-24 that both practices agreed** to these excerpts being on this
website, and was told that this includes the doctor being seen here. That is a different use from
their own Instagram, and it covers these excerpts and nothing else. If either changes its mind,
take the reel out of `reels.ts` and the pages that use it follow.

Full case reels, community camps with members of the public, and staff comedy stay off the site.
