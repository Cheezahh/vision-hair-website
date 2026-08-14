import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { isPreview } from "@/lib/deploy";

/**
 * Rendered per request rather than baked in at build time.
 *
 * This is the single most important guard on the site, so it deliberately does
 * not depend on the build environment being configured correctly. At runtime
 * Railway always injects RAILWAY_PUBLIC_DOMAIN, so a preview deploy serves
 * `Disallow: /` even if VZN_PREVIEW was never set.
 *
 * Cost is one tiny dynamic route; every other page stays static.
 */
export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  // Preview deploys serve placeholder pricing and invented bios. Keep them out
  // of search entirely — an indexed *.up.railway.app copy would surface fake
  // prices now and compete with the real domain later. See lib/deploy.ts.
  if (isPreview) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
