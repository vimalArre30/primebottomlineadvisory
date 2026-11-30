import { useEffect, type RefObject } from "react";

// Team cards on phones and tablets have no hover, so a portrait turns to colour while the whole
// photo and the name are on screen, and back to black and white once either scrolls out.
// Sets data-lit on the card; app/team/team.css does the colour change.
export default function useColourInView(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const cards = Array.from(root.current?.querySelectorAll<HTMLElement>(".card") ?? []);
    const slack = 8; // px, so a photo tucked just under the header still counts
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = root.current?.querySelector(".pt-head")?.getBoundingClientRect().bottom ?? 0;
      const bottom = window.innerHeight;
      for (const card of cards) {
        const photo = card.querySelector("img")?.getBoundingClientRect();
        const name = card.querySelector("h3")?.getBoundingClientRect();
        if (!photo || !name) continue;
        const fits = name.bottom - photo.top <= bottom - top;
        const lit = fits
          ? photo.top >= top - slack && name.bottom <= bottom + slack
          : // Short screens (a phone on its side) can't show both at once: light the card that fills the view.
            photo.top <= top + slack && name.bottom >= bottom - slack;
        card.toggleAttribute("data-lit", lit);
      }
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("load", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("load", queue);
    };
  }, [root]);
}
