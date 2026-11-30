import AdvisoryHeader from "./AdvisoryHeader";
import AdvisoryFooter from "./AdvisoryFooter";
import { CALENDLY } from "@/lib/advisory-config";

// /services/virtual-cfo
// Copy below is a DRAFT for layout. Swetha's final copy replaces it (headings can stay as they are).
// The FAQ questions are the ones people actually ask Google (see the keyword check sheet).

export const VCFO_FAQ: { q: string; a: string }[] = [
  {
    q: "What does a virtual CFO do?",
    a: "A virtual CFO runs your finance function without being on your payroll. We close your books every month, build the MIS and cash-flow view, review statutory compliance with your CA, prepare budgets and forecasts, and sit with you on decisions such as pricing, hiring, borrowing and raising money."
  },
  {
    q: "How much does a virtual CFO cost in India?",
    a: "It depends on the size of your books, the number of entities and bank accounts, and how much of the finance work we take on. We do not quote before we have seen your books. We start with a short paid assessment, then confirm a fixed monthly fee and scope in writing."
  },
  {
    q: "Do I need to change my CA?",
    a: "No. Your CA keeps filing returns and doing the audit. We run the monthly numbers, review the filings with your CA and make sure nothing is missed."
  },
  {
    q: "Is a virtual CFO the same as a fractional CFO?",
    a: "Yes, in practice. Both mean a senior finance person working with you part of the time instead of a full-time hire. We work remotely through the month and visit your office when it is needed."
  },
  {
    q: "Do you work outside Coimbatore and Bengaluru?",
    a: "Yes. Our offices are in Coimbatore and Bengaluru, and we work with companies across South India, including Chennai, Hyderabad and Kochi. Most of the work is remote; we visit when a meeting is better in person."
  }
];

const DOES = [
  ["Monthly close and MIS", "Books closed every month, with a dashboard of revenue, margins, cash and dues you can read in ten minutes."],
  ["Cash flow and runway", "A rolling cash-flow forecast, so you know what is coming in, what is going out and how long the money lasts."],
  ["Budgets and forecasts", "An annual plan and a monthly check against it, by product, channel or plant."],
  ["Compliance review", "GST, TDS, payroll and ROC tracked with your CA, so filings are on time and nothing slips."],
  ["Investor and lender readiness", "A clean data room, cap table and the numbers banks and investors ask for."],
  ["Decisions with you", "Pricing, hiring, borrowing and fundraising, worked out on your numbers, not on gut feel."]
];

export default function VirtualCfoPage() {
  return (
    <div className="pba standalone">
      <AdvisoryHeader base="/" bookHref="#book" />
      <main id="top" className="pba-main svc">
        <section className="svc-hero" data-section="vcfo-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a> <span>/</span> <span>Services</span> <span>/</span> <span aria-current="page">Virtual CFO</span>
            </nav>
            <div className="eyebrow">Virtual CFO · Coimbatore · Bengaluru · South India</div>
            <h1>Virtual CFO services for founders and established businesses</h1>
            <p className="lead">
              A senior finance team that runs your books, numbers and compliance every month, and sits with you on the
              decisions that matter. Without the cost of a full-time CFO.
            </p>
            <div className="svc-ctas" data-book="vcfo_hero">
              <a className="btn" href={CALENDLY.business} target="_blank" rel="noopener">
                Schedule a call
              </a>
              <a className="btn line" href="#what">
                What's included
              </a>
            </div>
          </div>
        </section>

        <div className="wrap">
          <section className="block" id="what" data-section="vcfo-what">
            <div className="block-h">
              <div>
                <div className="eyebrow">What a virtual CFO does</div>
                <h2 className="h2">Everything a finance head does, every month.</h2>
              </div>
              <p>We work as an extension of your team, remotely through the month and at your office when needed.</p>
            </div>
            <div className="svc-grid">
              {DOES.map(([h, p]) => (
                <div className="svc-card" key={h}>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="block" id="who" data-section="vcfo-who">
            <div className="block-h">
              <div>
                <div className="eyebrow">Who it's for</div>
                <h2 className="h2">Two kinds of companies.</h2>
              </div>
            </div>
            <div className="doors">
              <a className="door f" href="/#founders">
                <div className="who">Startup founders · ₹1–10 Cr revenue</div>
                <h3>Clean finance before your next round.</h3>
                <p>Monthly numbers, a ready data room and a stronger position when investors start asking questions.</p>
                <div className="go">For founders →</div>
              </a>
              <a className="door p" href="/#business">
                <div className="who">Established businesses · ₹20–100 Cr revenue</div>
                <h3>A finance head without the full-time hire.</h3>
                <p>Numbers by channel and plant, compliance built in, and a company ready for an IPO or a strategic sale.</p>
                <div className="go">For established businesses →</div>
              </a>
            </div>
          </section>

          <section className="block" id="how" data-section="vcfo-how">
            <div className="block-h">
              <div>
                <div className="eyebrow">How we start</div>
                <h2 className="h2">No fee until we've seen your books.</h2>
              </div>
            </div>
            <ol className="steps">
              <li>
                <span className="n">01</span>
                <h3>First call</h3>
                <p>Thirty minutes. You tell us where the business is and what is not working in finance today.</p>
              </li>
              <li>
                <span className="n">02</span>
                <h3>Paid assessment</h3>
                <p>We go through your books, tools and paperwork, and give you a written view of what needs fixing first.</p>
              </li>
              <li>
                <span className="n">03</span>
                <h3>Monthly engagement</h3>
                <p>A fixed monthly fee and scope, agreed in writing. We close the books, report and review every month.</p>
              </li>
            </ol>
          </section>

          <section className="block" id="compare" data-section="vcfo-compare">
            <div className="block-h">
              <div>
                <div className="eyebrow">Compare</div>
                <h2 className="h2">Virtual CFO, full-time CFO or your CA?</h2>
              </div>
            </div>
            <div className="cmp-wrap">
              <table className="cmp">
                <thead>
                  <tr>
                    <th></th>
                    <th className="us">Virtual CFO (us)</th>
                    <th>Full-time CFO</th>
                    <th>Your CA</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Monthly books and MIS</td><td className="us">Yes</td><td>Yes</td><td>Sometimes</td></tr>
                  <tr><td>Cash flow and forecasting</td><td className="us">Yes</td><td>Yes</td><td>Rarely</td></tr>
                  <tr><td>Tax filing and audit</td><td className="us">Reviewed with your CA</td><td>Oversees</td><td>Yes</td></tr>
                  <tr><td>Fundraising and lender readiness</td><td className="us">Yes</td><td>Yes</td><td>Rarely</td></tr>
                  <tr><td>Cost</td><td className="us">Fixed monthly fee</td><td>Full-time salary</td><td>Filing fees</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="block" id="where" data-section="vcfo-where">
            <div className="block-h">
              <div>
                <div className="eyebrow">Where we work</div>
                <h2 className="h2">Offices in Coimbatore and Bengaluru. Clients across South India.</h2>
              </div>
            </div>
            <div className="where">
              <div>
                <h3>Coimbatore</h3>
                <p>Registered office, Saravanampatti. Serving Coimbatore, Tiruppur, Erode and Salem.</p>
              </div>
              <div>
                <h3>Bengaluru</h3>
                <p>For founders and businesses across Bengaluru and Karnataka.</p>
              </div>
              <div>
                <h3>Rest of South India</h3>
                <p>Chennai, Hyderabad, Kochi and beyond. Remote through the month, visits when needed.</p>
              </div>
            </div>
          </section>

          <section className="block" id="faq" data-section="vcfo-faq">
            <div className="block-h">
              <div>
                <div className="eyebrow">Questions</div>
                <h2 className="h2">What people ask about a virtual CFO.</h2>
              </div>
            </div>
            <div className="faq">
              {VCFO_FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="block" id="book" data-section="vcfo-book">
            <div className="book" data-book="vcfo_book">
              <h3>Talk to us about a virtual CFO.</h3>
              <p>Thirty minutes, no preparation needed.</p>
              <div className="book-btns">
                <a className="btn" href={CALENDLY.business} target="_blank" rel="noopener">
                  Schedule a call
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
      <AdvisoryFooter standalone />
    </div>
  );
}
