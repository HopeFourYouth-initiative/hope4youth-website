"use client";

import { useRef, type ElementType } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Splits "some *emphasised* text" into words, tracking which are inside *asterisks*. */
export function parseWords(text: string) {
  let em = false;
  return text.split(/\s+/).map((raw) => {
    let word = raw;
    if (word.startsWith("*")) {
      em = true;
      word = word.slice(1);
    }
    const isEm = em;
    if (word.endsWith("*")) {
      em = false;
      word = word.slice(0, -1);
    }
    return { word, em: isEm };
  });
}

/**
 * Animated headline. Each word rises out of a mask.
 * - Wrap words in *asterisks* to render them in italic accent style.
 * - `mode="scroll"` plays when scrolled into view; `mode="load"` plays immediately.
 * - `mode="scrub"` ties each word's opacity to the scroll position (reading effect).
 * Screen readers get the plain sentence via aria-label.
 */
export function SplitWords({
  text,
  as,
  className,
  emClassName = "em text-coral-deep",
  mode = "scroll",
  delay = 0,
  each = 0.05,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  emClassName?: string;
  mode?: "scroll" | "load" | "scrub";
  delay?: number;
  each?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag: ElementType = as ?? "h2";
  const words = parseWords(text);
  const plain = words.map((w) => w.word).join(" ");

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const targets = el.querySelectorAll(".word");
        if (mode === "scrub") {
          gsap.fromTo(
            targets,
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.4,
              scrollTrigger: {
                trigger: el,
                start: "top 82%",
                end: "bottom 48%",
                scrub: 0.4,
              },
            },
          );
          return;
        }
        gsap.from(targets, {
          yPercent: 118,
          rotate: 5,
          duration: 1.25,
          ease: "expo.out",
          stagger: each,
          delay,
          scrollTrigger:
            mode === "scroll"
              ? { trigger: el, start: "top 88%", once: true }
              : undefined,
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} aria-label={plain}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className={mode === "scrub" ? "inline-block" : "word-mask"}>
            <span className={`word ${w.em ? emClassName : ""}`}>{w.word}</span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
