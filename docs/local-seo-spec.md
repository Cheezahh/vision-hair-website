# VZN — LocalBusiness structured data: what's there, what's missing, what to build

Technical companion to `docs/pricing-playbook.md` §3B. This is the Phase 2 work list.

---

## 1. What structured data actually is

A hidden `<script type="application/ld+json">` block in the page. It carries the same facts the page already shows a human, but in a schema Google parses without guessing.

Google *can* read "9390 Sheppard Avenue E" out of the page text. What it can't do reliably is know that string is **the business's address** rather than a mention of a street, or that `11:00 AM – 7:00 PM` are **opening hours** rather than a class time. The JSON-LD block removes the guess.

Two things it buys:

- **Eligibility for rich results** — hours, map pin, tap-to-call, and the knowledge panel, instead of a plain blue link.
- **Corroboration** — a second, machine-readable source that agrees with the Google Business Profile. Consistency between site and GBP is one of the signals local ranking actually rewards.

Two things it does **not** buy: rankings, and traffic. It makes the business *legible and eligible*. Proximity, the GBP, and real reviews do the ranking. Never sell it as a ranking button.

---

## 2. What the site emits today

### `app/page.tsx` → `businessJsonLd`

Rendered through `components/JsonLd.tsx`, which escapes `<` so a string value can never break out of the script tag. Keep that.

| Property | Source | Status |
|---|---|---|
| `@type` | `["HairSalon", "LocalBusiness"]` | Correct — `HairSalon` is a real schema.org subtype |
| `name` / `alternateName` / `slogan` | `site.ts` | Good |
| `description`, `url`, `email`, `telephone` | `site.ts` | Good |
| `priceRange` | `"$$"` | Valid but generic |
| `address` → `PostalAddress` | `site.ts` | **`postalCode` is an empty string** |
| `geo` → `GeoCoordinates` | `site.ts` | **Marked PLACEHOLDER — approximate** |
| `openingHoursSpecification` | `site.hoursSpec` | Good, properly structured |
| `sameAs` | Instagram only | Thin |
| `hasMap` | `site.mapLink` | Good |

### `app/barbers/[slug]/page.tsx` → `personJsonLd`

One `Person` block per barber: `name`, `jobTitle`, `description`, `url`, `knowsAbout` (specialties), `sameAs` (IG, when present), and `worksFor` → `HairSalon`.

**This is the best thing in the current setup.** It tells Google that fourteen named people work at this business, which is how a search for a barber by name can surface the shop. Most competitor sites don't do this.

---

## 3. Gaps, ranked by impact

### P0 — actively costing him

**1. Empty postal code.** `data/site.ts` has `postalCode: ""`. An incomplete `PostalAddress` weakens location matching and can't be reconciled cleanly against the GBP. One-line fix once Victor supplies it. *Blocked on client.*

**2. No service catalog.** The whole menu — 17 services across 6 categories, with prices and durations — renders as ordinary text on `/services` and appears in the structured data **not at all**. This is the single biggest available upgrade: `hasOfferCatalog` is how a salon tells Google what it sells and for how much.

```ts
hasOfferCatalog: {
  "@type": "OfferCatalog",
  name: "Services",
  itemListElement: serviceCategories.map((cat) => ({
    "@type": "OfferCatalog",
    name: cat.category,
    itemListElement: cat.services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.name,
        description: s.description,
      },
      price: s.priceCAD,          // number — see §4
      priceCurrency: "CAD",
    })),
  })),
}
```

*Blocked on real prices from Squire (Phase 0).*

**3. Fake reviews must never enter structured data.** Seven invented reviews render on the homepage via `ReviewsCarousel`. There is currently no `aggregateRating` or `review` property in the JSON-LD, which is the only thing keeping this from being a Google structured-data policy violation with a manual action attached. **Do not add rating markup until the reviews are real.** Delete the fake ones in Phase 1 (playbook §7).

### P1 — real wins, cheap

**4. No `image`.** Google wants at least one image for rich results and the knowledge panel. Add the storefront photo and a couple of gallery shots as absolute URLs. *Blocked on real photography.*

**5. `sameAs` is Instagram-only.** Add the Google Business Profile URL, plus Facebook/TikTok if they exist. `sameAs` is how Google links the site to the profiles it already trusts — this is the cheapest corroboration available.

**6. No `employee` link from the business to the barbers.** The `Person` blocks point *up* via `worksFor`, but the business block doesn't point *down*. Adding the reciprocal edge makes the relationship unambiguous:

```ts
employee: barbers.map((b) => ({
  "@type": "Person",
  name: b.name,
  url: `${site.url}/barbers/${b.slug}`,
})),
```

**7. No `areaServed`.** Scarborough, Markham, Agincourt, North York. Cheap, and it matches how people actually search.

**8. Approximate `geo`.** Currently a PLACEHOLDER guess at Sheppard Ave E. Pull the exact pin off the GBP.

### P2 — polish

**9.** `paymentAccepted`, `currenciesAccepted: "CAD"`
**10.** `BreadcrumbList` on `/barbers/[slug]` and `/shop/[slug]`
**11.** `Product` + `Offer` markup on shop product pages — same pattern as the service catalog
**12.** `Course` markup on the classes page *(blocked on real class prices)*
**13.** Tighten `priceRange` from `"$$"` to an actual band like `"$20–$150"` once prices are confirmed

---

## 4. The services-page refactor

The structured-data work forces a data-shape change that's overdue anyway.

### Problem: `price` is a string

```ts
price: string;   // "$40"
```

`app/page.tsx` already has to do this to get a "from" price:

```ts
const fromPrice = (category) =>
  Math.min(...category.services.map((s) => Number(s.price.replace(/\D/g, ""))));
```

That strips every non-digit and hopes. It survives `"$40"`. It silently produces garbage on `"$40+"` → `40`, `"From $40"` → `40`, `"$40–$55"` → `4055`, and `NaN` on anything like `"Market price"` — and `Math.min` with one `NaN` poisons the whole category. Victor's real menu will almost certainly contain at least one of those forms.

### Fix

```ts
export type Service = {
  name: string;
  description: string;
  priceCAD: number;        // 40 — the machine-readable truth
  priceNote?: string;      // "+", "from", "varies" — display only
  durationMin: number;     // 45
};
```

Then:

- **Display** — one `formatPrice(s)` helper, one place to change how money renders
- **Structured data** — `priceCAD` drops straight into `Offer.price`, no parsing
- **`fromPrice`** — becomes `Math.min(...cat.services.map(s => s.priceCAD))`, and can't produce `NaN`
- **Duration** — `durationMin: 45` instead of `"45 min"`, so it can also emit ISO-8601 `PT45M` for schema

### Do this at the same time

- Remove the page Victor asked to drop, and its nav entry
- Strip `// PLACEHOLDER` comments only from values genuinely confirmed off Squire — leave the rest marked, per CLAUDE.md
- Keep the honest line already on the page: *"Prices shown are a guide — live pricing and availability are always in Squire when you book."* That sentence is doing real work; don't lose it in the rewrite
- Add per-service `Service` schema, or reference the catalog from the services page

### Order of operations

`hasOfferCatalog` **cannot ship before the prices are real.** Publishing invented prices as machine-readable `Offer` markup is worse than publishing them as page text — it's an explicit claim to Google about what the business charges. Phase 0 recon first, then the refactor, then the catalog.

---

## 5. Verification

- **Google Rich Results Test** — paste the URL, confirm HairSalon and Person blocks parse without errors
- **Schema.org validator** — catches type errors the Google tool tolerates
- **`view-source:` + Ctrl-F `application/ld+json`** — confirms it actually shipped. Per `docs/project_visionhair_deploy.md`, WebFetch has returned stale content for the Railway domain repeatedly; trust the browser
- After launch, **Google Search Console** → Enhancements reports what Google actually accepted, which is the only opinion that counts

**Note:** the preview deploy is `noindex` and `robots.txt: Disallow: /` by design (`lib/deploy.ts`). None of this does anything until launch on the real domain — that's correct and intentional, since every price on the preview is currently invented.

---

## 6. Summary for the client conversation

Don't say "JSON-LD." Say:

> "The site tells Google exactly what you are, where you are, what you charge and when you're open — in the format Google actually reads, instead of making it guess. Every barber's page also tells Google that he works here, so someone searching his name finds the shop. That plus your Google listing is the whole game for local search."

Two concrete things worth raising, because they prove you read the details:

1. **The postal code is blank** — one line, fixed the moment he gives it to you
2. **Is the Google listing claimed?** — check it in front of him. If it isn't, that's a free win you hand over on the spot, and the highest-trust move available in that meeting.
