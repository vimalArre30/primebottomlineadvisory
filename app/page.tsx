import type { Metadata } from "next";
import AdvisoryLanding from "@/components/advisory/AdvisoryLanding";
import { ADVISORY_SITE } from "@/lib/advisory-config";

// Home page of www.primebottomlineadvisory.in
const title = "Prime Bottomline Advisory | Virtual CFO for Founders & Businesses, Coimbatore & Bengaluru";
const description =
  "For founders: clean finance, the right business direction and a stronger position in every round. For established businesses: monthly numbers by channel and plant, compliance that never slips, and readiness for an IPO or a strategic sale.";

export const metadata: Metadata = {
  metadataBase: new URL(ADVISORY_SITE),
  title,
  description,
  alternates: { canonical: `${ADVISORY_SITE}/` },
  openGraph: {
    title: "Prime Bottomline Advisory",
    description: "We start with your finance. We stay for what it's worth.",
    url: `${ADVISORY_SITE}/`,
    siteName: "Prime Bottomline Advisory",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Prime Bottomline Advisory" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Bottomline Advisory",
    description: "We start with your finance. We stay for what it's worth.",
    images: ["/og-image.png"]
  }
};

// Business details for Google (structured data): who we are, both offices, how to book.
// Bengaluru street address to be added once confirmed.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${ADVISORY_SITE}/#org`,
  name: "Prime Bottomline Advisory",
  url: `${ADVISORY_SITE}/`,
  logo: `${ADVISORY_SITE}/icon.svg`,
  image: `${ADVISORY_SITE}/og-image.png`,
  description: "Virtual CFO, capital strategy and transaction advisory for founders and established businesses in South India.",
  parentOrganization: { "@type": "Organization", name: "Prime Bottomline Ventures LLP", url: "https://www.primebottomline.vc" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "SF No. 360/4A & 360/5A, A V Infotech Park, Saravanampatti",
    addressLocality: "Coimbatore",
    postalCode: "641035",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN"
  },
  areaServed: ["Coimbatore", "Bengaluru", "Chennai", "Hyderabad", "Kochi", "South India"],
  sameAs: ["https://www.linkedin.com/company/prime-bottomline-advisory"],
  potentialAction: { "@type": "ReserveAction", target: "https://calendly.com/swetha-primebottomline/30min", name: "Schedule a call" }
};

export default function AdvisorySiteHome() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <AdvisoryLanding standalone />
    </>
  );
}
