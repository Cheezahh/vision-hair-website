/**
 * Deploy-environment detection.
 *
 * This is the ONLY place in the codebase that reads an environment variable —
 * a deliberate, scoped exception to the "no env vars" rule in CLAUDE.md.
 *
 * RAILWAY_PUBLIC_DOMAIN is injected automatically by Railway on every deploy.
 * It is absent locally and absent on any other host, so every guard keyed off
 * `isPreview` self-disables the moment this site moves to its real domain.
 * Nothing to configure, nothing to remember to switch off at launch.
 *
 * Why it exists: the preview build serves invented prices, bios and reviews
 * (all marked // PLACEHOLDER in /data). None of that should be crawlable, and
 * nobody reviewing the preview should mistake it for confirmed content.
 */

/** The Railway-assigned hostname, or null when not running on Railway. */
export const previewDomain: string | null =
  process.env.RAILWAY_PUBLIC_DOMAIN ?? null;

/** True only on a Railway preview deploy. */
export const isPreview: boolean = previewDomain !== null;
