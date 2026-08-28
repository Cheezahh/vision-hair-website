# VZN — Phase 0 recon findings

**Gathered 25 Aug 2026** from public sources. Everything here is real, not placeholder — sources listed at the bottom.

This rewrites large parts of the pitch. Read this before `docs/pricing-playbook.md`.

---

## The headline: Victor already has a website

`vznhairstudio.com` is **live right now**, built on **Wix**.

Its complete sitemap:

| URL | Last modified |
|---|---|
| `vznhairstudio.com` | **2025-10-16** |
| `vznhairstudio.com/vision` | **2025-10-16** |

**Two pages. Untouched in ten months.**

What's on them: a "Create Your Vision" hero, a Book Now button, a Visionaries roster of 13 barbers with photos, roles, Instagram links and individual Squire booking buttons, business hours, and an Instagram feed. The `/vision` page is a dictionary definition of the word "vision" plus seven portfolio photos.

What is **not** on them, anywhere:

- **No service menu. No prices.** Not one.
- No individual barber pages — just cards on the homepage
- No shop (`/shop` returns 404)
- No classes page
- No reviews
- No FAQ, no parking info, no map beyond an address line

### Why this is the best news in this document

**He is already paying for a website every month.** Wix's business plans run roughly $27–$49/mo CAD. He has already accepted the premise of a recurring website bill, already bought a domain, already decided a website matters.

That collapses the two hardest objections in the whole pitch:

1. *"Why do I need a website?"* — He's answered that. He bought one.
2. *"I don't want another monthly bill."* — **You're not adding a bill. You're replacing one.** Growth at $99 replaces roughly $40 of Wix. The true delta is about $60/month for a site with fifteen times the pages and someone who actually maintains it.

And it changes what you're selling. Not *"buy a website"* — that's a decision. **"Your site is missing the things that make money"** — that's an upgrade, and upgrades are a much smaller yes.

---

## 166 real five-star reviews — and his website shows none of them

Squire's public profile: **5.0 stars, 166 reviews.**

Per barber: Kyle V. 27 · Victor I. 24 · Karl B. 7 · Happi V. 7 · Justin D. 3 · Josh R. 3, plus more.

**This is the single most valuable asset the business has and it is invisible on his own website.**

Three consequences:

1. **Delete the seven fake reviews with total confidence.** You're not removing something and leaving a hole — you're replacing invented reviews with 166 real five-star ones. That conversation goes from awkward to easy.
2. **`aggregateRating` becomes available.** Real ratings in structured data is what puts gold stars next to a result in Google. That was P2-blocked in `docs/local-seo-spec.md` because the reviews were fake. It isn't blocked any more — it's now one of the highest-value items on the list, pending confirmation of how the reviews can be surfaced and attributed.
3. **It's a pitch line that needs no persuasion.** *"You've got 166 five-star reviews and not one of them is on your website."*

---

## Real prices — transcribed from all 13 barber profiles

**Done and complete. `data/services.ts` is real data** — **87 service entries** across all 13 barbers, every label verified in full, nothing truncated or guessed. Old placeholder file kept as `data/services.PLACEHOLDER.bak.ts`.

Integrity check passes: the per-barber review counts sum to **exactly 166**, the shop's published total, and the 13 slugs match `data/barbers.ts` one-for-one.

### Shop-wide ranges (derived from the per-barber data, never hand-written)

| Service | Range | Barbers offering it |
|---|---|---|
| Haircut & Style | **$40–$80** | 13 |
| Haircut & Beard Trim | **$50–$90** | 13 |
| Taper & Lineup | $35–$50 | 9 |
| Lineup | $25–$50 | 6 |
| **Perm** | **$110–$200** | 6 |
| **Perm + Haircut** | **$140–$240** | 5 |
| Lineup & Beard Trim | $30–$60 | 3 |
| Taper & Beard Trim | $40–$50 | 5 |
| Beard Trim | $30–$35 | 3 |
| **Braids (2/4/6)** | **$40–$80** | **1** |
| Add-ons (wash, eyebrows, hot towel) | $5–$10 | 5 |

### Six things this data says about the business

**1. Perms are the hidden money, and they're invisible.** Six of thirteen barbers do them, and they run **$110 to $240** for two to three hours of chair time. Carlo's Perm + Haircut (Whole Head) at **$240** is the single most expensive service in the shop. Karl runs the deepest perm menu — top-only, loose curls, tight curls and afro curls, $140 to $200. **The current website does not contain the word "perm."** Someone searching "men's perm Toronto" has no way to find them.

> "Your most expensive service is a $240 perm and there's no way to find out you do perms."

**2. Squire advertises the deposit as if it were the price.** Its shop page shows **"Perm — $70."** The perm costs $140+. Victor's perm & haircut displays $110; it's actually $220. That undersells the service *and* sets a customer up for a surprise at the chair. The new `services.ts` carries a `fullPriceCAD` field precisely so the site shows the real number and the deposit as a note.

**3. Henderson is the only braider in the shop.** 2 Braid $40, 4 Braid $60, 6 Braid $80. Nothing anywhere says VZN does braids.

**4. The menu is inconsistent across barbers.** The same haircut is called "Haircut", "Haircut & Style", "HAIRCUT + STYLE", and "Clipper Cut/Taper/Side…" depending on whose profile you're on. A customer comparing two barbers can't tell whether they're comparing the same thing. The site's canonical grouping fixes this without anyone having to re-do Squire.

**5. The price spread is 2×, and nothing explains it.** The same cut is $40 with Jun and $80 with Victor or Happi. That's a legitimate seniority ladder — apprentice, barber, owner — but a customer just sees two prices and no reason. Saying it out loud on the site turns an arbitrary-looking gap into a justified premium.

**6. Uriel is the most-booked barber with the thinnest menu.** 32 reviews — more than either owner — and only three services listed. Worth mentioning to Victor as an observation, not advice.

**Also undocumented:** after-hours and emergency rates exist (Happi $150, Victor $120, Josh $100) and appear nowhere publicly.

### The ROI number, now computed from real data

Weighting each barber's base haircut price by their review count as a proxy for volume:

**Weighted average base cut: $56.48.**

| Visits/year | Value of one regular | Regulars to cover $2,400 |
|---|---|---|
| 12 | $678 | **4** |
| 15 | $847 | **3** |
| 17 | $960 | **3** |

With a typical beard add-on the average ticket is closer to $66, and it stays at 3–4. **The answer is three to four new regulars, and it does not move.**

Still ask him for his own number in the room (playbook §4) — a figure he says out loud is one he can't argue with. But now you know exactly where it lands before you walk in.

### Menu status: complete

Every service for every barber is captured and every label verified in full. Counts reconcile against Squire's own "show all N services" totals. Late additions worth noting: **Karl's AFRO CURLS PERM (FULL HEAD) at $200** — which raised the shop's perm ceiling from $180 — plus his Hot Towel, and Josh's "Taper lineup with beard lineup ONLY" at $45.

One name check outstanding: the repo says "Justine Dela Vega", Squire's page footer says "Justin Dela vega".

**A privacy call I made:** two after-hours services (Josh's and Happi's) carry a barber's **personal mobile number inside the service name** on Squire. Those numbers are stripped from the data and flagged `privateContact: true`; the JSON-LD builder excludes them from public markup entirely. Republishing a barber's personal phone on a marketing site is each barber's decision, not something that should ride along from a data import.

---

## Corrections to the repo

| Field | Repo has | Reality | Action |
|---|---|---|---|
| `site.address.postalCode` | `""` | **M1B 2N5** | **Done — and I had this wrong before.** I previously said M1B 5R5 and called the Fresha listing an outlier. The Google Business Profile says **M1B 2N5**, and Fresha agrees; Squire and the Chamber of Commerce say M1B 5R5. It's two sources each, so it isn't settled — but the site must match the GBP, because that's the record Google itself uses for local search. Worth one question to Victor |
| Sunday hours | `11:00 AM – 6:00 PM` | **12 – 5 p.m.** | **Done.** Also a correction: I earlier said a Fresha listing showed Sunday closed. The GBP shows Sunday **open, 12–5** — shorter than the 11–7 the rest of the week. The repo's 11–6 was invented and wrong in both directions |
| Domain `url` | marked PLACEHOLDER | Confirmed, live | Note the live Wix site uses the **`www.`** host — decide which is canonical and 301 the other |
| Barber count | **13** | **13** ✓ | **Resolved.** My earlier "14" was wrong — a bad grep counted a type definition. All thirteen names match Squire one-for-one. Correct this everywhere in the pitch |
| Service prices | 17 flat placeholders | 84 real entries, per barber | **Done** — `data/services.ts` rebuilt |
| Reviews | 7 invented | 166 real, 5.0★ | Delete the fakes; wire up the real ones |
| Domain | "PLACEHOLDER — confirm" | **He owns it, it's live on Wix** | Confirmed. Note the live site uses the `www.` host |

### One more thing to check

There's a **Setmore** booking page at `victorignacio.setmore.com` alongside the Squire setup. Probably legacy, possibly Victor's personal overflow. Worth one question — if two booking systems are live, that's a real operational problem you can point at, and fixing it is free goodwill.

---

## How the pitch changes

### The old frame

*"I built you a website. Here's what it costs."*

### The new frame

*"You've got a two-page site from last October with no prices on it, and 166 five-star reviews nobody can see. Here's the same shop, done properly."*

That's a much easier sale, and every part of it is verifiable in front of him on his own phone.

### The four lines that write themselves

**1. The prices.**
> "Someone searching 'how much is a fade in Scarborough' — your site can't answer that. It doesn't have a single price on it. That question is either a DM to one of your guys, or it's them booking somewhere that does answer it."

**2. The reviews.**
> "You have 166 five-star reviews on Squire. Your website shows zero of them. That's the best thing about this business and it's hidden behind a booking login."

**3. The staleness.**
> "Your site hasn't been touched since October. That's not a criticism — it's what happens when updating it is a job. That's exactly what the monthly is for."

**4. The monthly, reframed.**
> "You're already paying Wix. This isn't a new bill, it's a better one — and it's the difference between two pages and thirty, with someone actually keeping it current."

### One tone warning

He built that Wix site, or paid someone he knows to. **Do not trash it.** The framing is always *"it's doing its job, it's just not doing these five other jobs"* — never *"this is bad."* Attack the gap, never the thing he made.

---

## What Phase 0 still needs from you

Almost everything is now confirmed. What's left:

- [ ] **Is the Google Business Profile claimed?** The screenshot showed a "Suggest new hours" link, which is the view a *non-owner* gets — so this is still unanswered. If it's unclaimed, that's a free win to hand Victor in the meeting.
- [ ] **Do the 166 Squire reviews have Google equivalents?** Squire reviews live on Squire; Google ranks on Google reviews. If the Google listing is thin, asking clients for Google reviews is the single highest-leverage thing the shop could start doing this month — and it costs nothing.
- [ ] **Confirm Sunday** — open or closed
- [ ] **Reconcile the roster** — 13 vs 14
- [ ] **Screenshot his Wix homepage** — you want the before/after side by side in the meeting. It is the entire pitch in one image.

---

## Sources

- [Vision Hair Studio — Squire profile](https://getsquire.com/discover/barbershop/vision-hair-studio-toronto) — prices, durations, 166 reviews, barber roster, postal code
- [vznhairstudio.com](https://www.vznhairstudio.com/) — the live Wix site
- [vznhairstudio.com/vision](https://www.vznhairstudio.com/vision) — second and final page
- [pages-sitemap.xml](https://www.vznhairstudio.com/pages-sitemap.xml) — two URLs, both modified 2025-10-16
- Google Business Profile (screenshot supplied) — **Sunday 12–5 p.m.**, Mon–Sat 11–7, postal code **M1B 2N5**
- Squire booking flow (screenshots supplied) — the last three services, from Karl's and Josh's "show all" lists
- [Fresha listing](https://www.fresha.com/lvp/vision-hair-studio-sheppard-ave-e-scarborough-gnn7Kj) — unaffiliated third-party listing; agrees with the GBP on M1B 2N5
- [Chamber of Commerce](https://canada.chamberofcommerce.com/business-directory/ontario/scarborough/barber-shop/841953-vision-hair-studio) and [OpenGov CA](https://opengovca.com/toronto-business/B56-5109635) — postal code M1B 5R5, registered as 12557380 Canada Inc
- [Setmore — victorignacio](https://victorignacio.setmore.com/) — possible second booking system
