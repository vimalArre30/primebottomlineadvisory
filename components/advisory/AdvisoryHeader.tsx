import AdvisoryLogo from "./AdvisoryLogo";
import MobileMenu from "./MobileMenu";
import { FUND_SITE } from "@/lib/advisory-config";
// Advisory header: the sticky top bar of the site.
export default function AdvisoryHeader({
  base = "",
  standalone = true,
  bookHref
}: {
  base?: string;
  standalone?: boolean;
  bookHref?: string;
}) {
  // standalone: on www.primebottomlineadvisory.in this is the top bar (no fund header above it)
  // base="/advisory" when used on another page (e.g. /advisory/privacy) so the links go back to the page sections
  return (
    <header className="pba-header">
      <div className="wrap bar">
        <a className="logo" href={standalone ? "/" : "/advisory"} aria-label="Prime Bottomline Advisory">
          <AdvisoryLogo onDark />
        </a>
        <nav>
          <div className="dd">
            <button type="button" className="n dd-t" aria-haspopup="true">
              Customers <span aria-hidden="true">▾</span>
            </button>
            <div className="dd-m">
              <a href={`${base}#founders`}>Founders</a>
              <a href={`${base}#business`}>Established businesses</a>
            </div>
          </div>
          <div className="dd">
            <button type="button" className="n dd-t" aria-haspopup="true">
              Offerings <span aria-hidden="true">▾</span>
            </button>
            <div className="dd-m">
              <a href="/services/virtual-cfo">Virtual CFO</a>
            </div>
          </div>
          <a className="n" href={`${base}#scope`}>
            Scope
          </a>
          <a className="n" href="/team">
            Team
          </a>
          <a className="n" href="/articles">
            Articles
          </a>
          {standalone ? (
            <a className="n" href={FUND_SITE} target="_blank" rel="noopener">
              Ventures ↗
            </a>
          ) : null}
          <a className="btn" href={bookHref ?? `${base}#book`}>
            Schedule a call
          </a>
          <MobileMenu base={base} standalone={standalone} fundSite={FUND_SITE} />
        </nav>
      </div>
    </header>
  );
}
