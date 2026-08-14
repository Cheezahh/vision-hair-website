/**
 * Deploy-environment detection.
 *
 * This is the ONLY place in the codebase that reads environment variables —
 * a deliberate, scoped exception to the "no env vars" rule in CLAUDE.md.
 *
 * Why it exists: preview deploys serve invented prices, bios and reviews (all
 * marked // PLACEHOLDER in /data). None of that should be crawlable, and
 * nobody reviewing the preview should mistake it for confirmed content.
 *
 * TIMING IS THE WHOLE PROBLEM HERE. robots.txt and page metadata are
 * PRERENDERED AT BUILD TIME, so whatever these values are during `next build`
 * is what ships — reading them at runtime is too late for anything static.
 *
 * That rules out relying on RAILWAY_PUBLIC_DOMAIN alone: it does not exist
 * until a public domain has been generated, which happens *after* the first
 * build. A first deploy would therefore ship with every guard switched off —
 * exactly the failure this module is supposed to prevent.
 *
 * So the primary signal is an explicit Railway service variable. Service
 * variables you set yourself ARE available during the build, which is the
 * property we need.
 */

/**
 * Primary signal. Set `VZN_PREVIEW=1` as a Railway service variable on any
 * environment that should be treated as a preview. Available at build time.
 */
const explicitPreview = process.env.VZN_PREVIEW === "1";

/**
 * Railway-injected, runtime-reliable but build-time unreliable. Kept as a
 * secondary signal so anything rendered per-request still gets guarded even
 * if someone forgets to set VZN_PREVIEW.
 */
export const previewDomain: string | null =
  process.env.RAILWAY_PUBLIC_DOMAIN ?? null;

/** True on a preview deploy. Both signals are absent on real hosting. */
export const isPreview: boolean = explicitPreview || previewDomain !== null;
