"use client";

import { useEffect } from "react";

/**
 * Smooth in-page jumps for links like <a href="#anshika-aindala">:
 * scrolls to the card (respecting reduced motion), updates the address bar,
 * moves keyboard focus to the card, and briefly highlights it.
 * Without JavaScript the links still work as normal anchors.
 */
export function AnchorHighlight({ selector = "a[data-jump]" }: { selector?: string }) {
  useEffect(() => {
    const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const highlight = (el: HTMLElement) => {
      el.classList.remove("is-arrived");
      // restart the animation
      void el.offsetWidth;
      el.classList.add("is-arrived");
      window.setTimeout(() => el.classList.remove("is-arrived"), 1800);
    };

    const go = (id: string, push: boolean) => {
      const el = document.getElementById(id);
      if (!el) return false;
      el.scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "start" });
      if (push) history.pushState(null, "", `#${id}`);
      el.focus({ preventScroll: true });
      highlight(el);
      return true;
    };

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>(selector);
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const id = decodeURIComponent(a.hash.slice(1));
      if (id && go(id, true)) e.preventDefault();
    };

    const onHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (id) go(id, false);
    };

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onHash);
    // arriving from another page with a hash
    if (location.hash) window.setTimeout(onHash, 400);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onHash);
    };
  }, [selector]);

  return null;
}
