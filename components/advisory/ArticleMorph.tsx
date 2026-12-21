"use client";

import { useEffect } from "react";

// Image "morph" between the article list and an article, without relying on browser view transitions.
// List page: remember where the clicked card's image was. Article page: animate the top image from there.
export const MORPH_KEY = "pba-art-morph";
const KEY = MORPH_KEY;

// Runs in the page HTML, right after the top image, so the image is hidden before the first paint.
// Without it the image shows in its final place for a moment and then jumps back to the card to start the animation.
export const HIDE_UNTIL_MORPH = `try{var f=JSON.parse(sessionStorage.getItem("${MORPH_KEY}")||"null"),i=document.querySelector(".art-hero img");if(f&&i&&f.href===location.pathname){i.style.opacity="0";setTimeout(function(){i.style.opacity=""},1800)}}catch(e){}`;

export function MorphFrom() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const card = (e.target as Element | null)?.closest<HTMLAnchorElement>("a.art-card");
      const img = card?.querySelector("img");
      if (!card || !img) return;
      const r = img.getBoundingClientRect();
      try {
        sessionStorage.setItem(KEY, JSON.stringify({ href: new URL(card.href).pathname, x: r.left, y: r.top, w: r.width, h: r.height }));
      } catch {
        /* storage blocked: just no animation */
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

export function MorphTo() {
  useEffect(() => {
    let from: { href: string; x: number; y: number; w: number; h: number } | null = null;
    try {
      from = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
      sessionStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    const img = document.querySelector<HTMLElement>(".art-hero img");
    const show = () => {
      if (img) img.style.opacity = ""; // notes with a video hero have no image to animate
    };
    if (!from || !img || img.dataset.wide || from.href !== location.pathname) return show(); // a wide image would stretch if morphed from the square card
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return show();
    const to = img.getBoundingClientRect();
    if (!to.width || !to.height) return show();
    const anim = img.animate(
      [
        { opacity: 1, transformOrigin: "top left", transform: `translate(${from.x - to.left}px, ${from.y - to.top}px) scale(${from.w / to.width}, ${from.h / to.height})` },
        { opacity: 1, transformOrigin: "top left", transform: "none" }
      ],
      { duration: 900, easing: "cubic-bezier(.45,.05,.15,1)" } // eases in as well as out, so it starts gently
    );
    show();
    img.style.position = "relative";
    img.style.zIndex = "5";
    anim.onfinish = anim.oncancel = () => {
      img.style.position = "";
      img.style.zIndex = "";
    };
  }, []);
  return null;
}
