import AdvisoryHeader from "./AdvisoryHeader";
import AdvisoryFooter from "./AdvisoryFooter";
import { CALENDLY } from "@/lib/advisory-config";

// /services/virtual-cfo
// Copy is taken from Swetha's Virtual CFO deck (Dec 2026), rebranded for Prime Bottomline Advisory.
// The FAQ questions are the ones people actually ask Google (see the keyword check sheet).

export const VCFO_FAQ: { q: string; a: string }[] = [
  {
    q: "What does a virtual CFO do?",
    a: "A virtual CFO is senior financial leadership delivered as a service: strategic planning, MIS reporting, fundraise support and compliance oversight, without the cost of a full-time hire. Unlike a bookkeeper, a virtual CFO sits at the decision table and turns the numbers into strategy for founders, boards and investors."
  },
  {
    q: "How much does a virtual CFO cost in India?",
    a: "Scope and pricing depend on your company's stage and complexity. A diagnostic call and a short assessment tell us the right level of support, so you only pay for what your business needs. We confirm a fixed monthly fee in writing before we start."
  },
  {
    q: "What is the difference between a virtual CFO and a fractional CFO?",
    a: "A virtual CFO works remotely against defined deliverables each month, with technology-led reporting and dashboards. It suits startups and scale-ups that need disciplined MIS, compliance and forecasting. A fractional CFO works a set number of days a week, often on site, in a senior board-facing role, and costs more. We offer both; the diagnostic call tells us which fits."
  },
  {
    q: "Do I need to change my CA?",
    a: "No. Your CA keeps filing returns and doing the audit. We run the monthly numbers, review the filings with your CA and make sure nothing is missed."
  },
  {
    q: "How quickly will we see results?",
    a: "The financial health assessment and onboarding take the first two weeks. Reporting and the MIS framework are live in the first month. By months two to three you have the full operating rhythm: budgets, forecasts and board packs."
  }
];

const PROOF = [
  ["CA and operator-led", "Every engagement is led by a Chartered Accountant and an operator who has built and run businesses."],
  ["23+ years' experience", "A decade in tax and due diligence, and 13 years running product, growth and operations at large media and internet companies."],
  ["Startup to scale-up", "Frameworks that grow with you, from seed stage to Series B and beyond."],
  ["Holistic approach", "Every decision weighs tax efficiency, compliance and growth together."]
];

const GAP_TODAY = [
  ["Flying blind", "Growth decisions made on stale spreadsheets, with no real-time view of cash, burn or runway."],
  ["Controls missing", "No monthly MIS, budgets or forecasts. Compliance and filings handled close to deadlines."],
  ["Heavy exposure", "Poor financial hygiene blocks fundraising, raises investor red flags and increases tax and compliance risk."],
  ["Clock ticking", "Every funding round, audit and board meeting exposes the gap. Fixing it later always costs more."]
];

const GAP_NEED = [
  ["Real-time visibility", "Dashboards for cash flow, burn rate and runway. Decisions backed by data, not guesswork."],
  ["Strong controls", "Monthly MIS, budgeting and rolling forecasts built into the operating rhythm."],
  ["Fundraise-ready", "Clean books, defensible numbers and investor-grade reporting whenever due diligence starts."],
  ["Start early", "Financial infrastructure built early costs less and adds value at every stage."]
];

const DOES = [
  ["Monthly MIS and board packs", "A monthly view of revenue, margins, cash and dues, and board packs your investors can rely on."],
  ["Cash flow, burn and runway", "A 13-week cash flow model and live dashboards, so you always know how long the money lasts."],
  ["Budgets and rolling forecasts", "An annual plan and a monthly check against it, built into how the business runs."],
  ["Compliance oversight", "Tax and statutory filings tracked with your CA, so nothing is left to the deadline."],
  ["Fundraise support", "Due-diligence preparation, the data room, and support with investor questions."],
  ["Tax structuring review", "Decisions checked for tax efficiency as well as growth, before they are made."]
];

const WHY = [
  ["Stakeholder trust", "Investors, banks and boards expect institutional-grade financial reporting."],
  ["Operational risk", "Poor visibility into cash and margins can sink a business even while revenue is growing."],
  ["Cost efficiency", "CFO-level expertise at a fraction of a full-time hire's cost, which protects runway and margins."]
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
            <h1>Virtual CFO services for growing businesses</h1>
            <p className="lead">
              Strategic financial leadership, without the full-time cost. We act as your outsourced finance team and
              build an institutional-grade finance function around your business.
            </p>
            <div className="svc-ctas" data-book="vcfo_hero">
              <a className="btn" href={CALENDLY.business} target="_blank" rel="noopener">
                Schedule a call
              </a>
              <a className="btn line" href="#what">
                What's included
              </a>
            </div>
            <ul className="proof">
              {PROOF.map(([h, p]) => (
                <li key={h}>
                  <b>{h}</b>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="wrap">
          <section className="block" id="gap" data-section="vcfo-gap">
            <div className="block-h">
              <div>
                <div className="eyebrow">The gap</div>
                <h2 className="h2">Reactive finance is a liability. Strategic finance is an advantage.</h2>
              </div>
            </div>
            <div className="gap">
              <div className="gap-col today">
                <h3>The gap today</h3>
                <ul>
                  {GAP_TODAY.map(([h, p]) => (
                    <li key={h}>
                      <b>{h}</b>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="gap-col need">
                <h3>What you need</h3>
                <ul>
                  {GAP_NEED.map(([h, p]) => (
                    <li key={h}>
                      <b>{h}</b>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <p className="gap-result">The result: in control, trusted and investable.</p>
              </div>
            </div>
          </section>

          <section className="block" id="what" data-section="vcfo-what">
            <div className="block-h">
              <div>
                <div className="eyebrow">What a virtual CFO does</div>
                <h2 className="h2">A seat at the decision table, not just the books.</h2>
              </div>
              <p>
                A virtual CFO is senior financial leadership delivered as a service. Unlike a bookkeeper, we turn the
                numbers into strategy for founders, boards and investors.
              </p>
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

          <section className="block" id="why" data-section="vcfo-why">
            <div className="block-h">
              <div>
                <div className="eyebrow">Why it matters</div>
                <h2 className="h2">Why a virtual CFO is essential.</h2>
              </div>
            </div>
            <div className="where">
              {WHY.map(([h, p]) => (
                <div key={h}>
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
                <h2 className="h2">Founders, leadership teams and the boards behind them.</h2>
              </div>
            </div>
            <div className="doors">
              <a className="door f" href="/#founders">
                <div className="who">Startup founders · pre-seed to Series C</div>
                <h3>A strategic finance partner before your next round.</h3>
                <p>Monthly numbers, a ready data room and reporting your board and investors can trust.</p>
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
                <div className="eyebrow">The first 90 days</div>
                <h2 className="h2">From first call to a full operating rhythm.</h2>
              </div>
              <p>Scope and pricing are set after a diagnostic call, so you only pay for what your business needs.</p>
            </div>
            <ol className="steps">
              <li>
                <span className="n">Week 1–2</span>
                <h3>Assessment and onboarding</h3>
                <p>A financial health check of your books, systems and paperwork, and a clear list of what to fix first.</p>
              </li>
              <li>
                <span className="n">Month 1</span>
                <h3>Reporting live</h3>
                <p>Reporting systems and the MIS framework in place, with your first monthly pack.</p>
              </li>
              <li>
                <span className="n">Month 2–3</span>
                <h3>Full operating rhythm</h3>
                <p>Budgets, rolling forecasts and board packs, every month.</p>
              </li>
            </ol>
          </section>

          <section className="block" id="compare" data-section="vcfo-compare">
            <div className="block-h">
              <div>
                <div className="eyebrow">Compare</div>
                <h2 className="h2">Virtual CFO or fractional CFO: choosing the right fit.</h2>
              </div>
              <p>We offer both. The diagnostic call tells us which one your business needs.</p>
            </div>
            <div className="cmp-wrap">
              <table className="cmp">
                <thead>
                  <tr>
                    <th></th>
                    <th className="us">Virtual CFO</th>
                    <th>Fractional CFO</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Time commitment</td>
                    <td className="us">Remote, scoped to defined deliverables and hours each month</td>
                    <td>A set number of days a week, often with time on site</td>
                  </tr>
                  <tr>
                    <td>Cost</td>
                    <td className="us">Lower, and scales with your stage</td>
                    <td>Higher, depending on scope and seniority</td>
                  </tr>
                  <tr>
                    <td>Engagement style</td>
                    <td className="us">Structured and process-driven, with technology-led reporting and dashboards</td>
                    <td>Deeply embedded: a senior, board-facing role in the business</td>
                  </tr>
                  <tr>
                    <td>Best for</td>
                    <td className="us">Startups and scale-ups that need disciplined MIS, compliance and forecasting</td>
                    <td>Larger scale-ups that need hands-on leadership and a heavy investor interface</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="block" id="lead" data-section="vcfo-lead">
            <div className="lead-by">
              <img src="/team/swetha-ranganathan.jpg" alt="Swetha Ranganathan" />
              <div>
                <div className="eyebrow">Meet your advisor</div>
                <h2 className="h2">Swetha Ranganathan, Chartered Accountant</h2>
                <p>
                  Swetha helps growing companies build institutional-grade finance functions without slowing down growth.
                  She brings more than ten years of hands-on work in corporate finance, indirect tax, financial strategy
                  and due diligence, with large engineering firms and established audit and advisory practices. Her
                  work spans infrastructure, real estate, healthcare, education and D2C.
                </p>
                <a className="btn line" href="/team">
                  Meet the team →
                </a>
              </div>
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
              <h3>Let's build your financial strategy together.</h3>
              <p>Start with a thirty-minute diagnostic call. No preparation needed.</p>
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
