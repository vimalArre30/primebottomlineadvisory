import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdvisoryHeader from "@/components/advisory/AdvisoryHeader";
import AdvisoryFooter from "@/components/advisory/AdvisoryFooter";
import { HIDE_UNTIL_MORPH, MorphTo } from "@/components/advisory/ArticleMorph";
import ArticleProfile from "@/components/advisory/ArticleProfile";
import "../../team/team.css"; // the profile panel's styles (all scoped under .pt)
import { TEAM } from "@/lib/team";
import { ARTICLES, formatDate, getArticle } from "@/lib/articles";
import { ADVISORY_SITE } from "@/lib/advisory-config";

// **bold** inside a paragraph
const inline = (t: string) =>
  t.split(/(\*\*[^*]+\*\*)/).map((x, i) => (x.startsWith("**") ? <strong key={i}>{x.slice(2, -2)}</strong> : x));

function renderBody(body: string[]) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < body.length; i++) {
    const p = body[i];
    if (p.startsWith("## ")) out.push(<h2 key={i}>{p.slice(3)}</h2>);
    else if (p.startsWith("→ ")) {
      const items: string[] = [];
      while (i < body.length && body[i].startsWith("→ ")) items.push(body[i++].slice(2));
      i--;
      out.push(<ul key={i} className="art-list-q">{items.map((t, j) => <li key={j}>{t}</li>)}</ul>);
    } else if (p.startsWith("#")) out.push(<p key={i} className="art-tags">{p}</p>);
    else out.push(<p key={i}>{inline(p)}</p>);
  }
  return out;
}

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  const url = `${ADVISORY_SITE}/articles/${a.slug}`;
  const title = `${a.title} — Prime Bottomline Advisory`;
  return {
    title,
    description: a.dek,
    alternates: { canonical: url },
    openGraph: { title, description: a.dek, url, siteName: "Prime Bottomline Advisory", type: "article", images: [a.thumb ?? a.image] }
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  return (
    <div className="pba standalone art">
      <AdvisoryHeader base="/" bookHref="/#book" />
      <article>
        <div className="art-top">
          <div className="wrap art-top-in">
            <div className="art-hero">
              {/* the inline script below may set opacity before React loads, so skip the hydration check on this tag */}
              <img src={a.image} alt={a.imageAlt} suppressHydrationWarning />
              <script dangerouslySetInnerHTML={{ __html: HIDE_UNTIL_MORPH }} />
            </div>
            <div className="art-head">
              <a className="art-back" href="/articles">← All articles</a>
              <h1>{a.title}</h1>
              <p className="art-dek">{a.dek}</p>
              <div className="art-byline">
                <span>By <a href={`/team#${a.author}`} data-profile={a.author}>{TEAM[a.author].name}</a></span>
                <span aria-hidden="true">·</span>
                <time dateTime={a.date}>{formatDate(a.date)}</time>
              </div>
            </div>
          </div>
        </div>
        <div className="art-body">
          {renderBody(a.body)}
          <aside className="art-author" aria-label="About the author">
            <img src={TEAM[a.author].photo} alt={TEAM[a.author].name} />
            <div>
              <div className="art-author-k">Written by</div>
              <h3>{TEAM[a.author].name}</h3>
              <div className="art-author-r">{TEAM[a.author].role}</div>
              <p>{TEAM[a.author].summary}</p>
              <a className="art-author-go" href={`/team#${a.author}`} data-profile={a.author}>Full profile →</a>
            </div>
          </aside>
        </div>
      </article>
      <MorphTo />
      <ArticleProfile />
      <AdvisoryFooter standalone />
    </div>
  );
}
