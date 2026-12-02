"use client";

import { useEffect, useRef, useState } from "react";

// Header menu for screens 1000px and below, where the desktop links are hidden.
// A button + panel rather than <details>: AnalyticsEvents counts every <details> opened as faq_open.
export default function MobileMenu({ base, standalone, fundSite }: { base: string; standalone: boolean; fundSite: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      root.current?.querySelector("button")?.focus();
    };
    const onOutside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    // Rotating or widening past the breakpoint hides the menu, so reset it.
    const wide = window.matchMedia("(min-width: 1001px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <div className="mnav" ref={root}>
      <button
        type="button"
        className="mnav-t"
        aria-expanded={open}
        aria-controls="mnav-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        <span className="mnav-i" aria-hidden="true" />
      </button>
      {/* Hidden rather than removed, so click tracking can still read the tapped link. */}
      <div
        id="mnav-panel"
        className="mnav-panel"
        hidden={!open}
        onClick={(e) => (e.target as Element).closest("a") && setOpen(false)}
      >
        <div className="mnav-h">Customers</div>
        <a href={`${base}#founders`}>Founders</a>
        <a href={`${base}#business`}>Established businesses</a>
        <div className="mnav-h">Offerings</div>
        <a href="/services/virtual-cfo">Virtual CFO</a>
        <div className="mnav-sep" />
        <a href={`${base}#scope`}>Scope</a>
        <a href="/team">Team</a>
        <a href="/articles">Articles</a>
        {standalone ? (
          <a href={fundSite} target="_blank" rel="noopener">
            Ventures ↗
          </a>
        ) : null}
      </div>
    </div>
  );
}
