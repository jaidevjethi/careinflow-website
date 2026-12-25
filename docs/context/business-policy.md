# Business policy: what CareInflow takes on, and what stays the client's

The plain-language version of [`src/config/policy.ts`](../../src/config/policy.ts),
which the website reads. Change both together. `npm run check:policy` fails the
build when a retired promise comes back.

In force from 23 December 2026. Agreements made before that are honoured as they
were written.

## 1. New websites only

CareInflow designs and builds new websites. It does not repair, finish, take over
or maintain a website somebody else built, and does not sell WordPress, theme or
plugin help.

A practice with an old website is one of the best clients there is. The offer is a
complete replacement:

> Already have a website? Keep your domain. We build your new website from the
> ground up.

| They keep | We make new |
|---|---|
| The domain name | The design |
| Business email, untouched | The code |
| Page addresses that bring people in, kept or redirected | The pages, chosen from what patients need |
| Their own words and photographs, within the page limit | |

If the current site is doing its job, say so and suggest something smaller, or
nothing. After any replacement, search results can move for a while. Never promise
otherwise.

## 2. Who can have what

| The practice | New website | Extra page, Gujarati version | Website Care, Local SEO & Google Care | Google rebuild | Google listing care | Content |
|---|---|---|---|---|---|---|
| No website yet | Yes | Yes | After launch | Included in the website | After launch, inside Google Care | Yes |
| Has a site we did not build, wants a new one | Yes | Yes | After launch | Included in the website | After launch, inside Google Care | Yes |
| Has a site we did not build, keeps it | No need | No | No | Yes | Yes, quoted | Yes |
| Has a site we built | | Yes | Yes | Yes | Inside Google Care | Yes |

The price calculator enforces this table (`ALLOWED` in `src/lib/estimate.ts`), and
the tests check it.

## 3. Domains, hosting, email, accounts

Everything is in the client's name, from the first day. See
[domain-onboarding.md](domain-onboarding.md) for how that is done.

- **Domain.** Theirs. Paid to the registrar every year. We connect it. No transfer
  to us, and we never ask for a personal password.
- **Hosting.** Theirs. We recommend, set up and deploy. Never promise it is free:
  that is another company's price list.
- **Email.** We leave it alone. Setting up or moving it is quoted.
- **Google listing, Search Console.** Theirs. We are added as a manager.
- **The website.** Theirs, once paid for. If they leave, it stays online and we hand
  over the files and notes.

## 4. The free review

A first look, not an audit. In two working days: whether Google shows the right
details, what recent reviews say to a new patient, whether the website reads
properly on a phone, and how easily a patient can make contact. The result is a
short written note with the one or two things worth fixing first. Search research, a
study of nearby practices and a page plan are paid work.

## 5. It runs in writing

Brief, quote, words, approvals: on WhatsApp or email. A call is welcome and never
required.

### Content, since 2026-12-25

A plan for each month and simple filming guidance are inside every content package:
topics, the right format for each, what to film and how. The doctor or the team
records it. Posting is an extra with a separate fee, quoted in writing, once the
client gives access through Meta's own settings. We do not film in other cities at
present. Replying to comments and running ads are not offered.

## 6. Where we work

One studio, in Mehsana. Gujarat first, then the rest of India, then abroad. Rupee
prices are for practices in India; work abroad is quoted. Every city on the site is a
place served, never a place staffed.

## 7. The rules our clients publish under

On 6 October 2026 the National Medical Commission issued
[guidelines on advertising](https://www.nmc.org.in/whats-new/download/1874) for
registered doctors and for hospitals.

- **Teach what is allowed.** The founder's instruction: show doctors what they can
  publish, and that the rules set good doctors apart. Never write about ways round
  them. Where a clause is unclear, say "ask your council".
- **Reviews and testimonials.** A registered doctor may not request or share them for
  promotion on social media (3.2). Do not tell clinics to ask every patient for a
  review. Help them answer the ones they get.
- **Information, not marketing.** A registered doctor may not "engage any third party
  for marketing medical services", and nobody may do for a doctor what the doctor may
  not do (8.1). So what we make for one teaches, announces or states a fact. If somebody
  asks for promotion, we say no and show what is open instead. A hospital has more room,
  for factual information (8.3, 9.1). Where the line falls is not defined: "ask your
  council".
- **Rankings.** Nobody may manipulate rankings or visibility to give a misleading
  impression (8.1). Correcting true facts is not that. Bought links and reviews are.
- **Pay.** Our fee is for the work. It may never depend on how many patients it
  brings (8.1).
- **Signature.** Name, qualification, registration status and number go on every
  doctor's post (3.2).
- **Responsibility** stays with the doctor even when we make it (4.4), so a doctor
  approves every piece.

These rules cover what we make for doctors, not CareInflow's own posts.

## 8. What we never claim

A ranking, a place on Maps, reach, enquiries or patients. Being the best, the
leading or the cheapest. Awards, ratings, client numbers or results we cannot show.
No countdowns, no discounts, no deadline on a quote. The content packages' lower
rate for a new client's first three billed months is a rule for everyone, always
shown beside the regular price.
