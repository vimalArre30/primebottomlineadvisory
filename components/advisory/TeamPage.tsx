"use client";

import { useEffect, useRef, useState } from "react";
import AdvisoryLogo from "./AdvisoryLogo";
import { CALENDLY } from "@/lib/advisory-config";

// /team — "Who you work with". Ported from the approved design (PBA Team Page B Mandate V1).
// Styles: app/team/team.css (scoped under .pt). Photos: public/team/.

type Person = "vimal" | "swetha";

const EMAIL = { vimal: "vk@primebottomline.vc", swetha: "swetha@primebottomline.vc" } as const;

function VimalProfile() {
  return (
    <>
      <div className="d-head">
        <div className="d-photo">
          <div className="mono">VK</div>
          <img src="/team/vimal-kumar.jpg" alt="" />
        </div>
        <div>
          <h3>Vimal Kumar</h3>
          <div className="role">Founder · IIM Calcutta</div>
        </div>
      </div>
      <div className="d-sec">
        <h4>In short</h4>
        <div>
          <p>
            Thirteen years as an operator in product, growth and operations across media and consumer internet. He reads
            a business from the inside: where revenue really comes from, what each unit earns and where the money leaks.
          </p>
        </div>
      </div>
      <div className="d-sec">
        <h4>Background</h4>
        <div>
          <p>
            MBA from IIM Calcutta (2015). Worked across Star TV, Hotstar and ByteDance (Resso). Most recently the founding
            product manager at Arré Voice, running product, acquisition and monetisation.
          </p>
          <p>
            He founded two startups, Offertale and Zweat, and now runs Prime Bottomline Ventures, which backs
            fundamentals-first businesses across South India&apos;s Tier 2 cities.
          </p>
        </div>
      </div>
      <div className="d-sec">
        <h4>Record</h4>
        <ul>
          <li><span>Prime Bottomline Ventures</span><span>Founder</span></li>
          <li><span>Arré Voice</span><span>Founding product manager</span></li>
          <li><span>ByteDance (Resso)</span><span>Product and growth</span></li>
          <li><span>Hotstar · Star TV</span><span>Product and operations</span></li>
          <li><span>Zweat · Offertale</span><span>Founder</span></li>
        </ul>
      </div>
      <div className="d-sec">
        <h4>Leads on</h4>
        <div>
          <p>Financial models, deal structure, bank and investor relationships, and fundraise or exit readiness.</p>
        </div>
      </div>
      <div className="d-sec">
        <h4>Contact</h4>
        <div className="d-links">
          <a className="btn g" href="https://www.linkedin.com/in/rvimalkumar" target="_blank" rel="noopener">
            LinkedIn ↗
          </a>
          <a className="btn g" href={`mailto:${EMAIL.vimal}`}>
            Email
          </a>
        </div>
      </div>
    </>
  );
}

function SwethaProfile() {
  return (
    <>
      <div className="d-head">
        <div className="d-photo">
          <div className="mono">SR</div>
          <img src="/team/swetha-ranganathan.jpg" alt="" />
        </div>
        <div>
          <h3>Swetha Ranganathan</h3>
          <div className="role">Co-founder · Chartered Accountant</div>
        </div>
      </div>
      <div className="d-sec">
        <h4>In short</h4>
        <div>
          <p>
            More than ten years of hands-on work in corporate finance, indirect tax, financial strategy and due
            diligence, for startups, scale-ups and large companies. She runs every engagement day to day.
          </p>
        </div>
      </div>
      <div className="d-sec">
        <h4>Background</h4>
        <div>
          <p>
            Her career runs through Tata Consulting Engineers, BDO India, MGB Advisors, HNA &amp; Co LLP and K.S.
            Palanisamy &amp; Co.
          </p>
          <p>
            She has worked across infrastructure, real estate, healthcare, education and D2C, which gives her a wide view
            of contract and financial risk across different business models.
          </p>
        </div>
      </div>
      <div className="d-sec">
        <h4>Record</h4>
        <ul>
          <li><span>Prime Bottomline Advisory</span><span>Co-founder</span></li>
          <li><span>Tata Consulting Engineers</span><span>Senior Manager, Finance</span></li>
          <li><span>BDO India</span><span>Senior Associate, Deal Advisory</span></li>
          <li><span>MGB Advisors</span><span>Associate</span></li>
          <li><span>HNA &amp; Co LLP</span><span>Senior Executive</span></li>
          <li><span>K.S. Palanisamy &amp; Co</span><span>Senior Executive</span></li>
        </ul>
      </div>
      <div className="d-sec">
        <h4>Credentials</h4>
        <ul>
          <li><span>Chartered Accountant</span><span>ICAI, 2016</span></li>
          <li><span>DPDP Act Compliance &amp; Audit</span><span>ICAI, 2026</span></li>
          <li><span>AI for CAs (AICA Level 1)</span><span>ICAI, 2026</span></li>
          <li><span>Ind AS</span><span>ICAI, 2024</span></li>
          <li><span>GST</span><span>ICAI, 2017</span></li>
        </ul>
      </div>
      <div className="d-sec">
        <h4>Leads on</h4>
        <div>
          <p>
            Controllership and the monthly close, debt and lender paperwork, tax and compliance, and financial due
            diligence. She also manages our panel of professionals and reviews their work before it reaches you.
          </p>
        </div>
      </div>
      <div className="d-sec">
        <h4>Contact</h4>
        <div className="d-links">
          <a className="btn g" href="https://www.linkedin.com/in/swetharanganathan2" target="_blank" rel="noopener">
            LinkedIn ↗
          </a>
          <a className="btn g" href={`mailto:${EMAIL.swetha}`}>
            Email
          </a>
        </div>
      </div>
    </>
  );
}

export default function TeamPage() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Person | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // nav colour, parallax, reveal-on-scroll and the count-up numbers (same behaviour as the design file)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const nav = el.querySelector<HTMLElement>(".pt-nav")!;
    const hero = el.querySelector<HTMLElement>(".hero")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pars = Array.from(el.querySelectorAll<HTMLElement>("[data-par]"));
    const onScroll = () => {
      nav.classList.toggle("solid", scrollY > hero.offsetHeight - 90);
      if (!reduce && scrollY < hero.offsetHeight)
        pars.forEach((p) => (p.style.transform = `translateY(${scrollY * Number(p.dataset.par)}px)`));
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    el.querySelectorAll(".rv").forEach((n) => io.observe(n));

    const cio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          cio.unobserve(e.target);
          const n = e.target as HTMLElement;
          const end = Number(n.dataset.count);
          const suffix = end === 23 ? "+" : "";
          if (reduce) {
            n.textContent = end + suffix;
            return;
          }
          const t0 = performance.now();
          const step = (t: number) => {
            const p = Math.min((t - t0) / 1400, 1);
            n.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : "");
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }),
      { threshold: 0.5 }
    );
    el.querySelectorAll("[data-count]").forEach((n) => cio.observe(n));

    return () => {
      removeEventListener("scroll", onScroll);
      io.disconnect();
      cio.disconnect();
    };
  }, []);

  // profile drawer
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      if (drawerRef.current) drawerRef.current.scrollTop = 0;
      closeRef.current?.focus();
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const openD = (who: Person, from: HTMLElement) => {
    lastFocus.current = from;
    setOpen(who);
  };
  const closeD = () => {
    setOpen(null);
    lastFocus.current?.focus();
  };
  const cardProps = (who: Person) => ({
    tabIndex: 0,
    "data-open": who,
    onClick: (e: React.MouseEvent<HTMLDivElement>) => openD(who, e.currentTarget),
    onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openD(who, e.currentTarget);
      }
    }
  });

  return (
    <div className={open ? "pt d-open" : "pt"} ref={root}>
      <nav className="pt-nav">
        <div className="wrap in">
          <a href="/" aria-label="Prime Bottomline Advisory home">
            <span className="lg-dark logo">
              <AdvisoryLogo onDark />
            </span>
            <span className="lg-light logo">
              <AdvisoryLogo />
            </span>
          </a>
          <ul>
            <li>
              <a href="/#founders">Founders</a>
            </li>
            <li>
              <a href="/#business">Established businesses</a>
            </li>
            <li>
              <a href="#team" className="act">
                People
              </a>
            </li>
            <li>
              <a href="#enquiries">Enquiries</a>
            </li>
          </ul>
          <a className="btn" href={CALENDLY.business} target="_blank" rel="noopener">
            Book a call
          </a>
        </div>
      </nav>

      <header className="hero" data-section="team-hero">
        <div className="grid-lines" data-par="0.15"></div>
        <svg className="zig" data-par="0.35" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 80 H360 L392 36 L430 72 L466 36 L500 80 H1160" fill="none" stroke="#A8915F" strokeWidth="2" opacity=".55" />
          <path d="M1160 80 H1440" fill="none" stroke="#F5EFE3" strokeWidth="2" opacity=".25" />
        </svg>
        <div className="wrap">
          <p className="eyebrow rv">The people behind the advisory</p>
          <h1 className="rv d1">
            Judgement you can put <span>your name</span> to.
          </h1>
          <div className="hero-foot rv d2">
            <p>At Prime Bottomline Advisory, that&apos;s two senior people, and both of them work on your account.</p>
            <div className="scroll-cue">
              <i></i>Meet them
            </div>
          </div>
        </div>
      </header>

      <section className="team" id="team" data-section="team-people">
        <div className="wrap">
          <div className="team-head">
            <div>
              <p className="eyebrow dark rv">Leadership</p>
              <h2 className="rv d1">Two people. One view of your business.</h2>
            </div>
            <p className="rv d2">
              An operator who has built and run businesses, and a Chartered Accountant who has spent a decade inside the
              books of other people&apos;s. Hover over a profile to read a summary, or open it for the full record.
            </p>
          </div>

          <div className="split rv d2">
            <div className="card" {...cardProps("vimal")}>
              <div className="mono">VK</div>
              <img src="/team/vimal-kumar.jpg" alt="Vimal Kumar" />
              <div className="shade"></div>
              <div className="num">01</div>
              <div className="body">
                <h3>Vimal Kumar</h3>
                <div className="role">Founder · IIM Calcutta</div>
                <div className="more">
                  <p>
                    Thirteen years in product, growth and operations at Star TV, Hotstar, ByteDance and Arré Voice.
                    Founder of two startups. Leads financial models, deal structure and investor relationships.
                  </p>
                  <span className="open">Full profile →</span>
                </div>
              </div>
            </div>
            <div className="card" {...cardProps("swetha")}>
              <div className="mono">SR</div>
              <img src="/team/swetha-ranganathan.jpg" alt="Swetha Ranganathan" />
              <div className="shade"></div>
              <div className="num">02</div>
              <div className="body">
                <h3>Swetha Ranganathan</h3>
                <div className="role">Co-founder · Chartered Accountant</div>
                <div className="more">
                  <p>
                    Ten years in corporate finance, indirect tax and due diligence at BDO India, Tata Consulting
                    Engineers and MGB Advisors, among others. Runs controllership, compliance and every engagement day to
                    day.
                  </p>
                  <span className="open">Full profile →</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ledger" data-section="team-experience">
        <div className="wrap">
          <p className="eyebrow rv">Where the experience comes from</p>
          <h2 className="rv d1">
            Large companies, established audit and advisory firms, and businesses we built ourselves.
          </h2>
          <div className="stats rv d2">
            <div>
              <b data-count="23">0</b>
              <span>years of combined experience</span>
            </div>
            <div>
              <b data-count="9">0</b>
              <span>organisations worked at, before PBA</span>
            </div>
            <div>
              <b data-count="2">0</b>
              <span>businesses founded and run</span>
            </div>
            <div>
              <b data-count="5">0</b>
              <span>sectors advised on</span>
            </div>
          </div>
        </div>
      </section>

      <section className="enq" id="enquiries" data-section="team-enquiries">
        <div className="wrap enq-grid">
          <div>
            <p className="eyebrow rv">Confidential enquiries</p>
            <h2 className="rv d1">Start with thirty minutes.</h2>
          </div>
          <div className="rv d2">
            <p>
              Tell us where the business is and what&apos;s keeping you up. We&apos;ll tell you honestly whether we&apos;re
              the right people for it.
            </p>
            <a className="btn" href={CALENDLY.business} target="_blank" rel="noopener">
              Book a call <span className="arr">→</span>
            </a>
            <div className="contacts">
              <a href={`mailto:${EMAIL.swetha}`}>
                <span>{EMAIL.swetha}</span>
                <small>Engagements</small>
              </a>
              <a href={`mailto:${EMAIL.vimal}`}>
                <span>{EMAIL.vimal}</span>
                <small>Founder</small>
              </a>
            </div>
          </div>
        </div>
        <footer className="pt-foot">
          <div className="wrap">
            <a href="/" className="logo" aria-label="Prime Bottomline Advisory home">
              <AdvisoryLogo onDark />
            </a>
            <span>Coimbatore · Bengaluru</span>
            <span>An advisory arm of Prime Bottomline Ventures LLP</span>
            <a href="/privacy">Privacy and cookies</a>
          </div>
        </footer>
      </section>

      <div className="drawer-bg" onClick={closeD}></div>
      <aside className="drawer" ref={drawerRef} role="dialog" aria-modal="true" aria-label="Profile" aria-hidden={!open}>
        <div className="d-top">
          <span className="eyebrow dark">{open === "swetha" ? "02 — Co-founder" : "01 — Founder"}</span>
          <button className="d-close" ref={closeRef} aria-label="Close" onClick={closeD}>
            ×
          </button>
        </div>
        <div className="d-body">{open === "vimal" ? <VimalProfile /> : open === "swetha" ? <SwethaProfile /> : null}</div>
      </aside>
    </div>
  );
}
