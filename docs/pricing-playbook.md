# VZN Website — Pricing & Sales Playbook (internal) · v2

**For:** you, before the Victor conversation
**Updated:** 25 Aug 2026 · All figures CAD

---

## What changed in v2, and why it matters

You were right to push on the numbers. Here's the honest audit:

| Figure I used in v1 | Where it came from | Status |
|---|---|---|
| Class prices $150 / $200 | `data/classes.ts` | **Invented.** File header marks it `// PLACEHOLDER — confirm with client` |
| "One cohort = $1,200–$1,600" | Built on the above | **Pulled.** Was doing real work in the pitch on a fake foundation |
| Average ticket ~$45 | `data/services.ts` | **Invented.** That file's header literally reads *"ALL PRICES ARE PLACEHOLDERS"* |
| "$675/year per regular" | Built on the above | **Pulled** |
| "Four new regulars pays for it" | Built on the above | **Restructured** — see §4 |
| Market rates ($2,000–$20,000 bands) | Published 2026 Toronto/Canada pricing guides | **Solid.** Keep using these |
| Scope counts (30 URLs, 13 barbers, 3,600 lines) | Counted directly from the repo | **Solid** |

I curated none of the class prices — they came out of your repo — but the repo flags them as invented, so I should have caught that before putting them in a sales argument. Nothing price-dependent goes in the pitch until it comes from Squire or from Victor's mouth.

**The good news:** §4 is now stronger because of it. Making Victor supply his own numbers is a better close than presenting mine ever was.

---

## 0. The plan

Your sequence was: confirm prices → fix services page → build the script. The instinct is right, but there's a trap in step one: *confirming prices means contacting Victor*, and any contact with Victor about money is a sales moment. You do not want to stumble into it holding a half-finished argument.

Two fixes. First, you can get most of the real prices **without asking him at all**. Second, §4 is rebuilt so the script no longer waits on the numbers.

### Phase 0 — Recon — **mostly done, see `docs/recon-findings.md`**

Squire's *booking* pages are closed to automated readers, but its public *discover* profile is not, and it gave up almost everything. Headlines:

- **Victor already has a live website** — `vznhairstudio.com`, on Wix. **Two pages. Last modified October 2025.** No prices, no service menu, no shop, no classes, no reviews, no individual barber pages.
- **166 real five-star reviews** on Squire. **Zero of them appear on his website.**
- **His real prices are published**, and they're set *per barber*, not shop-wide — the same cut is $40 with Jun and $80 with Victor. 84 services, not 17, with 50% deposits on perms.
- **Postal code is M1B 5R5.** Domain is owned and live.

Read `docs/recon-findings.md` before anything else — it changes the frame of the entire pitch and lists the repo data that's now provably wrong.

- **The full menu is now captured** — 84 real service entries across all 13 barbers are in `data/services.ts`, verified against Squire's own totals (per-barber review counts sum to exactly 166).
- **Perms are the hidden money:** six barbers, **$110–$240**, and the website never mentions them. Braids too — Henderson is the only one, and nobody knows.

**Still needs your browser:** the Google Business Profile, and whether Sunday is open or closed. Also **screenshot his Wix homepage** — you want the before/after side by side in the room.

### Phase 1 — Truth pass on the data — **prices done**

`data/services.ts` is rebuilt from real Squire data: 84 entries keyed by barber, with the shop-wide ranges *derived* rather than hand-written so two numbers can never drift apart. Old file kept as `data/services.PLACEHOLDER.bak.ts`. Roster verified — 13, matching Squire exactly.

Still to do here: wire the pages to the new shape, and chase the stragglers (Josh 1 service, Karl 2, eight truncated labels).

**And delete the seven fake reviews.** Not "replace later" — delete now. Ship the section empty or hidden. Invented testimonials on a live business site is the one thing here that can actually hurt him, and hurt you. More in §7.

**Why this phase matters more than the script:** the single most persuasive thing you can do is open the site in front of him with *his own prices already on it*. That's not a pitch. That's a demo of something that already exists and already works. Everything else is supporting argument.

### Phase 2 — Services page + structured data rework

Now unblocked, and the data layer is already done. Full technical spec is in `docs/local-seo-spec.md` — the empty postal code, and the `hasOfferCatalog` gap that's currently costing him search visibility. Note the spec's proposed flat `priceCAD: number` is superseded: real pricing is per-barber with ranges and deposits, which is what `data/services.ts` now implements. This phase is also the page removal he asked for.

### Phase 3 — Finalize the script

ROI number is settled (three to four regulars — §4). Run the §5 discovery questions, pick the tier you'll recommend, fill in your name and contact on the proposal.

### Phase 4 — The meeting

Demo first. Discovery questions second. Price third. Proposal sent same day, in writing, while it's warm.

### The one sequencing rule

**Do not send the proposal before he has seen the site with real prices on it.** A price with no demo in front of it is just a number to negotiate down. A price attached to a working thing with his own shop on it is a decision.

---

## 1. The number: $2,400

Unchanged from v1, and the market data behind it is the part that held up.

What's actually in the repo: **~3,600 lines** of hand-written TS/TSX, **9 page templates**, **~30 live URLs** (13 barber pages + 7 product pages + 9 core), 21 custom components, a working cart, LocalBusiness structured data, **13 per-barber Squire deep-links**, deployed and live.

Against the 2026 market:

| Tier | Price band |
|---|---|
| Canadian freelancer, small business site | $1,500 – $5,000 |
| Barbershop-specific freelance build | $2,000 – $10,000 |
| Toronto agency, brochure site (1–5 pages) | $3,000 – $7,500 |
| Toronto agency, small business (6–20 pages) | $7,500 – $20,000 |
| Toronto freelance hourly | $60 – $120/hr |

By page count this is the *6–20 page* tier. By hours, $1,200 prices your work at **20 hours** at the floor rate — less than you spent on the Railway deploy and the preview-guard debugging alone.

**Fair market: $3,500–$5,000. Ask: $2,400. Floor: $1,800.**

**Why not ask market?** Victor's anchor is "reaching a thousand." Tripling it unannounced recreates the Grodzyinsky blowup from the opposite direction. $2,400 is double the anchor — that's a conversation. $3,800 is a shock, and shocks become stalls.

**The mechanism:** split it **$1,200 deposit / $1,200 at launch**. The first cheque is exactly the number he already accepted. He only ever says yes to $1,200 at a time; you get 100% of your price.

---

## 2. The price reveal

In person, not text. Text is where the last one died.

**Order: demo → discovery → value → market → number → split.** Never open with the number.

> "Vic — before anything else I want to put the money on the table, because I don't want it weird later. I've been in your chair two and a half years. I built you a real site, not a template.
>
> Agency on Yonge with this brief — 13 barber pages, the shop, the classes, the booking links — seven, eight thousand. Freelancer, three to five.
>
> I'm asking **$2,400**. And I'll split it: **$1,200 to start, $1,200 the day it goes live.** So it's the thousand you were already thinking, twice, and the second one only happens after you've watched it working.
>
> After that hosting and updates are **$99 a month** — domain, hosting, and me changing your prices and your roster whenever they move. And if you'd rather not, you take the code and host it yourself. It's yours either way."

Then **stop talking.** The silence after a number is the most valuable part of the pitch. First one to speak loses.

### If he flinches — change the shape, not the price

1. Three payments of $800 — deposit, launch, 30 days after
2. $1,800 build + 12-month care plan at $99/mo → $2,988 year one
3. $1,200 build + mandatory 12-month plan at $129/mo → $2,748 year one *(floor version)*

Never $1,200 flat with nothing attached. And if he wants a cheaper site, **remove scope** — the shop page, the classes page — never the same site for less.

---

## 3. Sell the business, not the build

He doesn't care that it's Next.js. Every argument below ends in money or time.

**Frame the whole meeting correctly:** he's visibly getting clients — 166 five-star reviews confirms it. Do not sell this as a fix for a problem he doesn't have. Sell it as **leverage on something already working**: *"you're winning and leaving money on the table,"* never *"you need help."*

**And you are not selling him a website — he has one.** You're selling the upgrade. Recon changed this frame completely:

> "You've got a two-page site from last October with no prices on it, and 166 five-star reviews nobody can see. Here's the same shop, done properly."

Every part of that is checkable on his own phone while you say it. Three lines that now write themselves:

- **Prices:** *"Someone searching 'how much is a fade in Scarborough' — your site can't answer that. It doesn't have a single price on it. That question is either a DM to one of your guys, or it's them booking somewhere that does answer it."*
- **Reviews:** *"You have 166 five-star reviews on Squire. Your website shows zero of them. That's the best thing about this business and it's hidden behind a booking login."*
- **Staleness:** *"Your site hasn't been touched since October. That's not a criticism — that's what happens when updating it is a job. That's exactly what the monthly is for."*

**Tone warning:** he built that Wix site, or paid someone he knows to. **Never trash it.** The framing is always *"it's doing its job, it's just not doing these five other jobs."* Attack the gap, never the thing he made.

### A. Thirteen barbers, thirteen booking links

The strongest one, and it's already built.

Every barber has his own page, bio, gallery and **direct Squire link**. So:

- Each barber puts *his own page* in his IG bio instead of a shared shop link. His followers land on him, book him. No drop-off.
- The shop stops being one phone number and becomes 14 channels that market themselves.
- **Recruiting:** a barber choosing between chairs sees he gets a real profile page here. That's a hiring argument that costs Victor nothing.

> "Every one of your guys gets his own page and his own booking link. They put it in their bio, their clients book them directly, and every one of those bookings is in your chair. You just turned thirteen barbers into thirteen ways people find the shop."

### B. Local search — what the structured data actually is

You asked for detail, so here it is properly. Full technical spec and fix list: `docs/local-seo-spec.md`.

**The problem it solves.** Google can read the words on his page, but it can't reliably tell that "9390 Sheppard Avenue E" is the shop's address rather than a sentence about a street, or that "11:00 AM – 7:00 PM" are opening hours rather than a class time. Structured data is a hidden block on the page that says it in a format Google doesn't have to guess at: *this is a hair salon, this is the address, these are the coordinates, these are the hours, this is the phone number.*

**What's in his site right now.** `app/page.tsx` emits a JSON-LD block typed `["HairSalon", "LocalBusiness"]` carrying name, description, URL, email, phone, price range, street address, GPS coordinates, a full opening-hours table, the Instagram link and a map link. Every barber page emits a second block typed `Person` — name, job title, bio, specialties, and `worksFor` pointing back at the salon. That last part is genuinely good: it tells Google *these thirteen people work at this business*, which is how a search for a barber by name can surface the shop.

**What it buys him, honestly.** It is the standard, expected setup for local search — the thing every competitor's site either has or should. It makes him eligible for the richer Google result (hours, map pin, tap-to-call) instead of a plain blue link, and it feeds Google a consistent second source that corroborates his Google Business Profile. Consistency between the two is one of the things local ranking actually rewards.

**What it is not.** It is not a ranking button. Structured data makes him *legible and eligible*; the Google Business Profile, real reviews and proximity do the ranking. Never promise Victor a position.

**Three things worth telling him, because they're concrete:**

1. **His postal code is currently blank** in the data (`data/site.ts` has `postalCode: ""`). An incomplete address is a real weakness for location matching — Google wants the whole thing. That's a one-line fix the moment he tells you the code, and it's a good thing to mention because it shows you're reading the details.
2. **His service menu isn't in the structured data at all.** The prices render as normal text on the services page, but there's no `hasOfferCatalog` telling Google "these are the services this business offers, at these prices." That's the biggest available upgrade and it's Phase 2 work.
3. **The reviews must never go into structured data while they're fake.** Putting invented ratings into JSON-LD is a direct violation of Google's structured-data policy and can earn a manual penalty against his domain. Right now they're only on-page, which is bad but recoverable. Do not make it worse.

**How to say it out loud** — don't say "JSON-LD":

> "Your regulars know where you are. This is for the guy who just moved to the neighbourhood and typed 'barber near me' at nine at night. The site tells Google exactly what you are, where you are, what you charge and when you're open — in the format Google actually reads, instead of making it guess. That plus your Google listing is the whole game for local search."

Then, if the listing is unclaimed: *"Actually — is your Google listing claimed? Let me check."* Fixing that in front of him is the single highest-trust thing you can do in the meeting.

### C. The classes page — **do not quote prices**

The classes page is real and it's built. What is *not* real is the $150 / $200 in `data/classes.ts` — those are placeholders and they must not appear in your pitch.

So sell the page, not the numbers:

> "The classes are on there as a real page anyone can find, instead of living in DMs. How do they fill up right now?"

That question does three jobs: it makes the argument, it gets you the real prices, and it doesn't sound like an interrogation. Once he tells you the number, *then* you can do the arithmetic out loud — with his figure, not yours.

### C2. The services nobody can find — your strongest concrete argument

This one came out of the real Squire data and it's better than anything I wrote before it. Details in `docs/recon-findings.md`.

**Six of thirteen barbers do perms, $110 to $240.** Carlo's Perm + Haircut (Whole Head) at **$240** is the most expensive service in the shop — three hours of chair time. Karl does loose-curl and tight-curl perms to $180. **Victor's website does not contain the word "perm."**

**Henderson is the only braider.** 2/4/6 braid, $40–$80. Nothing anywhere says VZN does braids.

> "Your most expensive service is a $240 perm, and there's no way to find out you do perms. Same with Henderson's braids — he's the only guy in the shop who does them and nobody outside the shop knows."

**And the deposit problem.** Squire displays the *deposit* in the price slot, so its page advertises **"Perm $70"** for a service that costs $140+. Victor's own perm & haircut shows $110; it's $220. That undersells the work and sets clients up for a surprise at the chair. Your site shows the real price with the deposit as a note — and that's a fix he can see, not a feature you're describing.

> "Squire's showing your perm at seventy bucks because that's the deposit. Your site will show what it actually costs, with the deposit underneath."

### D. Two revenue lines that don't need a chair

**The shop page.** Pomade, powder, tees, hoodies, caps — today those only sell to whoever notices the shelf while paying. On the site, every client who visits can buy them. No chair time cost.

**The classes.** See above — sell the mechanism, get the numbers in the room.

### E. The site answers the questions so his staff doesn't

How much for a fade with a beard. Open Sunday. Where do I park. Do you do perms. Do you take kids. Every one of those is currently a DM, a call, or an IG reply from someone who should be cutting hair.

> "How many DMs a day are just 'how much for a fade'?"

Let him give you the number. Whatever he says, that's your outcome metric — and it came from him.

### F. Trust, for the client who hasn't walked in yet

A guy choosing between three barbershops opens all three. Two are Instagram grids. One has real prices, real bios, real photos and a booking button. He books the third — even if the cuts are identical.

---

## 4. The ROI — make *him* do the arithmetic

This replaces the v1 version, which quietly ran on invented prices. The new one is better anyway: a number the client says out loud is a number he can't argue with.

**Do it as three questions, in this order:**

> **"What's your average ticket — what does a guy spend walking out?"**
> *He gives you a number. Say it back to him.*
>
> **"And a regular's in what, every three weeks? Four?"**
> *He answers. Multiply out loud — weeks-between into 52.*
>
> **"So one regular is worth about $___ a year to you."**
> *Let that sit.*
>
> **"The site's $2,400. So it needs to bring you [X] new regulars. In a year. Across thirteen chairs."**

**Why this is bulletproof:** run the plausible range yourself. Average ticket anywhere from $35 to $60, visits anywhere from 12 to 17 a year, and the answer lands between **three and six new regulars** every single time. There is no number Victor can give you that makes this a bad deal. You are not guessing at his prices — you're letting him prove your point with his own.

**And now you know exactly where it lands before you walk in.** Weighting each barber's base haircut by their review count (a decent proxy for volume) gives a **$56.48 average base cut**. At 15 visits a year that's **$847 per regular**, and the answer is **three**. At 12 visits it's four. With a beard add-on the average ticket is nearer $66 and it still lands at three to four. **The number doesn't move.**

Still ask him for the number in the room. The point isn't that you don't know; it's that a figure he says out loud is one he can't argue with.

**Ceiling discipline.** No promises about rankings, traffic, or doubled bookings. "Three to six new regulars in a year" is a claim you can defend in any conversation you will ever have with him. Anything bigger is a claim you'll have to answer for in six months.

---

## 5. The monthly — and how to find the right tier without insulting him

| | **Lite** | **Growth** ← push this | **Reach** |
|---|---|---|---|
| | **$49/mo** | **$99/mo** | **$249/mo** |
| Domain, hosting, SSL, uptime | ✓ | ✓ | ✓ |
| Backups & security updates | ✓ | ✓ | ✓ |
| Content edits | 2 small/month | Unlimited roster, prices, hours | Unlimited |
| Barber added/removed within 48h | — | ✓ | ✓ |
| Gallery refreshed from Instagram | — | Monthly | Bi-weekly |
| Google Business Profile upkeep | — | ✓ | ✓ |
| Monthly report: visits + booking clicks | — | ✓ | ✓ |
| AI-assisted social content | — | — | 12 posts/mo drafted |
| Review responses drafted | — | — | ✓ |
| Seasonal promo sections | — | — | ✓ |

Your cost to deliver Growth: ~$5/mo hosting, ~$20/yr domain, a couple of hours. Honest margin, not a rent-seek.

### The discovery script

You flagged the real risk here: you don't know if he's struggling, and by the look of it he isn't. So **never ask a question that implies doubt about his business.** Ask about *operations, time and who does what*. Shop owners will talk about annoying admin all day and it costs them nothing to admit.

Every question below has a legitimate build reason, so none of them land as sales qualifying.

| # | Ask | Why it's not weird | What the answer tells you |
|---|---|---|---|
| 1 | "Is the roster still right? Anyone new, anyone leave?" | You have 14 pages to keep accurate | 2+ changes a year → **Growth**. Static → Lite might do |
| 2 | "When a price changes, who updates Squire — you?" | You need to know the source of truth | If it's him and he sighs → **Growth** |
| 3 | "Who runs the Instagram?" | You're pulling gallery photos from it | Him + tired → **Reach**. A barber who's good at it → Growth |
| 4 | "How many DMs a day are just 'how much for a fade'?" | You're writing the FAQ | Quantifies the deflection win, in his words |
| 5 | "Is the Google listing claimed — the Maps one with the reviews?" | You're connecting the site to it | Unclaimed → free win to hand him, and a **Growth** argument |
| 6 | "How do the classes fill up right now?" | You're building the classes page | Demand signal + the natural bridge to real class prices |
| 7 | "When someone new walks in, do you ask how they found you?" | You want to know what's working | Almost always "Instagram" or "walked past" — which *is* the search argument |
| 8 | "If you could stop doing one admin thing tomorrow, what'd it be?" | You're scoping the plan | **The closer.** Whatever he says goes on the care plan |

**Question 8 is the one that sells the monthly.** You're not proposing a plan — you're repeating his own complaint back to him with a price on it.

### Never ask

- "How's business?" · "Are you busy enough?" · "Do you need more clients?"
- Anything about revenue, rent or margins

Every one of those implies you think he's in trouble. He isn't, and he'll remember that you thought so.

### Framing the monthly — this got much easier

**He is already paying Wix.** Business plans run roughly $27–$49/mo CAD, and he's been paying it for a site he hasn't opened since October. You are not adding a bill — **you're replacing one.**

> "You're already paying Wix every month for two pages. This isn't a new bill, it's a better one — thirty pages instead of two, and someone actually keeping it current. Price changes, someone quits, someone starts, new photos — you text me, it's done."

The true delta on Growth is about **$60/month**, and that's the number to say out loud if he hesitates. Not $99 — $60 more than what he's already spending on something that hasn't changed in ten months.

**Why Growth is the honest recommendation:** a thirteen-chair shop moves constantly. On Lite he burns both edits in week one and starts texting you for favours — which is how free work begins.

### The escape hatch — use it, it closes deals

> "And you're not locked in. The code is yours. Cancel any month and I'll hand you the whole thing — host it somewhere else for five bucks a month. I'd rather you stay because it's easy than because you're stuck."

Costs you nothing, removes the biggest objection a small-business owner has to any recurring bill, and he almost certainly won't leave — moving it is a hassle he doesn't want.

---

## 6. "Why not just use Squarespace / Shopify / AI?"

He'll ask, or someone in his life will ask it for him. The honest answer is the strong one.

**Wix / Squarespace / GoDaddy — $17–$42/mo.** The subscription isn't the cost. *He* is. Someone has to build it, wire up 13 barber profiles, write every bio, lay out the menu, and maintain it forever. What comes out is a barbershop template — the same one the shop on Kennedy is using.

> "It's forty bucks a month and forty hours of your time. What's forty hours in your chair worth?"

He'll do that math himself and it won't be close.

**Shopify — $39–$105/mo.** Built for stores, not barbershops. Store-grade pricing forever to sell pomade and tees, and the booking flow — the thing that matters — isn't what it's for. Squire already runs his bookings. The site's job is to feed Squire, not replace it.

**Lovable / AI builders — $20–$50/mo sticker, but:** credit burn on real projects runs **2–3× that**; hosted on their platform and **not self-hostable**; and someone still has to know what to ask it and fix what it broke.

Say this one with a completely straight face, because it's true:

> "I used AI to build this. That's why you're getting a seven-thousand-dollar site for $2,400 instead of me charging agency rates for six weeks of typing. The AI didn't know you have thirteen barbers, that Squire runs your booking, or that the classes are where the margin is. That part was me."

**Close on ownership.** Every builder is rent — stop paying Wix, the site's gone; stop paying Lovable, the site's gone. This is his code on his domain. Worst case he stops paying you and moves it to five-dollar hosting.

> **"You own an asset instead of renting a page."**

---

## 7. Protect yourself

**1. Price in writing before more work.** Send the proposal, get a yes in text, then touch the repo.

**2. 30-day content deadline.**

> *"Final content — prices, bios, photos, postal code, domain — is due within 30 days of the deposit. After 30 days the balance is invoiced and the site launches with whatever we have."*

Without it, a client who goes quiet holds your final payment indefinitely while you do free revisions to stay in his good books.

**3. Write down exclusions.** Photography. Copywriting. Logo. Paid ads. His Squire account. Anything post-launch — that's the care plan. Scope creep with a friend is worse than with a stranger, because saying no is harder.

**4. The fake reviews are the real liability — deal with them in Phase 1.**

Seven invented reviews currently render on his homepage through `ReviewsCarousel`. Three separate reasons this can't ride along quietly:

- **Him:** in Canada, publishing fabricated testimonials is a deceptive marketing practice under the Competition Act. It's his business name on them, so it's his exposure, not yours.
- **You:** if he ever finds fake reviews on his own site without hearing it from you first, that is a trust problem you cannot buy back — and it's exactly the category of surprise that killed the Grodzyinsky job.
- **The site:** if they ever migrate into structured data, that's a Google policy violation against his domain.

**Delete them in Phase 1** and say it plainly and early, before he can discover it. Recon made this conversation easy — you're not removing something and leaving a hole, you're swapping seven fakes for **166 real five-star ones**:

> "Heads up — the reviews and prices on there right now are placeholders. I made them up so you could see the shape of it, and I'm pulling them out. You've got 166 five-star reviews sitting on Squire that nobody can see — those are what go on there instead."

Said first, it reads as professionalism. Discovered later, it reads as something else entirely.

**Bonus:** with real ratings, `aggregateRating` becomes available in structured data — that's what puts gold stars beside a Google result. It was blocked while the reviews were fake. It isn't any more, and it's now one of the highest-value items in `docs/local-seo-spec.md`.

---

## 8. Your floor

Decide it now so you don't negotiate against yourself in the room.

- **Ask:** $2,400 + $99/mo
- **Accept without hesitation:** $2,000 + $99/mo
- **Floor:** $1,800, or $1,200 with a mandatory 12-month plan
- **Below that:** "I can build you a smaller site for that" — not the same site for less

**Why hold:** this is your first real quoted number. Whatever you charge Victor becomes the number in your head for the next client, and the number Victor quotes when he refers you. Underpricing a friend doesn't cost you $1,200 once — it costs you $1,200 on every job after it.

And the relationship cuts the opposite way from how it feels: you've been paying him for two and a half years. **You are not asking a favour. You are quoting him.**

---

## 9. Checklist

**Phase 0 — recon (no contact)** · *see `docs/recon-findings.md`*
- [x] Existing site found: Wix, 2 pages, stale since Oct 2025
- [x] Real prices pulled off the public Squire profile (8 of ~72)
- [x] 166 real 5.0★ reviews confirmed
- [x] Postal code confirmed: **M1B 5R5**
- [x] Domain confirmed owned and live
- [x] **Full Squire menu captured** — 84 service entries across all 13 barbers, now in `data/services.ts`
- [x] Roster reconciled: **13 barbers, matches Squire exactly** (my earlier "14" was a bad grep)
- [ ] Google Business Profile: claimed? reviews mirrored? hours right?
- [ ] Sunday — open or closed? Sources disagree
- [ ] Roster: 13 on Squire vs 14 on the site
- [ ] Screenshot his Wix homepage for the before/after

**Phase 1 — truth pass**
- [x] `Service` type rebuilt for per-barber pricing, ranges and deposits; shop-wide menu now **derived**, not hand-written
- [x] Real prices into `data/services.ts` (old file kept as `data/services.PLACEHOLDER.bak.ts`)
- [ ] Wire the services page and barber pages to the new shape — see `docs/local-seo-spec.md` §4
- [ ] Chase the stragglers: Josh (1 service), Karl (2), 8 truncated labels, "Justine" vs "Justin" Dela Vega
- [ ] Postal code into `data/site.ts`
- [ ] Real roster into `data/barbers.ts`
- [ ] **Delete the 7 fake reviews**; plan how the 166 real ones get surfaced
- [ ] Click-test all 13 Squire links — two URL formats in use, one is probably dead
- [ ] Ask about the **Setmore** page at `victorignacio.setmore.com` — a second live booking system?

**Phase 2 — build**
- [ ] Services page + structured data rework (`docs/local-seo-spec.md`)
- [ ] Remove the page Victor wants gone — and lock scope in writing before the deposit

**Phase 3 — script**
- [ ] Fill the ROI blank on the proposal page
- [ ] Fill in name / phone / email on the proposal page
- [ ] Confirm he owns `vznhairstudio.com` — if not, it's a line item
- [ ] Have `docs/client-content-request.md` ready to send in the same message

**Phase 4 — meeting**
- [ ] Demo → discovery (§5) → value → market → number → split
- [ ] Send the proposal the same day, in writing
