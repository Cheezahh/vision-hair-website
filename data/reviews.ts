/**
 * Client reviews — REAL, transcribed verbatim from Vision Hair Studio's public
 * SQUIRE profile on 2026-08-28.
 *
 * These replace six invented placeholder reviews that previously shipped here.
 * Every quote, name and rating below is exactly as SQUIRE publishes it —
 * nothing is paraphrased, tidied or invented.
 *
 * THE RULES FOR THIS FILE
 *
 * 1. Never add a review that was not actually left by a client. Fabricated
 *    testimonials are a deceptive marketing practice under Canada's Competition
 *    Act, and it is the shop's name on them, not ours.
 * 2. Reviewer names stay exactly as SQUIRE shows them — first name, last
 *    initial. That is SQUIRE's own anonymisation; do not expand it.
 * 3. The strip must stay ATTRIBUTED to SQUIRE and link back to the profile.
 *    These are reviews collected by SQUIRE, not by this website, and the page
 *    has to say so.
 * 4. Do NOT put this aggregate into JSON-LD `aggregateRating`. Google expects
 *    rating markup to reflect reviews the site itself collects and displays;
 *    asserting a third party's aggregate risks a manual action on the domain.
 *    See the note at the bottom of `lib/jsonld.ts`.
 *
 * BEFORE LAUNCH: confirm with Victor that he's happy to republish these, and
 * check SQUIRE's terms on reuse. He owns the relationship with these clients.
 */

export type Review = {
  quote: string;
  author: string;
  rating: number; // out of 5
  /** Which barber the review was left for — SQUIRE attributes every one. */
  barber: string;
  /** Recency as SQUIRE displayed it when captured (2026-08-28). */
  captured: string;
};

/** SQUIRE's published aggregate for the shop, as of 2026-08-28. */
export const squireRating = {
  average: 5.0,
  count: 166,
  source: "SQUIRE",
  url: "https://getsquire.com/discover/barbershop/vision-hair-studio-toronto",
  capturedOn: "2026-08-28",
} as const;

export const reviews: Review[] = [
  {
    quote:
      "Chelsea always gives the best cuts. Exactly how I want it to look. Highly recommend",
    author: "Fahad K.",
    rating: 5,
    barber: "Chelsea P.",
    captured: "7 months ago",
  },
  {
    quote: "Best Barber in Toronto!",
    author: "Aghash J.",
    rating: 5,
    barber: "Rj T.",
    captured: "7 months ago",
  },
  {
    quote: "Talented, gives great cuts, and extremely friendly",
    author: "Abdul T.",
    rating: 5,
    barber: "Victor I.",
    captured: "1 year ago",
  },
  {
    quote: "Punctual, listened and cut my hair really well",
    author: "Hamza B.",
    rating: 5,
    barber: "Justin D.",
    captured: "4 months ago",
  },
  {
    quote: "What a great fella, man knows how to cut hair",
    author: "Remi K.",
    rating: 5,
    barber: "Rj T.",
    captured: "1 year ago",
  },
  {
    quote: "Solid barber",
    author: "Remi K.",
    rating: 5,
    barber: "Rj T.",
    captured: "1 month ago",
  },
  // Real review, and obviously written as a joke. It is genuine and it shows
  // the shop's personality, but it is Victor's call whether it belongs on the
  // homepage — flag it to him rather than quietly shipping or quietly cutting.
  {
    quote:
      "Before booking with henderson i was lonely 5'5 and hopeless but after he cut my hair girls flocked to me in dozens im now 6'5 and a millionaire",
    author: "Matthew M.",
    rating: 5,
    barber: "Henderson S.",
    captured: "1 year ago",
  },
];
