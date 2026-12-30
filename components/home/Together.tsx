"use client";

import { useRef } from "react";
import { gsap, useGSAP, DESKTOP_MOTION_OK, MOBILE_MOTION_OK } from "@/lib/gsap";
import { asset } from "@/lib/utils";

/**
 * "CHANGE DOESN'T HAPPEN ALONE" — the homepage motion graphic
 * -----------------------------------------------------------
 * Four threads, one per group. Young Advocates is the central thread
 * (Hope4Youth is youth-led). As the visitor scrolls, the other three threads
 * leave their own lanes, wrap around the central thread, and draw closer
 * until all four meet at one point — together.
 *
 * The wording uses "imagine" / "together": these groups are not presented
 * as existing partners.
 *
 * Desktop: the section pins and the drawing follows the scroll.
 * Phones: the threads run top-to-bottom and draw as the section scrolls past.
 * Reduced motion: the finished drawing is shown, nothing moves.
 */

type Thread = { label: string; color: string; lane: number; phase: number; width: number; central?: boolean };

// lane = offset from the centre line (desktop units); phase sets how it wraps around the centre
const THREADS: Thread[] = [
  { label: "Schools", color: "var(--color-teal)", lane: -215, phase: 0, width: 4 },
  { label: "Healthcare professionals", color: "var(--color-periwinkle)", lane: -110, phase: 2.1, width: 4 },
  { label: "Young advocates", color: "var(--color-coral)", lane: 0, phase: 0, width: 9, central: true },
  { label: "Community organizations", color: "var(--color-pink)", lane: 190, phase: 4.2, width: 4 },
];

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Sideways offset from the centre line at progress s (0 → 1) along the thread. */
function offsetAt(t: Thread, s: number, scale: number) {
  if (t.central) return Math.sin(s * Math.PI * 3) * 6 * (1 - s) * scale;
  const join = smooth(0.1, 0.42, s); // leaves its own lane
  const amp = 92 * (1 - smooth(0.36, 0.96, s)); // wraps less and less tightly
  const braid = amp * Math.sin(s * Math.PI * 7.2 + t.phase);
  return (t.lane * (1 - join) + braid * join) * scale;
}

/** Smooth SVG path through points (Catmull-Rom → cubic Bézier). */
function toPath(pts: [number, number][]) {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

const STEPS = 64;

function Drawing({ vertical }: { vertical: boolean }) {
  // Desktop canvas 1440 x 600, threads run left → right.
  // Phone canvas 360 x 620, threads run top → bottom.
  const W = vertical ? 360 : 1440;
  const H = vertical ? 620 : 600;
  const centre = vertical ? 180 : 300;
  const scale = vertical ? 0.66 : 1;
  const a = vertical ? 30 : 110; // start along the length
  const b = vertical ? 590 : 1330; // meeting point along the length
  const id = vertical ? "v" : "h";

  const point = (along: number, across: number): [number, number] => (vertical ? [across, along] : [along, across]);
  const paths = THREADS.map((t) => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= STEPS; i++) {
      const s = i / STEPS;
      pts.push(point(a + (b - a) * s, centre + offsetAt(t, s, scale)));
    }
    return toPath(pts);
  });
  const end = point(b, centre);

  return (
    <svg
      viewBox={vertical ? `0 10 ${W} ${H - 10}` : `0 52 ${W} 488`}
      className={
        vertical
          ? "together-v mx-auto block h-auto w-full max-w-[24rem] min-[900px]:hidden"
          : "together-h hidden h-auto max-h-[48svh] w-full min-[900px]:block"
      }
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {paths.map((d, i) => (
          <path key={i} id={`tg-${id}-${i}`} d={d} />
        ))}
      </defs>

      {THREADS.map((t, i) => (
        <g key={t.label}>
          {/* faint ink edge under each thread so pale colours stay visible on cream */}
          <path
            className="tg-line"
            d={paths[i]}
            pathLength={1}
            strokeDasharray="1 2"
            stroke="var(--color-ink)"
            strokeOpacity={0.16}
            strokeWidth={t.width * scale + 3}
            strokeLinecap="round"
          />
          <path
            className="tg-line"
            d={paths[i]}
            pathLength={1}
            strokeDasharray="1 2"
            stroke={t.color}
            strokeWidth={t.width * scale + (vertical ? 0.6 : 0)}
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* start of each thread: a node and (desktop) its label, shown from the start */}
      {THREADS.map((t) => {
        const [x, y] = point(a, centre + t.lane * scale);
        return (
          <g key={t.label} className="tg-start">
            <circle cx={x} cy={y} r={(t.central ? 9 : 6.5) * (vertical ? 0.85 : 1)} fill={t.color} stroke="var(--color-ink)" strokeWidth={1.75} />
            {!vertical && (
              <text
                x={x + 18}
                y={t.central ? y + 30 : y - 14}
                fontSize={t.central ? 15 : 13.5}
                fontWeight={t.central ? 600 : 400}
                fill="var(--color-ink)"
                style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.12em", textTransform: "uppercase" }}
              >
                {t.label}
                {t.central ? " · at the center" : ""}
              </text>
            )}
          </g>
        );
      })}

      {/* the meeting point */}
      <g className="tg-end" style={{ transformOrigin: `${end[0]}px ${end[1]}px` }}>
        <circle cx={end[0]} cy={end[1]} r={vertical ? 17 : 22} fill="var(--color-cream)" stroke="var(--color-ink)" strokeWidth={2} />
        <path
          transform={`translate(${end[0]} ${end[1] + 1}) scale(${vertical ? 0.62 : 0.8})`}
          d="M0 9 C -12 0, -13 -9, -6.5 -10.5 C -3 -11.3, -0.8 -9, 0 -6.5 C 0.8 -9, 3 -11.3, 6.5 -10.5 C 13 -9, 12 0, 0 9 Z"
          fill="var(--color-coral)"
        />
      </g>

      {/* small dots that travel the threads a few times once they have met */}
      {THREADS.map((t, i) => (
        <circle key={t.label} r={vertical ? 3 : 4} fill="var(--color-ink)" opacity="0" className="tg-dot">
          <animateMotion className={`tg-motion-${id}`} dur={`${5.5 + i * 0.6}s`} begin="indefinite" repeatCount="3" fill="remove">
            <mpath href={`#tg-${id}-${i}`} />
          </animateMotion>
          <animate className={`tg-motion-${id}`} attributeName="opacity" values="0;0.85;0.85;0" keyTimes="0;0.1;0.9;1" dur={`${5.5 + i * 0.6}s`} begin="indefinite" repeatCount="3" fill="remove" />
        </circle>
      ))}
    </svg>
  );
}

export function Together() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      let played = false;
      const playDots = (cls: string) => {
        if (played) return;
        played = true;
        el.querySelectorAll<SVGAnimationElement>(`.${cls}`).forEach((m) => {
          try {
            m.beginElement();
          } catch {
            /* SMIL not supported: dots stay hidden */
          }
        });
      };

      const mm = gsap.matchMedia();

      // Desktop: pin the section and draw the threads with the scroll
      mm.add(DESKTOP_MOTION_OK, () => {
        const lines = el.querySelectorAll(".together-h .tg-line");
        gsap.set(lines, { strokeDashoffset: 1.002 });
        gsap.set(".together-h .tg-end", { scale: 0, autoAlpha: 0 });
        gsap.set(".tg-closing", { autoAlpha: 0, y: 30 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=1500",
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            onLeave: () => playDots("tg-motion-h"),
          },
        });
        tl.to(lines, { strokeDashoffset: 0, duration: 1, ease: "power1.inOut" }, 0)
          .to(".together-h .tg-end", { scale: 1, autoAlpha: 1, duration: 0.12, ease: "back.out(2)" }, 0.9)
          .to(".tg-closing", { autoAlpha: 1, y: 0, duration: 0.18, ease: "power2.out" }, 0.94)
          .call(() => playDots("tg-motion-h"), [], 1.1)
          .to({}, { duration: 0.1 });
      });

      // Phones: draw top-to-bottom as the section scrolls past (no pinning)
      mm.add(MOBILE_MOTION_OK, () => {
        const lines = el.querySelectorAll(".together-v .tg-line");
        gsap.set(lines, { strokeDashoffset: 1.002 });
        gsap.set(".together-v .tg-end", { scale: 0, autoAlpha: 0 });
        gsap.set(".tg-closing", { autoAlpha: 0, y: 24 });
        const svg = el.querySelector(".together-v");
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: svg, start: "top 78%", end: "bottom 62%", scrub: 0.6 },
          })
          .to(lines, { strokeDashoffset: 0, duration: 1 }, 0)
          .to(".together-v .tg-end", { scale: 1, autoAlpha: 1, duration: 0.15, ease: "back.out(2)" }, 0.88);
        gsap.to(".tg-closing", {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: ".tg-closing", start: "top 88%", once: true, onEnter: () => playDots("tg-motion-v") },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative overflow-hidden bg-cream" aria-labelledby="together-title">
      <div className="wrap flex min-h-[100svh] flex-col justify-center gap-8 py-20 min-[900px]:gap-8 min-[900px]:py-24">
        <div className="grid gap-5 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
              Together
            </p>
            <h2 id="together-title" className="display mt-5 text-[clamp(2.4rem,5.6vw,5.25rem)]">
              Change Doesn’t Happen <em className="text-coral-deep">Alone</em>
            </h2>
          </div>
          <p className="max-w-[46ch] leading-relaxed md:col-span-5 md:pb-2">
            Imagine what becomes possible when schools, healthcare professionals, community organizations, and young
            advocates move together, with young people at the center.
          </p>
        </div>

        {/* Phone legend: which colour is which group */}
        <ul className="flex flex-wrap gap-x-5 gap-y-2 min-[900px]:hidden" aria-label="Each thread represents a group">
          {THREADS.map((t) => (
            <li key={t.label} className="eyebrow flex items-center gap-2 !text-[0.6875rem] text-ink">
              <span className="h-2.5 w-2.5 rounded-full border border-ink" style={{ background: t.color }} aria-hidden="true" />
              {t.label}
            </li>
          ))}
        </ul>

        <div className="relative">
          <Drawing vertical={false} />
          <Drawing vertical />
          {/* Screen-reader description of the drawing */}
          <p className="sr-only">
            An illustration of four threads — schools, healthcare professionals, community organizations, and young
            advocates at the center — that wind around each other and meet at a single point.
          </p>
        </div>

        <div className="tg-closing flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <p className="serif text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.15]">
            Every Voice Matters. <span className="italic text-coral-deep">Every Connection Creates Possibility.</span>
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/illustrations/connected-people.webp")}
            alt=""
            width={705}
            height={233}
            loading="lazy"
            decoding="async"
            className="h-auto w-full max-w-[20rem] flex-none md:max-w-[22rem]"
          />
        </div>
      </div>
    </section>
  );
}
