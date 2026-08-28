/**
 * Structured data builders.
 *
 * Centralised here so the LocalBusiness block and the per-barber Person blocks
 * can't drift apart, and so the service catalog is generated from the same
 * `data/services.ts` the pages render — a price can never be right on the page
 * and wrong in the markup.
 *
 * See docs/local-seo-spec.md for what each property buys and why.
 */

import { barbers } from "@/data/barbers";
import { site } from "@/data/site";
import {
  CANONICAL_LABELS,
  barberServices,
  effectivePrice,
  isoDuration,
  shopMenu,
} from "@/data/services";

/* ── Service catalog ────────────────────────────────────────────────────
   The biggest available SEO win: tells Google what the shop sells and for
   how much, in a form it doesn't have to parse out of page text.

   Prices are ranges because VZN prices per barber — the same cut is $40 with
   Jun and $80 with Victor. schema.org models that with PriceSpecification's
   minPrice/maxPrice, NOT a flat `price`.

   NOTE: uses effectivePrice(), so a perm is advertised at its real total and
   never at the 50% deposit SQUIRE displays. */
function buildOfferCatalog() {
  return {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: shopMenu.map((row) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: row.label,
        serviceType: CANONICAL_LABELS[row.canonical],
        provider: { "@type": "HairSalon", name: site.name, url: site.url },
      },
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "CAD",
        ...(row.minPriceCAD === row.maxPriceCAD
          ? { price: row.minPriceCAD }
          : { minPrice: row.minPriceCAD, maxPrice: row.maxPriceCAD }),
      },
      availableAtOrFrom: { "@id": `${site.url}#business` },
    })),
  };
}

/** Derived from the real menu rather than hard-coded "$$". */
function derivedPriceRange(): string {
  const all = Object.values(barberServices)
    .flat()
    .map(effectivePrice);
  return `$${Math.min(...all)}–$${Math.max(...all)}`;
}

/* ── LocalBusiness ─────────────────────────────────────────────────────── */

export function buildBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@id": `${site.url}#business`,
    "@type": ["HairSalon", "LocalBusiness"],
    name: site.name,
    alternateName: site.shortName,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    email: site.email,
    telephone: site.phones.work.tel,

    // Was a generic "$$". Now the real band, straight from the menu.
    priceRange: derivedPriceRange(),
    currenciesAccepted: "CAD",

    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      // Was empty — an incomplete address weakens location matching and can't
      // be reconciled against the Google Business Profile.
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },

    openingHoursSpecification: site.hoursSpec.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dayOfWeek,
      opens: h.opens,
      closes: h.closes,
    })),

    // How people actually search. Cheap, and it matches intent.
    areaServed: [
      "Scarborough",
      "Agincourt",
      "Markham",
      "North York",
      "Toronto",
    ].map((name) => ({ "@type": "City", name })),

    // The reciprocal of each barber page's `worksFor`. Without it the
    // relationship is only asserted in one direction.
    employee: barbers.map((b) => ({
      "@type": "Person",
      name: b.name,
      jobTitle: b.role,
      url: `${site.url}/barbers/${b.slug}`,
    })),

    hasOfferCatalog: buildOfferCatalog(),

    // sameAs is how Google ties this site to profiles it already trusts.
    // TODO: add the Google Business Profile URL once confirmed — that is the
    // single most valuable entry in this array and it is currently missing.
    sameAs: [site.instagram.url].filter(Boolean),

    hasMap: site.mapLink,

    // DELIBERATELY ABSENT: aggregateRating / review.
    // As of 2026-08-28 data/reviews.ts holds REAL reviews — but they were
    // collected and are published by SQUIRE, not by this site. Google expects
    // rating markup to reflect reviews the site itself gathers and displays;
    // asserting a third party's aggregate here risks a manual action against
    // the domain. The 5.0 / 166 figure is shown on-page, attributed and linked,
    // which is the honest way to use it.
    //
    // This unblocks only when the shop collects reviews under its own name —
    // most likely its Google Business Profile. See docs/local-seo-spec.md.
  };
}

/* ── Person, per barber ────────────────────────────────────────────────── */

type BarberLike = (typeof barbers)[number];

export function buildBarberJsonLd(barber: BarberLike) {
  const services = barberServices[barber.slug] ?? [];

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: barber.name,
    jobTitle: barber.role,
    description: barber.bio,
    url: `${site.url}/barbers/${barber.slug}`,
    worksFor: {
      "@id": `${site.url}#business`,
      "@type": "HairSalon",
      name: site.name,
      url: site.url,
    },
    knowsAbout: barber.specialties,
    ...(barber.instagramUrl ? { sameAs: [barber.instagramUrl] } : {}),

    // This barber's own prices — the thing SQUIRE makes you click through
    // thirteen profiles to discover.
    ...(services.length
      ? {
          makesOffer: services
            // An after-hours service whose SQUIRE label carried a personal
            // mobile number stays out of public markup entirely.
            .filter((s) => !s.privateContact)
            .map((s) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: s.label,
                ...(s.description ? { description: s.description } : {}),
                estimatedDuration: isoDuration(s.minutes),
              },
              price: effectivePrice(s),
              priceCurrency: "CAD",
            })),
        }
      : {}),
  };
}
