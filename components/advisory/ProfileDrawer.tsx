"use client";

import { useEffect, useRef } from "react";
import { TEAM_EMAIL as EMAIL } from "@/lib/team";

// The slide-in profile panel. Used on /team (opened from a card) and on article pages (opened from the author card).
// Styles: app/team/team.css, scoped under .pt, which the wrapper below provides.

export type Person = "vimal" | "swetha";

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


export default function ProfileDrawer({ open, onClose }: { open: Person | null; onClose: () => void }) {
  const drawerRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose; // the parent may pass a new function every render; keep the effect below from re-running

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      if (drawerRef.current) drawerRef.current.scrollTop = 0;
      closeRef.current?.focus();
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className={open ? "pt pt-drawer d-open" : "pt pt-drawer"}>
      <div className="drawer-bg" onClick={onClose}></div>
      <aside className="drawer" ref={drawerRef} role="dialog" aria-modal="true" aria-label="Profile" aria-hidden={!open}>
        <div className="d-top">
          <span className="eyebrow dark">{open === "swetha" ? "02 — Co-founder" : "01 — Founder"}</span>
          <button className="d-close" ref={closeRef} aria-label="Close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="d-body">{open === "vimal" ? <VimalProfile /> : open === "swetha" ? <SwethaProfile /> : null}</div>
      </aside>
    </div>
  );
}
