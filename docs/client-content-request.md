# What we need from Vision Hair Studio before launch

The site is built and working. Everything below is currently **invented
placeholder content** — it looks real, but none of it is confirmed. Each item
maps to a `// PLACEHOLDER` comment in the code, so filling these in is
mechanical once the answers land.

Ordered by what it unblocks. Items 1–3 block launch. Items 4–7 don't.

---

## 1. Booking links — verify all 13 (highest priority)

Every "Book" button on the site deep-links to Squire. A link that 404s is a
customer who leaves and doesn't come back, and it's invisible unless someone
clicks it.

**There's a known inconsistency to resolve.** The 13 barber links currently use
two different URL formats:

- `online.getsquire.com/book/...` — 8 barbers
- `getsquire.com/booking/book/...` — 4 barbers (Kyle Vivar, Karl Boco,
  Jun Alexander, Happi Vijayakumar), plus the shop-wide booking link

One of these is probably legacy. **Someone needs to click all 13 plus the
shop-wide link and confirm each lands on the right barber's calendar.**

Fastest way to get authoritative links: log into Squire, go to each barber's
public booking page, and copy the URL from the address bar.

Where these live: `data/barbers.ts` (per barber), `data/site.ts` (shop-wide).

## 2. Pricing

**Every price on the services page is made up.** They're plausible Toronto
barbershop numbers, not VZN's numbers.

Needed: name, price, and duration for every service actually offered — cuts,
beard work, perms, braids, colour, kids, seniors, add-ons. If Squire already
has the real menu configured, a screenshot of it is enough.

Where: `data/services.ts`

## 3. Business details

- **Postal code** — currently blank
- **Exact map pin** — the coordinates are approximated from the street address,
  so the map may be off by a block
- **Confirm the three phone numbers** — (416) 286-7100, (416) 459-2014,
  (647) 534-2985. Which is the main line customers should call?
- **Confirm the email** — currently `vznhairstudio@gmail.com`
- **Opening hours** — confirm the days and times shown are current
- **Domain** — is `vznhairstudio.com` registered, and in whose name?

Where: `data/site.ts`

---

## 4. The 13 barbers

Roster is: Kyle Vivar, Victor Ignacio, Carlo Rivero, Chelsea Pecson,
RJ Trinidad, Henderson Sun, Uriel Fernandez, Justine Dela Vega, Jensen Canedo,
Karl Boco, Jun Alexander, Happi Vijayakumar, Josh Rosales.

For each — **confirm the spelling of the name**, plus:

- A 1–2 sentence bio. The current ones are written from nothing and shouldn't
  ship as if the barber said them.
- What they specialize in (fades, scissor work, braids, colour, beards…)
- Instagram handle — several are already on file, worth confirming they're right
- Anyone who has left, or anyone missing

Where: `data/barbers.ts`

## 5. Photos

- A portrait of each barber
- A few shots of the shop itself
- Work photos for the gallery — cuts, fades, before/afters

**Phone photos are completely fine.** The site converts every image to
black-and-white automatically, which is what makes mixed-quality sources look
deliberate rather than sloppy. Don't edit anything, just send the originals.

## 6. Reviews

The testimonials on the site are written, not real. Replace them with actual
Google reviews — the quote, the first name, and the rating.

Also needed: the shop's real Google review link, so the "leave a review" button
points somewhere. (Google Business Profile → "Ask for reviews" → copy link.)

Where: `data/reviews.ts`, `data/site.ts`

## 7. Shop and classes — do these exist?

The site currently has a merch shop (tees, hoodies, caps) and a barbering
classes page. **Both are entirely invented.**

The question isn't what the prices should be — it's whether VZN actually sells
merch or runs classes at all. If not, these pages should be removed before
launch rather than filled in.

If merch is real: product names, prices, sizes, photos. Note that the checkout
button doesn't process payments yet — that's a separate decision about whether
online selling is wanted at all.

If classes are real: what's taught, dates, price, how many spots.

Where: `data/products.ts`, `data/classes.ts`

---

## Also worth doing (free, not our call)

**Google Business Profile.** For a local barbershop this drives more walk-in
traffic than the website will — it's what shows up in Maps and in "barber near
me" searches. It's free, and it's also where the real reviews come from. If VZN
doesn't have one claimed yet, that's likely the single highest-return hour
anyone can spend.
