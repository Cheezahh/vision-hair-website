/**
 * Service menu — REAL DATA, transcribed from SQUIRE 2026-08-25.
 *
 * Source: each barber's public SQUIRE profile. Prices and durations are set
 * PER BARBER, not shop-wide — the same cut is $40 with Jun and $80 with
 * Victor. That is why this file is keyed by barber slug and the shop-wide
 * menu is DERIVED, never hand-written.
 *
 * COMPLETE. Every service for every barber is captured, and every label is
 * verified in full — nothing here is truncated, inferred or guessed. Counts
 * reconcile against SQUIRE's own "show all N services" totals per barber.
 *
 * If this is ever refreshed: do not invent entries. An unconfirmed service is
 * left out, not guessed.
 */

import { barbers } from "./barbers";

/**
 * Canonical service types, used to group wildly different per-barber labels
 * ("Haircut", "HAIRCUT + STYLE", "Clipper Cut/Taper/Side...") into one row on
 * the shop-wide menu. `null` means the service is specific enough to that
 * barber that it only appears on his own page.
 */
export type Canonical =
  | "haircut"
  | "haircut-beard"
  | "lineup"
  | "lineup-beard"
  | "taper-lineup"
  | "taper-beard"
  | "beard"
  | "perm"
  | "perm-haircut"
  | "braids"
  | "addon";

export type BarberService = {
  /** Groups this into the shop-wide menu. null = barber-page only. */
  canonical: Canonical | null;
  /** Exactly as SQUIRE displays it. */
  label: string;
  minutes: number;
  priceCAD: number;
  /** Display-only qualifier: deposit rules, after-hours, etc. */
  note?: string;
  /**
   * SQUIRE shows the DEPOSIT in the price slot for services that take one, so
   * its shop page advertises "Perm $70" for a service that actually costs
   * $140+. When priceCAD is a deposit, the real total goes here and the site
   * shows THIS. Fixing that misrepresentation is one of the concrete wins of
   * having our own menu.
   */
  fullPriceCAD?: number;
  /** SQUIRE's own service description, where it has one. */
  description?: string;
  /**
   * SQUIRE puts a barber's PERSONAL mobile number in some after-hours service
   * names ("EMERGENCY CUT/AFTER HOURS (text 647…)"). Those numbers are stripped
   * here and must never be republished on the marketing site — that is a
   * privacy decision for each barber to make, not ours. Flagged so the UI can
   * route these to the shop's contact form instead.
   */
  privateContact?: boolean;
  /** True when SQUIRE clipped the label and it needs confirming. */
  truncated?: boolean;
};

export const CANONICAL_LABELS: Record<Canonical, string> = {
  haircut: "Haircut & Style",
  "haircut-beard": "Haircut & Beard Trim",
  lineup: "Lineup",
  "lineup-beard": "Lineup & Beard Trim",
  "taper-lineup": "Taper & Lineup",
  "taper-beard": "Taper & Beard Trim",
  beard: "Beard Trim",
  perm: "Perm",
  "perm-haircut": "Perm + Haircut",
  braids: "Braids",
  addon: "Add-ons",
};

/**
 * Per-barber menus. Review counts in the comments are SQUIRE's own and sum to
 * exactly 166, which is the shop's published total — a good integrity check
 * if this is ever re-scraped.
 */
export const barberServices: Record<string, BarberService[]> = {
  // 32 reviews — most-reviewed barber in the shop, and only 3 services listed.
  "uriel-fernandez": [
    { canonical: "haircut", label: "Haircut & Style", minutes: 60, priceCAD: 50 },
    { canonical: "haircut-beard", label: "Haircut & Beard Trim", minutes: 75, priceCAD: 60 },
    { canonical: "taper-lineup", label: "Taper & Lineup", minutes: 45, priceCAD: 40 },
  ],

  // 27 reviews — owner. Only barber whose menu is framed as clipper vs scissor.
  "kyle-vivar": [
    { canonical: "haircut", label: "Clipper Cut/Taper/Sides only", minutes: 45, priceCAD: 45, description: "Classic clipper or buzz cut using your preferred guard length." },
    { canonical: "haircut", label: "Scissor Cut & Style", minutes: 60, priceCAD: 50, description: "Full haircut using scissors for shape and texture, finished with a styled look." },
    { canonical: "haircut-beard", label: "Clipper Cut/Taper & Beard", minutes: 60, priceCAD: 55, description: "Clipper haircut, sides only/taper paired with a neat beard trim and clean edges." },
    { canonical: "haircut-beard", label: "Scissor Cut & Beard", minutes: 75, priceCAD: 60, description: "Full scissor haircut with styling, finished with a well-groomed beard trim." },
    { canonical: "lineup", label: "Line-Up/Shape-Up Only", minutes: 30, priceCAD: 25, description: "Quick, detailed line-up, razor finish, light blending." },
    { canonical: "beard", label: "Beard Trim & Shape", minutes: 30, priceCAD: 35, description: "Includes trimming beard to desired length, line-up & neck clean-up." },
  ],

  // 26 reviews — the shop's perm specialist. Highest single price on the menu.
  "carlo-rivero": [
    { canonical: "haircut", label: "Haircut & Style", minutes: 45, priceCAD: 60 },
    { canonical: "haircut-beard", label: "Haircut & Beard Trim", minutes: 60, priceCAD: 70 },
    { canonical: "lineup", label: "Lineup", minutes: 30, priceCAD: 30 },
    { canonical: "perm", label: "Perm (Top Only)", minutes: 90, priceCAD: 150 },
    { canonical: "perm", label: "Perm (Whole Head)", minutes: 120, priceCAD: 180 },
    { canonical: "perm-haircut", label: "Perm + Haircut (Whole Head)", minutes: 180, priceCAD: 240 },
    { canonical: "perm-haircut", label: "Perm (Top Only) + Haircut", minutes: 150, priceCAD: 200 },
    { canonical: "taper-lineup", label: "Taper + Lineup (Long Hair)", minutes: 30, priceCAD: 45 },
  ],

  // 24 reviews — owner, and the shop's top-of-band pricing.
  "victor-ignacio": [
    { canonical: "haircut", label: "Haircut & Style", minutes: 45, priceCAD: 80 },
    { canonical: "haircut-beard", label: "Haircut & Beard Trim", minutes: 60, priceCAD: 90 },
    { canonical: "lineup", label: "Lineup", minutes: 30, priceCAD: 50 },
    { canonical: "lineup-beard", label: "Lineup & Beard Trim", minutes: 30, priceCAD: 60 },
    { canonical: "perm-haircut", label: "Perm & Haircut", minutes: 135, priceCAD: 110, fullPriceCAD: 220, note: "50% deposit at booking · whole head / mullet +$20", description: "Price varies with service duration, hair length and perm style." },
    { canonical: "perm", label: "Perm", minutes: 90, priceCAD: 70, fullPriceCAD: 140, note: "50% deposit at booking · whole head / mullet +$20", description: "Price varies with service duration, hair length and perm style." },
    { canonical: null, label: "Haircut & Style (After Hours / Emergency)", minutes: 45, priceCAD: 120, note: "by arrangement" },
  ],

  // 19 reviews — widest everyday menu; only barber offering wash/style combos.
  "rj-trinidad": [
    { canonical: "haircut", label: "Haircut & Style", minutes: 45, priceCAD: 50 },
    { canonical: "haircut-beard", label: "Haircut & Beard Trim", minutes: 60, priceCAD: 60 },
    { canonical: "lineup-beard", label: "Lineup & Beard Trim", minutes: 30, priceCAD: 35 },
    { canonical: "taper-lineup", label: "Taper & Lineup", minutes: 30, priceCAD: 35 },
    { canonical: "taper-beard", label: "Taper & beard", minutes: 40, priceCAD: 40 },
    { canonical: null, label: "Haircut + Wash/Style", minutes: 60, priceCAD: 55 },
    { canonical: null, label: "Haircut + Beard + Wash/Style", minutes: 60, priceCAD: 65 },
    { canonical: "addon", label: "Eye brows", minutes: 5, priceCAD: 5 },
  ],

  // 9 reviews
  "chelsea-pecson": [
    { canonical: "haircut", label: "Haircut & Style", minutes: 45, priceCAD: 60 },
    { canonical: "haircut-beard", label: "Haircut & Beard Trim", minutes: 60, priceCAD: 70 },
    { canonical: "lineup-beard", label: "Lineup & Beard Trim", minutes: 15, priceCAD: 30 },
    { canonical: "perm", label: "Perm (only)", minutes: 90, priceCAD: 135 },
    { canonical: "addon", label: "Hair Wash", minutes: 5, priceCAD: 5 },
    { canonical: "addon", label: "Eyebrows", minutes: 5, priceCAD: 5 },
  ],

  // 7 reviews — the shop's deepest perm menu: four curl types, $140–$200.
  // Complete: all 10 services captured.
  "karl-boco": [
    { canonical: "haircut", label: "Haircut & Style", minutes: 45, priceCAD: 50 },
    { canonical: "haircut-beard", label: "Haircut & Beard Trim", minutes: 60, priceCAD: 60 },
    { canonical: "perm", label: "PERM (TOP ONLY)", minutes: 90, priceCAD: 140 },
    { canonical: "perm", label: "LOOSE CURLS PERM (FULL HEAD)", minutes: 120, priceCAD: 160 },
    { canonical: "perm", label: "TIGHT CURLS PERM (FULL HEAD)", minutes: 120, priceCAD: 180 },
    { canonical: "lineup", label: "LINE UP ONLY", minutes: 30, priceCAD: 30 },
    { canonical: "taper-lineup", label: "Taper & Line Up", minutes: 30, priceCAD: 40 },
    { canonical: "taper-beard", label: "Taper & Beard Trim", minutes: 45, priceCAD: 50 },
    { canonical: "perm", label: "AFRO CURLS PERM (FULL HEAD)", minutes: 120, priceCAD: 200 },
    { canonical: "addon", label: "Hot Towel", minutes: 5, priceCAD: 5 },
  ],

  // 7 reviews — top-of-band pricing alongside Victor. Only barber with an
  // explicit emergency/after-hours rate.
  "happi-vijayakumar": [
    { canonical: "haircut", label: "HAIRCUT + STYLE", minutes: 60, priceCAD: 80 },
    { canonical: "haircut-beard", label: "HAIRCUT + BEARD + STYLE", minutes: 60, priceCAD: 90 },
    { canonical: "taper-lineup", label: "TAPER ONLY + W/WO BEARDWORK (DOESNT INCLUDE THE TOP)", minutes: 30, priceCAD: 50 },
    { canonical: "perm-haircut", label: "PERM + HAIRCUT + STYLE", minutes: 150, priceCAD: 200 },
    { canonical: null, label: "Emergency Cut / After Hours", minutes: 60, priceCAD: 150, note: "by arrangement", privateContact: true },
  ],

  // 4 reviews
  "jensen-canedo": [
    { canonical: "haircut", label: "Haircut & Style", minutes: 50, priceCAD: 50 },
    { canonical: "haircut-beard", label: "Haircut & Beard Trim", minutes: 60, priceCAD: 60 },
    { canonical: "taper-lineup", label: "Taper & Lineup", minutes: 30, priceCAD: 40 },
    { canonical: "taper-beard", label: "Taper & Beard", minutes: 45, priceCAD: 50 },
    { canonical: "addon", label: "Hot Towel", minutes: 5, priceCAD: 5 },
  ],

  // 3 reviews — NOTE: SQUIRE shows "Justin Dela vega"; repo has "Justine".
  "justine-dela-vega": [
    { canonical: "haircut", label: "Haircut & Style", minutes: 45, priceCAD: 45 },
    { canonical: "haircut-beard", label: "Haircut & Beard Trim", minutes: 60, priceCAD: 55 },
    { canonical: "taper-lineup", label: "Taper & Lineup", minutes: 35, priceCAD: 35 },
    { canonical: "taper-beard", label: "Taper and Beard Trim", minutes: 60, priceCAD: 40 },
    { canonical: "perm", label: "Perm ( Only )", minutes: 120, priceCAD: 110 },
    { canonical: "perm-haircut", label: "Perm + Haircut", minutes: 180, priceCAD: 140 },
  ],

  // 3 reviews — only barber offering cuts with a custom design.
  // Complete: all 9 services captured.
  "josh-rosales": [
    { canonical: "haircut", label: "Haircut", minutes: 45, priceCAD: 45 },
    { canonical: "haircut-beard", label: "Haircut and Beard", minutes: 60, priceCAD: 55 },
    { canonical: "lineup", label: "Lineup ONLY", minutes: 20, priceCAD: 30 },
    { canonical: null, label: "Haircut with design", minutes: 45, priceCAD: 50 },
    { canonical: "beard", label: "Beard lineup", minutes: 30, priceCAD: 30 },
    { canonical: "taper-lineup", label: "ONLY TAPER AND LINEUP", minutes: 30, priceCAD: 35 },
    { canonical: null, label: "Taper and Lineup only with design", minutes: 30, priceCAD: 40 },
    { canonical: "taper-beard", label: "Taper lineup with beard lineup ONLY", minutes: 30, priceCAD: 45 },
    { canonical: null, label: "Emergency Cut / After Hours", minutes: 60, priceCAD: 100, note: "by arrangement", privateContact: true },
  ],

  // 3 reviews — apprentice, and the shop's entry price point.
  "jun-alexander": [
    { canonical: "haircut", label: "Haircut & Style", minutes: 60, priceCAD: 40 },
    { canonical: "haircut-beard", label: "Haircut & Beard Trim", minutes: 60, priceCAD: 50 },
    { canonical: "lineup", label: "Line up", minutes: 15, priceCAD: 25 },
    { canonical: "beard", label: "Beard Trim", minutes: 15, priceCAD: 30 },
    { canonical: "perm", label: "Perm (Top Only)", minutes: 120, priceCAD: 120 },
    { canonical: "perm-haircut", label: "Perm (Top Only) + Haircut", minutes: 180, priceCAD: 150 },
    { canonical: "perm", label: "Perm (Whole Head)", minutes: 150, priceCAD: 170 },
    { canonical: "addon", label: "Wash", minutes: 15, priceCAD: 10 },
  ],

  // 2 reviews — the shop's ONLY braider. Nothing on the current website says so.
  "henderson-sun": [
    { canonical: "haircut", label: "Haircut & Style", minutes: 45, priceCAD: 45 },
    { canonical: "haircut-beard", label: "Haircut & Beard Trim", minutes: 60, priceCAD: 55 },
    { canonical: "braids", label: "2 Braid", minutes: 40, priceCAD: 40 },
    { canonical: "braids", label: "4 Braid", minutes: 60, priceCAD: 60 },
    { canonical: "braids", label: "6 Braid", minutes: 80, priceCAD: 80 },
    { canonical: "taper-lineup", label: "Taper & Lineup", minutes: 30, priceCAD: 35 },
  ],
};

/* ── Derived shop-wide menu ─────────────────────────────────────────────
   Never hand-write these numbers. They come from the per-barber data above,
   so a price change in one place can't drift out of sync with another. */

export type MenuRow = {
  canonical: Canonical;
  label: string;
  minPriceCAD: number;
  maxPriceCAD: number;
  minMinutes: number;
  maxMinutes: number;
  /** Slugs of barbers who offer it — powers "who does this?" on the menu. */
  offeredBy: string[];
};

/** What the client actually pays — never the deposit. */
export const effectivePrice = (s: BarberService): number =>
  s.fullPriceCAD ?? s.priceCAD;

export const shopMenu: MenuRow[] = (
  Object.keys(CANONICAL_LABELS) as Canonical[]
)
  .map((canonical) => {
    const rows = Object.entries(barberServices).flatMap(([slug, services]) =>
      services
        .filter((s) => s.canonical === canonical)
        .map((s) => ({ slug, ...s }))
    );

    if (rows.length === 0) return null;

    const prices = rows.map(effectivePrice);

    return {
      canonical,
      label: CANONICAL_LABELS[canonical],
      minPriceCAD: Math.min(...prices),
      maxPriceCAD: Math.max(...prices),
      minMinutes: Math.min(...rows.map((r) => r.minutes)),
      maxMinutes: Math.max(...rows.map((r) => r.minutes)),
      offeredBy: [...new Set(rows.map((r) => r.slug))],
    };
  })
  .filter((row): row is MenuRow => row !== null);

/** "$45" for a flat rate, "$45–$80" for a range. */
export function formatPriceRange(row: MenuRow): string {
  return row.minPriceCAD === row.maxPriceCAD
    ? `$${row.minPriceCAD}`
    : `$${row.minPriceCAD}–$${row.maxPriceCAD}`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h} hr` : `${h} hr ${m} min`;
}

/** ISO-8601, for schema.org Service.estimatedDuration. */
export function isoDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}` || "PT0M";
}

export function servicesFor(slug: string): BarberService[] {
  return barberServices[slug] ?? [];
}

/** Lowest price a barber charges — for "from $X" on the roster cards. */
export function fromPriceFor(slug: string): number | null {
  const services = servicesFor(slug);
  return services.length ? Math.min(...services.map(effectivePrice)) : null;
}

/** Sanity check against SQUIRE's published totals. Used in tests. */
export const INTEGRITY = {
  barberCount: 13,
  squireReviewTotal: 166,
  /** SQUIRE's roster and ours must not drift apart. */
  slugsMatchRoster: () =>
    barbers.every((b) => b.slug in barberServices) &&
    Object.keys(barberServices).length === barbers.length,
} as const;
