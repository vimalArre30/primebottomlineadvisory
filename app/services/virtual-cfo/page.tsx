import type { Metadata } from "next";
import VirtualCfoPage, { VCFO_FAQ } from "@/components/advisory/VirtualCfoPage";
import { ADVISORY_SITE } from "@/lib/advisory-config";

const url = `${ADVISORY_SITE}/services/virtual-cfo`;
const title = "Virtual CFO Services in Coimbatore & Bengaluru | Prime Bottomline Advisory";
const description =
  "Virtual CFO services for founders and established businesses across South India: monthly books and MIS, cash flow, compliance review and fundraising readiness. Offices in Coimbatore and Bengaluru.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Prime Bottomline Advisory", type: "website", images: ["/og-image.png"] }
};

// Structured data: tells Google this page is a service, gives the breadcrumb, and lists the FAQs.
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Virtual CFO services",
    serviceType: "Virtual CFO",
    url,
    provider: { "@id": `${ADVISORY_SITE}/#org` },
    areaServed: ["Coimbatore", "Bengaluru", "Chennai", "Hyderabad", "Kochi", "South India"]
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${ADVISORY_SITE}/` },
      { "@type": "ListItem", position: 2, name: "Virtual CFO", item: url }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: VCFO_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
  }
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <VirtualCfoPage />
    </>
  );
}
