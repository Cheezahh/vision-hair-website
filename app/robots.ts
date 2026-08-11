import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { isPreview } from "@/lib/deploy";

export default function robots(): MetadataRoute.Robots {
  // Preview deploys serve placeholder pricing and invented bios. Keep them out
  // of search entirely — an indexed *.up.railway.app copy would compete with
  // the real domain later and surface fake prices now. See lib/deploy.ts.
  if (isPreview) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
