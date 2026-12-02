import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { ADVISORY_SITE } from "@/lib/advisory-config";

// Served at /sitemap.xml. Add every new page here.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${ADVISORY_SITE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${ADVISORY_SITE}/services/virtual-cfo`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${ADVISORY_SITE}/team`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${ADVISORY_SITE}/articles`, changeFrequency: "monthly", priority: 0.5 },
    ...ARTICLES.map((a) => ({ url: `${ADVISORY_SITE}/articles/${a.slug}`, changeFrequency: "yearly" as const, priority: 0.4 })),
    { url: `${ADVISORY_SITE}/privacy`, changeFrequency: "yearly", priority: 0.2 }
  ];
}
