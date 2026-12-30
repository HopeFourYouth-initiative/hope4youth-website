"use client";

import { useRef, type ElementType, type HTMLAttributes, type ReactNode } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

type Variant = "up" | "fade" | "left" | "right" | "clip" | "line" | "scale";

const FROM: Record<Variant, gsap.TweenVars> = {
  up: { y: 56, autoAlpha: 0 },
  fade: { autoAlpha: 0 },
  left: { x: -64, autoAlpha: 0 },
  right: { x: 64, autoAlpha: 0 },
  clip: { clipPath: "inset(0% 0% 100% 0%)", y: 40 },
  line: { scaleX: 0, transformOrigin: "left center" },
  scale: { scale: 0.86, autoAlpha: 0 },
};

/**
 * Reveals its content when it scrolls into view.
 * - `variant` picks the style of reveal (so sections don't all move the same way).
 * - `stagger` is an optional CSS selector: matching children animate one after another.
 * Content stays fully visible if JavaScript is off or reduced motion is requested.
 */
export function Reveal({
  children,
  className,
  as,
  variant = "up",
  delay = 0,
  stagger,
  each = 0.09,
  start = "top 86%",
  duration = 1.1,
  ...rest
}: Omit<HTMLAttributes<HTMLElement>, "children"> & {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  variant?: Variant;
  delay?: number;
  stagger?: string;
  each?: number;
  start?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag: ElementType = as ?? "div";

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const targets = stagger ? el.querySelectorAll(stagger) : el;
        gsap.from(targets, {
          ...FROM[variant],
          duration,
          delay,
          ease: "expo.out",
          stagger: stagger ? each : 0,
          scrollTrigger: { trigger: el, start, once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
