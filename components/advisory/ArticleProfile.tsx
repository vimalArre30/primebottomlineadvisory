"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ProfileDrawer, { type Person } from "./ProfileDrawer";

// Lets the author name and "Full profile" link on an article open the person's profile panel right on the page,
// instead of sending the reader to /team. The links keep href="/team#key" as a fallback (no JavaScript, new tab).
export default function ArticleProfile() {
  const [open, setOpen] = useState<Person | null>(null);
  const from = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest<HTMLElement>("a[data-profile]");
      const who = a?.dataset.profile;
      if (!a || (who !== "vimal" && who !== "swetha")) return;
      e.preventDefault();
      from.current = a;
      setOpen(who);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = useCallback(() => {
    setOpen(null);
    from.current?.focus();
  }, []);

  return <ProfileDrawer open={open} onClose={close} />;
}
