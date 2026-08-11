import { isPreview } from "@/lib/deploy";

/**
 * Renders nothing except on a Railway preview deploy, where it marks the build
 * as unconfirmed content so reviewers don't read placeholder pricing as fact.
 *
 * Positioning note: both screen edges are already claimed — Nav is
 * `fixed top-0 z-50` and barber pages carry a `fixed bottom-0 z-40` booking
 * bar. This tucks under the nav, top-left, and is kept deliberately short so
 * it stays on one line at 360px and covers as little page content as possible.
 *
 * `pointer-events-none` keeps it non-interactive — so the 44px tap-target rule
 * doesn't apply, and it can never swallow a tap meant for the link underneath
 * it. The mobile menu (z-80) covers it, which is correct.
 *
 * Palette-safe: ink and paper only.
 */
export default function PreviewBanner() {
  if (!isPreview) return null;

  return (
    <div
      title="This is a preview deploy. Prices, bios, reviews and photos are placeholder content and are not confirmed by the client."
      className="pointer-events-none fixed left-4 top-[calc(4.25rem+env(safe-area-inset-top))] z-40 rounded-full bg-ink px-2.5 py-1 text-[9px] font-semibold uppercase leading-none tracking-[0.14em] text-paper lg:top-[calc(5.5rem+env(safe-area-inset-top))] lg:text-[10px]"
    >
      Preview · placeholder content
    </div>
  );
}
