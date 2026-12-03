import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.publicOrigin || site.demoMode || !site.confirmation.publicationIndexing) return [];
  const paths = ["/", "/kung-fu", "/naturologia", "/contato", "/privacidade"];
  return paths.map((path) => ({ url: new URL(path, site.publicOrigin).toString(), lastModified: new Date(), changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
