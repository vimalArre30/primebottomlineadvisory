import type { MetadataRoute } from "next";
import { ADVISORY_SITE } from "@/lib/advisory-config";

// Served at /sitemap.xml. Add every new page here.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${ADVISORY_SITE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${ADVISORY_SITE}/services/virtual-cfo`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${ADVISORY_SITE}/team`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${ADVISORY_SITE}/privacy`, changeFrequency: "yearly", priority: 0.2 }
  ];
}
