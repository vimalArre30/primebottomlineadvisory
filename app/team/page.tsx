import type { Metadata } from "next";
import TeamPage from "@/components/advisory/TeamPage";
import { ADVISORY_SITE } from "@/lib/advisory-config";
import "./team.css";

const url = `${ADVISORY_SITE}/team`;
const title = "Who you work with — Prime Bottomline Advisory";
const description =
  "Prime Bottomline Advisory is led by Vimal Kumar and Swetha Ranganathan. Senior people on every engagement.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Prime Bottomline Advisory", type: "website", images: ["/og-image.png"] }
};

// Structured data: the two people behind the firm.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Vimal Kumar",
      jobTitle: "Founder",
      worksFor: { "@type": "Organization", name: "Prime Bottomline Advisory", url: `${ADVISORY_SITE}/` },
      alumniOf: "IIM Calcutta",
      image: `${ADVISORY_SITE}/team/vimal-kumar.jpg`,
      sameAs: ["https://www.linkedin.com/in/rvimalkumar"]
    },
    {
      "@type": "Person",
      name: "Swetha Ranganathan",
      jobTitle: "Co-founder, Chartered Accountant",
      worksFor: { "@type": "Organization", name: "Prime Bottomline Advisory", url: `${ADVISORY_SITE}/` },
      image: `${ADVISORY_SITE}/team/swetha-ranganathan.jpg`,
      sameAs: ["https://www.linkedin.com/in/swetharanganathan2"]
    }
  ]
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TeamPage />
    </>
  );
}
