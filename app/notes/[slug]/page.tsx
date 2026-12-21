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

// **bold** and [link text](url) inside a paragraph
const inline = (t: string) =>
  t.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((x, i) => {
    if (x.startsWith("**")) return <strong key={i}>{x.slice(2, -2)}</strong>;
    const l = x.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return l ? <a key={i} href={l[2]}>{l[1]}</a> : x;
  });

// Collects the lines in a row that start with `prefix`
function takeRun(body: string[], i: number, prefix: string | RegExp) {
  const has = (x: string) => (typeof prefix === "string" ? x.startsWith(prefix) : prefix.test(x));
  const items: string[] = [];
  while (i < body.length && has(body[i])) items.push(body[i++]);
  return { items, next: i };
}

function renderBody(body: string[]) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < body.length; ) {
    const p = body[i];
    if (p.startsWith("## ")) {
      out.push(<h2 key={i}>{p.slice(3)}</h2>);
      i++;
    } else if (p.startsWith("→ ")) {
      const { items, next } = takeRun(body, i, "→ ");
      out.push(<ul key={i} className="art-list-q">{items.map((t, j) => <li key={j}>{inline(t.slice(2))}</li>)}</ul>);
      i = next;
    } else if (p.startsWith("• ")) {
      const { items, next } = takeRun(body, i, "• ");
      out.push(<ul key={i} className="art-list-b">{items.map((t, j) => <li key={j}>{inline(t.slice(2))}</li>)}</ul>);
      i = next;
    } else if (/^\d+\. /.test(p)) {
      const { items, next } = takeRun(body, i, /^\d+\. /);
      out.push(<ol key={i} className="art-list-n">{items.map((t, j) => <li key={j}>{inline(t.replace(/^\d+\. /, ""))}</li>)}</ol>);
      i = next;
    } else if (p.startsWith("@ ")) {
      const { items, next } = takeRun(body, i, "@ ");
      out.push(
        <dl key={i} className="art-facts">
          {items.map((t, j) => {
            const [k, ...v] = t.slice(2).split("|");
            return (
              <div key={j}>
                <dt>{k.trim()}</dt>
                <dd>{v.join("|").trim()}</dd>
              </div>
            );
          })}
        </dl>
      );
      i = next;
    } else if (p.startsWith("#")) {
      out.push(<p key={i} className="art-tags">{p}</p>);
      i++;
    } else {
      out.push(<p key={i}>{inline(p)}</p>);
      i++;
    }
  }
  return out;
}

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  const url = `${ADVISORY_SITE}/notes/${a.slug}`;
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
        <div className={a.video || a.wide ? "art-top wide" : "art-top"}>
          <div className="wrap art-top-in">
            <div className="art-hero">
              {/* the inline script below may set opacity before React loads, so skip the hydration check on this tag */}
              {a.video ? (
                <video className="art-video" src={a.video} poster={a.image} autoPlay loop muted playsInline disablePictureInPicture preload="auto" aria-label={a.imageAlt} />
              ) : (
                <>
                  <img className={a.wide ? "art-wide" : undefined} src={a.image} alt={a.imageAlt} data-wide={a.wide ? "1" : undefined} suppressHydrationWarning />
                  {a.wide ? null : <script dangerouslySetInnerHTML={{ __html: HIDE_UNTIL_MORPH }} />}
                </>
              )}
            </div>
            <div className="art-head">
              <a className="art-back" href="/notes">← All notes</a>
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
