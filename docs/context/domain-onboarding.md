# Domains, hosting and handover: how it is done

For whoever runs a website project. The client's version of this is the page
[/website-ownership/](https://www.careinflow.com/website-ownership/).

**The one rule:** the client owns every account. If you are about to register, buy or
sign up for something in CareInflow's name on a client's behalf, stop.

## At the start

Ask in writing, before design begins.

- [ ] Domain: what is it, which registrar, whose name, whose card, when does it renew?
- [ ] Who has the login, and is that person still at the clinic?
- [ ] Is there email at the domain? Which provider?
- [ ] Is there a website now? Who built it, where is it hosted, who can sign in?
- [ ] Google Business Profile: who is the owner? Is there a second listing?
- [ ] Search Console: does it exist?
- [ ] Who at the clinic approves the medical facts? Who approves the money?
- [ ] For doctors: exact name, qualifications, registration number, council.

### If they have a domain

Nobody transfers anything. Either the client gives delegated access through the
registrar, or we send exact settings and they make the change. Never accept a
personal password. If one is sent, ask them to change it.

### If they need a domain

They buy it themselves, in their name, with their email and card. Send two or three
names that are free, and the steps. If they want us to sit with them and do it, that is
quoted first.

### If they have lost access

Sort this out before anything is quoted. The registrar decides who the owner is. Give
them the registrar's support page and what they will be asked for: invoice, ID, clinic
registration.

## Before the switch

- [ ] Export or photograph **every** DNS record: A, AAAA, CNAME, MX, TXT (SPF, DKIM,
      DMARC, verification codes), and the TTLs. Store it with the project.
- [ ] Mark which records belong to email. Nobody touches those.
- [ ] List every address on the old site from its sitemap, Search Console and a crawl.
- [ ] Agree in writing which addresses stay, which redirect and where to, which end.
- [ ] Lower the TTL on the records that will change, a day ahead.
- [ ] Keep a full copy of the old site, and leave its hosting running.
- [ ] The client has seen the new site privately and said yes in writing.

## The switch

- [ ] Change only the records for the website.
- [ ] Open the site on a phone on mobile data. Check the padlock.
- [ ] Send and receive a test email.
- [ ] Open twenty old addresses, the busiest first. Each lands on the right page in
      one hop.
- [ ] Submit the new sitemap in Search Console, in the client's account.
- [ ] Look at the Google listing: website link, name, number, hours all agree.

**To go back:** put the saved records in again. That is why they were saved and why the
old hosting is still running.

## After

- [ ] Next day: redirects, forms of contact, Search Console errors.
- [ ] One week: anything Google cannot find.
- [ ] One month: tell the client the old hosting can be cancelled. They cancel it.
- [ ] Keep the redirects for at least a year.

## Handover, on every project

- [ ] The client's account owns the domain, hosting, Google listing and Search Console.
      Check by looking, not by asking.
- [ ] CareInflow is a manager, not the owner, wherever a role exists.
- [ ] The files, and a one-page note: where everything is, how to publish a change, which
      records matter, what renews when and who is billed.
- [ ] No password of theirs is kept by us.
- [ ] The renewal date is in the client's calendar.
