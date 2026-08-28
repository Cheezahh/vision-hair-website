import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { barbers } from "@/data/barbers";
import {
  type Canonical,
  type MenuRow,
  formatDuration,
  formatPriceRange,
  shopMenu,
} from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Full price list for Vision Hair Studio, Scarborough: fades, scissor cuts, tapers, lineups, beard work, perms from $110 and braids from $40. Book any of our thirteen barbers through Squire.",
};

/**
 * Display grouping. The perms and braids get their own sections deliberately:
 * they are the shop's highest-value and most specialised work, and they were
 * completely invisible on the old site — no price list, no mention.
 */
const SECTIONS: { title: string; blurb?: string; rows: Canonical[] }[] = [
  {
    title: "Cuts & Beard",
    rows: [
      "haircut",
      "haircut-beard",
      "taper-lineup",
      "taper-beard",
      "lineup",
      "lineup-beard",
      "beard",
    ],
  },
  {
    title: "Perms",
    blurb:
      "Top-only, whole head, loose curls, tight curls and afro curls, depending on the barber. Perms take two to three hours and some take a deposit at booking — prices below are the full service, not the deposit.",
    rows: ["perm", "perm-haircut"],
  },
  {
    title: "Braids",
    blurb: "Two, four and six braid, by Henderson.",
    rows: ["braids"],
  },
  {
    title: "Add-ons",
    blurb: "Bolt any of these onto a booking.",
    rows: ["addon"],
  },
];

const nameFor = (slug: string) =>
  barbers.find((b) => b.slug === slug)?.name ?? slug;

function durationLabel(row: MenuRow) {
  return row.minMinutes === row.maxMinutes
    ? formatDuration(row.minMinutes)
    : `${formatDuration(row.minMinutes)} – ${formatDuration(row.maxMinutes)}`;
}

/**
 * Who offers this. Naming them is the whole advantage over SQUIRE, where you
 * have to open thirteen profiles to find out who does braids.
 */
function offeredByLabel(row: MenuRow) {
  if (row.offeredBy.length === 1) return nameFor(row.offeredBy[0]);
  if (row.offeredBy.length === barbers.length) return "All barbers";
  if (row.offeredBy.length <= 6)
    return row.offeredBy.map((s) => nameFor(s).split(" ")[0]).join(", ");
  return `${row.offeredBy.length} barbers`;
}

function MenuRowItem({ row }: { row: MenuRow }) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-hairline py-5 sm:grid-cols-[1fr_auto_auto_auto] sm:gap-x-10">
      <div>
        <h3 className="font-display text-lg font-bold">{row.label}</h3>
        <p className="mt-0.5 text-sm text-smoke">{offeredByLabel(row)}</p>
      </div>
      <p className="hidden text-sm tabular-nums text-smoke sm:block">
        {durationLabel(row)}
      </p>
      <p className="text-right font-display text-lg font-bold tabular-nums sm:w-24">
        {formatPriceRange(row)}
      </p>
      <a
        href={site.squireShopUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Book ${row.label} on Squire`}
        className="col-span-2 mt-2 inline-flex min-h-11 w-max items-center gap-1.5 border border-ink px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-ink hover:text-paper active:bg-ink active:text-paper sm:col-span-1 sm:mt-0"
      >
        Book <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

export default function ServicesPage() {
  const rowFor = (c: Canonical) => shopMenu.find((r) => r.canonical === c);

  return (
    <div className="px-5 pb-24 pt-32 md:px-8 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 md:mb-20">
          <p className="eyebrow mb-4">The menu</p>
          <h1 className="display-tight text-[clamp(3rem,10vw,8rem)]">Services</h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-smoke">
            Prices shown are a guide — live pricing and availability are always
            in Squire when you book. Every service includes a consult at the
            chair.
          </p>
        </Reveal>

        {/* Why one service shows a range. Without this the 2x spread between
            an apprentice and an owner just looks arbitrary. */}
        <Reveal className="mb-14 border-l-2 border-ink pl-5 md:mb-20">
          <p className="max-w-xl text-sm leading-relaxed text-smoke">
            <span className="font-semibold text-ink">
              Prices vary by barber.
            </span>{" "}
            Every one of our thirteen sets their own rate — an apprentice
            builds their book at one price, a senior barber or owner charges
            another. A range below means the low end and the high end are both
            real; pick the barber, and you&apos;ll see their exact price on
            their page.
          </p>
        </Reveal>

        <div className="space-y-16 md:space-y-24">
          {SECTIONS.map((section, si) => {
            const rows = section.rows
              .map(rowFor)
              .filter((r): r is MenuRow => Boolean(r));
            if (rows.length === 0) return null;

            return (
              <section key={section.title} aria-labelledby={`sec-${si}`}>
                <Reveal>
                  <div className="mb-4 flex items-baseline gap-4 md:gap-8">
                    <span className="text-xs tabular-nums text-smoke">
                      {String(si + 1).padStart(2, "0")}
                    </span>
                    <h2
                      id={`sec-${si}`}
                      className="display-tight text-3xl md:text-5xl"
                    >
                      {section.title}
                    </h2>
                  </div>
                  {section.blurb ? (
                    <p className="mb-6 max-w-xl pl-8 text-sm leading-relaxed text-smoke md:pl-12">
                      {section.blurb}
                    </p>
                  ) : null}
                </Reveal>

                <Stagger className="border-t border-hairline">
                  {rows.map((row) => (
                    <StaggerItem key={row.canonical}>
                      <MenuRowItem row={row} />
                    </StaggerItem>
                  ))}
                </Stagger>
              </section>
            );
          })}
        </div>

        <Reveal className="mt-16 border border-hairline p-8 text-center md:p-12">
          <p className="eyebrow mb-4">Not sure what you need?</p>
          <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-smoke">
            Every barber&apos;s own price list is on their page, along with
            what they specialise in. Or book any slot and talk it through at
            the chair.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <MagneticButton href="/barbers">
              Meet the Visionaries
            </MagneticButton>
            <MagneticButton href={site.squireShopUrl} variant="outline" external>
              Book on Squire
            </MagneticButton>
          </div>
        </Reveal>

        <Reveal className="mt-10 text-center">
          <p className="text-sm text-smoke">
            After-hours and emergency appointments are available with some
            barbers —{" "}
            <Link href="/contact" className="underline underline-offset-4 hover:text-ink">
              get in touch
            </Link>{" "}
            and we&apos;ll sort it out.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
