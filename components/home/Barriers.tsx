"use client";

import { useRef } from "react";
import { gsap, useGSAP, DESKTOP_MOTION_OK, MOBILE_MOTION_OK } from "@/lib/gsap";
import { organization } from "@/content/pages";
import { pad } from "@/lib/utils";

const COLORS = [
  "var(--color-coral)",
  "var(--color-periwinkle)",
  "var(--color-pink)",
  "var(--color-teal)",
  "var(--color-yellow)",
];

// The "gap line": a line broken by five gaps, one per barrier (1200 x 150 canvas)
const GAP_X = [200, 400, 600, 800, 1000];
const HALF = 34;
const BASE = 104;

/**
 * BARRIERS CHAPTER
 * On desktop the section pins in place while each barrier is named in turn.
 * A line with five gaps runs along the bottom; at the end, every gap is bridged.
 * On phones (or with reduced motion) everything is simply shown, no pinning.
 */
export function Barriers() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // ---- Desktop: pinned, scroll-controlled sequence ----
      mm.add(DESKTOP_MOTION_OK, () => {
        const words = gsap.utils.toArray<HTMLElement>(".barrier");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".barriers-pin",
            start: "top top",
            end: "+=2600",
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
          },
        });

        gsap.set(words, { opacity: 0.2 });
        gsap.set(".bridge", { strokeDashoffset: 1.002 });
        gsap.set(".bridge-copy", { autoAlpha: 0, y: 30 });
        gsap.set(".gap-mark", { opacity: 0.35 });

        words.forEach((word, i) => {
          tl.to(word, { opacity: 1, x: 28, color: COLORS[i], duration: 1, ease: "power2.out" }, i)
            .to(`.gap-mark-${i}`, { opacity: 1, scale: 1.5, transformOrigin: "50% 50%", duration: 0.6 }, i)
            .to(`.gap-edge-${i}`, { stroke: COLORS[i], duration: 0.6 }, i);
          if (i > 0) {
            tl.to(words[i - 1], { opacity: 0.45, x: 0, duration: 1, ease: "power2.out" }, i);
          }
        });

        // Resolution: every gap is bridged
        const end = words.length;
        tl.to(words, { opacity: 1, x: 0, duration: 0.8 }, end)
          .to(".bridge", { strokeDashoffset: 0, duration: 1.2, stagger: 0.14, ease: "power2.inOut" }, end)
          .to(".bridge-copy", { autoAlpha: 1, y: 0, duration: 1 }, end + 0.4)
          .to({}, { duration: 0.8 });
      });

      // ---- Phones: light reveal, no pinning ----
      mm.add(MOBILE_MOTION_OK, () => {
        gsap.from(".barrier", {
          x: -40,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ".barrier-list", start: "top 80%", once: true },
        });
        gsap.fromTo(
          ".bridge",
          { strokeDashoffset: 1.002 },
          {
            strokeDashoffset: 0,
            duration: 1.2,
            stagger: 0.14,
            ease: "power2.inOut",
            scrollTrigger: { trigger: ".gap-line", start: "top 85%", once: true },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="on-dark relative bg-ink text-cream" aria-labelledby="barriers-title">
      <div className="barriers-pin flex min-h-svh flex-col justify-between overflow-hidden pb-10 pt-24 md:pt-28">
        <div className="wrap grid gap-x-6 gap-y-8 min-[900px]:grid-cols-12 min-[900px]:grid-rows-[auto_1fr]">
          <div className="min-[900px]:col-span-4">
            <p className="eyebrow flex items-center gap-3 text-cream/60">
              <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
              The gaps
            </p>
            <h2 id="barriers-title" className="serif mt-6 max-w-[14ch] text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.08]">
              {organization.barriersLead}
            </h2>
          </div>

          <ol className="barrier-list min-[900px]:col-span-8 min-[900px]:col-start-5 min-[900px]:row-span-2 min-[900px]:row-start-1">
            {organization.barriers.map((b, i) => (
              <li
                key={b}
                className="barrier flex items-baseline gap-4 border-b border-cream/15 py-[1.1vh] max-[899px]:text-[var(--c)] md:gap-6"
                style={{ ["--c" as string]: COLORS[i] }}
              >
                <span className="eyebrow w-7 flex-none text-cream/50">{pad(i + 1)}</span>
                <span className="display text-[clamp(1.9rem,min(6.2vw,10.5vh),6rem)]">
                  {b}
                </span>
              </li>
            ))}
          </ol>

          <p className="bridge-copy max-w-[40ch] text-[1.0625rem] leading-relaxed text-cream/85 min-[900px]:col-span-4 min-[900px]:row-start-2">
            {organization.purposeResponse}
          </p>
        </div>

        {/* The gap line */}
        <div className="gap-line mt-10 w-full">
          <svg viewBox="0 0 1200 150" className="h-auto w-full" fill="none" aria-hidden="true">
            {/* line segments between the gaps */}
            {[0, ...GAP_X.map((x) => x + HALF)].map((x1, i) => {
              const x2 = i < GAP_X.length ? GAP_X[i] - HALF : 1200;
              return <path key={i} d={`M${x1} ${BASE} H${x2}`} stroke="var(--color-cream)" strokeOpacity="0.55" strokeWidth="2" />;
            })}
            {GAP_X.map((x, i) => (
              <g key={x}>
                {/* edges of the gap */}
                <path className={`gap-edge-${i}`} d={`M${x - HALF} ${BASE - 9} v18 M${x + HALF} ${BASE - 9} v18`} stroke="var(--color-cream)" strokeWidth="2" strokeLinecap="round" />
                {/* the bridge */}
                <path
                  className="bridge"
                  pathLength={1}
                  strokeDasharray="1 2"
                  d={`M${x - HALF} ${BASE} C ${x - HALF} ${BASE - 78}, ${x + HALF} ${BASE - 78}, ${x + HALF} ${BASE}`}
                  stroke={COLORS[i]}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle className={`gap-mark gap-mark-${i}`} cx={x} cy={BASE + 30} r="4" fill={COLORS[i]} />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
