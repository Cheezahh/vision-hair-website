import { isPreview } from "@/lib/deploy";

/**
 * Renders nothing except on a Railway preview deploy, where it marks the build
 * as unconfirmed content so reviewers don't read placeholder pricing as fact.
 *
 * Positioning note: both screen edges are already claimed — Nav is
 * `fixed top-0 z-50` and barber pages carry a `fixed bottom-0 z-40` booking
 * bar. This tucks under the nav, top-left. `pointer-events-none` keeps it
 * non-interactive (so the 44px tap-target rule doesn't apply) and stops it
 * ever swallowing a tap meant for the page. The mobile menu (z-80) covers it,
 * which is correct.
 *
 * Palette-safe: ink and paper only.
 */
export default function PreviewBanner() {
  if (!isPreview) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed left-3 top-[calc(4.75rem+env(safe-area-inset-top))] z-40 max-w-[calc(100vw-1.5rem)] rounded-full bg-ink px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-paper lg:top-[calc(6rem+env(safe-area-inset-top))] lg:text-[11px]"
    >
      Preview build — prices, bios &amp; photos are placeholder
    </div>
  );
}
