import type { MetadataRoute } from "next";
import { ADVISORY_SITE } from "@/lib/advisory-config";

// Served at /robots.txt. Lets every search engine read the whole site and points it to the sitemap.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${ADVISORY_SITE}/sitemap.xml` };
}
