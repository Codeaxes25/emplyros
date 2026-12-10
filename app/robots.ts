import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const canIndex = process.env.ALLOW_SEARCH_INDEXING !== "false";

  return {
    rules: canIndex
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    ...(canIndex ? { sitemap: `${site.url}/sitemap.xml` } : {}),
  };
}
