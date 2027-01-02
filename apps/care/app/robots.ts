import type { MetadataRoute } from "next";
import { live, origin } from "./site";

/* Before launch, the noindex tag in layout.tsx keeps pages out of search. Blocking crawlers here instead would hide
   that tag from them, and would stop WhatsApp, LinkedIn and Facebook from showing the share image. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: live ? `${origin}/sitemap.xml` : undefined };
}
