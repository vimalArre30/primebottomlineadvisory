"use client";

import { useEffect, useRef, useState } from "react";
import AdvisoryFooter from "./AdvisoryFooter";
import AdvisoryHeader from "./AdvisoryHeader";
import useColourInView from "./useColourInView";
import { CALENDLY } from "@/lib/advisory-config";
import { TEAM, TEAM_EMAIL as EMAIL } from "@/lib/team";
import ProfileDrawer, { type Person } from "./ProfileDrawer";

// /team — "Who you work with". Ported from the approved design (PBA Team Page B Mandate V1).
// Styles: app/team/team.css (scoped under .pt). Photos: public/team/.

export default function TeamPage() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Person | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  useColourInView(root);

  // parallax, reveal-on-scroll and the count-up numbers (same behaviour as the design file)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const hero = el.querySelector<HTMLElement>(".hero")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pars = Array.from(el.querySelectorAll<HTMLElement>("[data-par]"));
    const onScroll = () => {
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

  // /team#vimal or /team#swetha (e.g. from an article's author card) opens that profile
  useEffect(() => {
    const who = location.hash.slice(1);
    if (who === "vimal" || who === "swetha") {
      lastFocus.current = null;
      setOpen(who);
    }
  }, []);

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
    <>
      <div className={open ? "pt d-open" : "pt"} ref={root}>
        {/* Same top bar as the rest of the site */}
        <div className="pba standalone pt-head">
          <AdvisoryHeader base="/" bookHref="#enquiries" />
        </div>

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
                <img src={TEAM.vimal.photo} alt={TEAM.vimal.name} />
                <div className="shade"></div>
                <div className="num">01</div>
                <div className="body">
                  <h3>Vimal Kumar</h3>
                  <div className="role">Founder · IIM Calcutta</div>
                  <div className="more">
                    <p>{TEAM.vimal.summary}</p>
                    <span className="open">Full profile →</span>
                  </div>
                </div>
              </div>
              <div className="card" {...cardProps("swetha")}>
                <div className="mono">SR</div>
                <img src={TEAM.swetha.photo} alt={TEAM.swetha.name} />
                <div className="shade"></div>
                <div className="num">02</div>
                <div className="body">
                  <h3>Swetha Ranganathan</h3>
                  <div className="role">Co-founder · Chartered Accountant</div>
                  <div className="more">
                    <p>{TEAM.swetha.summary}</p>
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
        </section>

        <ProfileDrawer open={open} onClose={closeD} />
      </div>
      {/* Same footer as the rest of the site, outside .pt so the Team styles don't change it */}
      <div className="pba standalone">
        <AdvisoryFooter standalone />
      </div>
    </>
  );
}
