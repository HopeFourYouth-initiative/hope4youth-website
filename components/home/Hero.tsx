"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { organization } from "@/content/pages";
import { site } from "@/content/site";
import { parseWords } from "@/components/motion/SplitWords";
import { Button, FormButton } from "@/components/Button";

/**
 * HOMEPAGE HERO — animated headline, intro and the two main buttons.
 * The thread graphic now lives in its own section right below
 * ("Change Doesn’t Happen Alone", components/home/Together.tsx).
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const words = parseWords(organization.heroHeadline);
  const plain = words.map((w) => w.word).join(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // ---- Opening sequence ----
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(".hero-blob", { scale: 0, duration: 1.8, stagger: 0.15, ease: "expo.out" }, 0)
          .from(".hero-word", { yPercent: 120, rotate: 6, duration: 1.4, stagger: 0.07 }, 0.15)
          .from(".hero-fade", { y: 28, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 0.9);

        // ---- Scroll-linked depth: layers drift apart at different speeds ----
        const scrub = { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.to(".hero-copy", { y: -70, ease: "none", scrollTrigger: scrub });
        gsap.to(".hero-blob-a", { y: 220, ease: "none", scrollTrigger: scrub });
        gsap.to(".hero-blob-b", { y: -140, ease: "none", scrollTrigger: scrub });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative overflow-hidden pb-12 pt-28 md:pb-6 md:pt-40">
      {/* background color fields */}
      <div aria-hidden="true" className="hero-blob hero-blob-a absolute -right-[10vw] top-[6vw] h-[38vw] w-[38vw] rounded-full bg-yellow/70" />
      <div aria-hidden="true" className="hero-blob hero-blob-b absolute -left-[14vw] bottom-[4vw] h-[30vw] w-[30vw] rounded-full bg-periwinkle/45" />

      <div className="hero-copy wrap relative z-10">
        <p className="hero-fade eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-soft">
          <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
          {site.descriptor}
          <span aria-hidden="true">/</span>
          Cumming, Georgia
        </p>

        <h1
          aria-label={plain}
          className="display mt-6 max-w-[13.5ch] text-[clamp(2.9rem,9.2vw,9.25rem)]"
        >
          {words.map((w, i) => (
            <span key={i} aria-hidden="true">
              <span className="word-mask">
                <span className={`word hero-word ${w.em ? "em text-coral-deep" : ""}`}>{w.word}</span>
              </span>
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>

        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12">
          <p className="hero-fade max-w-[46ch] text-[clamp(1.0625rem,1.45vw,1.3rem)] leading-relaxed md:col-span-5 md:col-start-8">
            {organization.heroIntro}
          </p>
          <div className="hero-fade flex flex-wrap gap-3 md:col-span-5 md:col-start-8">
            <FormButton form="partner" />
            <Button href="/programs/" variant="outline">
              Explore our programs
            </Button>
          </div>
        </div>
      </div>

      <div className="wrap relative z-10 hidden items-center justify-between pb-4 pt-16 md:flex">
        <p className="hero-fade eyebrow flex items-center gap-3 text-ink-soft">
          <span className="relative block h-9 w-[1.5px] overflow-hidden bg-ink/20" aria-hidden="true">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-ink" style={{ animation: "scroll-hint 2.2s cubic-bezier(0.16,1,0.3,1) infinite" }} />
          </span>
          Scroll to follow the thread
        </p>
      </div>
      <style>{`@keyframes scroll-hint { 0% { transform: translateY(-100%);} 100% { transform: translateY(200%);} }`}</style>
    </section>
  );
}
