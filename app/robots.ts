import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: site.demoMode ? ["/api/"] : ["/api/"] },
    ...(site.publicOrigin ? { sitemap: `${site.publicOrigin}/sitemap.xml` } : {}),
  };
}
