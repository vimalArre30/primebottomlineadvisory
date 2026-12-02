import type { Metadata } from "next";
import AdvisoryHeader from "@/components/advisory/AdvisoryHeader";
import AdvisoryFooter from "@/components/advisory/AdvisoryFooter";
import { MorphFrom } from "@/components/advisory/ArticleMorph";
import { TEAM } from "@/lib/team";
import { ARTICLES, formatDate } from "@/lib/articles";
import { ADVISORY_SITE } from "@/lib/advisory-config";

const url = `${ADVISORY_SITE}/articles`;
const title = "Articles — Prime Bottomline Advisory";
const description = "Writing from Prime Bottomline Advisory.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Prime Bottomline Advisory", type: "website", images: ["/og-image.png"] }
};

export default function Page() {
  return (
    <div className="pba standalone art">
      <AdvisoryHeader base="/" bookHref="/#book" />
      <main className="art-list wrap">
        <div className="eyebrow">Articles</div>
        <h1>Reading from the desk</h1>
        <div className="art-grid">
          {ARTICLES.map((a) => (
            <a key={a.slug} className="art-card" href={`/articles/${a.slug}`}>
              <div className="art-img">
                <img src={a.thumb ?? a.image} alt={a.imageAlt} />
              </div>
              <div className="art-meta">{formatDate(a.date)}</div>
              <h2>{a.title}</h2>
              <p>{a.dek}</p>
              <div className="art-by">By {TEAM[a.author].name}</div>
            </a>
          ))}
        </div>
      </main>
      <MorphFrom />
      <AdvisoryFooter standalone />
    </div>
  );
}
