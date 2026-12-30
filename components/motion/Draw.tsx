"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Draws SVG lines as they scroll into view — the "connecting thread" motif.
 *
 * Put an <svg> inside. Any path with the `data-draw` attribute is drawn in.
 * Those paths need: pathLength={1} strokeDasharray="1 2"
 * Elements with `data-pop` scale in afterwards (used for dots/nodes).
 * - `scrub` ties the drawing to scroll position instead of playing once.
 */
export function Draw({
  children,
  className,
  scrub = false,
  start = "top 80%",
  end = "bottom 55%",
  each = 0.14,
  duration = 1.8,
}: {
  children: ReactNode;
  className?: string;
  scrub?: boolean;
  start?: string;
  end?: string;
  each?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const paths = el.querySelectorAll("[data-draw]");
        const pops = el.querySelectorAll("[data-pop]");
        const tl = gsap.timeline({
          scrollTrigger: scrub
            ? { trigger: el, start, end, scrub: 0.6 }
            : { trigger: el, start, once: true },
        });
        tl.fromTo(
          paths,
          { strokeDashoffset: 1.002 },
          {
            strokeDashoffset: 0,
            duration,
            ease: scrub ? "none" : "expo.inOut",
            stagger: each,
          },
        );
        if (pops.length) {
          tl.from(
            pops,
            {
              scale: 0,
              autoAlpha: 0,
              transformOrigin: "50% 50%",
              duration: 0.7,
              ease: "back.out(2.2)",
              stagger: 0.06,
            },
            scrub ? ">-0.3" : "-=1.1",
          );
        }
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
