"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { audiences } from "@/content/audiences";
import { site } from "@/content/site";
import { Draw } from "./motion/Draw";
import { Reveal } from "./motion/Reveal";
import { asset, colorVar, cx, pad } from "@/lib/utils";

// Positions of the seven audience nodes around the Hope4Youth hub (520 x 520 canvas)
const SIZE = 520;
const CENTER = { x: 260, y: 260 };
const NODES = audiences.map((_, i) => {
  const angle = (-90 + (360 / audiences.length) * i) * (Math.PI / 180);
  const radius = i % 2 === 0 ? 205 : 170;
  return {
    x: Math.round(CENTER.x + Math.cos(angle) * radius),
    y: Math.round(CENTER.y + Math.sin(angle) * radius),
  };
});
const pct = (n: number) => `${(n / SIZE) * 100}%`;

/**
 * "Who we work with": the seven kinds of partner connected to Hope4Youth.
 * - Hovering (desktop), tapping (phones) or focusing a number shows that
 *   partner type's name, and lights up its thread.
 * - The list beside the diagram links to each partner page.
 * The name appears in a space that is always reserved, so nothing shifts.
 */
export function AudienceNetwork({ dark = false }: { dark?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null); // chosen by tap / click / keyboard
  const wrapRef = useRef<HTMLDivElement>(null);
  const line = dark ? "var(--color-cream)" : "var(--color-ink)";
  const shown = active ?? pinned;

  // Tapping anywhere else clears a pinned choice
  useEffect(() => {
    if (pinned === null) return;
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setPinned(null);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [pinned]);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
      <div ref={wrapRef} className="mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-none">
        <Draw className="relative aspect-square w-full" each={0.08} duration={1.4}>
          {/* threads (decorative) */}
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden="true">
            <circle cx={CENTER.x} cy={CENTER.y} r="205" stroke={line} strokeOpacity="0.14" strokeDasharray="2 8" />
            <circle cx={CENTER.x} cy={CENTER.y} r="120" stroke={line} strokeOpacity="0.1" />
            {NODES.map((n, i) => {
              const mx = (CENTER.x + n.x) / 2 + (n.y - CENTER.y) * 0.22;
              const my = (CENTER.y + n.y) / 2 - (n.x - CENTER.x) * 0.22;
              const on = shown === i;
              return (
                <path
                  key={i}
                  data-draw
                  pathLength={1}
                  strokeDasharray="1 2"
                  d={`M${CENTER.x} ${CENTER.y} Q ${mx} ${my} ${n.x} ${n.y}`}
                  stroke={on ? colorVar(audiences[i].color) : line}
                  strokeOpacity={on ? 1 : shown === null ? 0.55 : 0.2}
                  strokeWidth={on ? 5 : 1.75}
                  strokeLinecap="round"
                  style={{ transition: "stroke 0.4s, stroke-width 0.4s, stroke-opacity 0.4s" }}
                />
              );
            })}
          </svg>

          {/* centre: the official badge (on its own white circle) */}
          <div
            data-pop
            className="absolute grid place-items-center rounded-full"
            style={{ left: pct(CENTER.x - 64), top: pct(CENTER.y - 64), width: pct(128), height: pct(128) }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(site.logo.badge.src)}
              alt={site.logo.alt}
              width={site.logo.badge.width}
              height={site.logo.badge.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full"
            />
          </div>

          {/* numbered nodes: buttons that reveal the partner type */}
          {NODES.map((n, i) => {
            const a = audiences[i];
            const on = shown === i;
            return (
              <button
                key={a.slug}
                type="button"
                data-pop
                aria-pressed={pinned === i}
                aria-describedby="audience-caption"
                aria-label={`${pad(i + 1)}: ${a.title}`}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => setPinned((p) => (p === i ? null : i))}
                className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
                style={{ left: pct(n.x), top: pct(n.y), width: "clamp(2.75rem, 12%, 3.75rem)", height: "clamp(2.75rem, 12%, 3.75rem)" }}
              >
                <span
                  aria-hidden="true"
                  className={cx(
                    "grid h-full w-full place-items-center rounded-full font-mono text-[0.75rem] tracking-[0.08em] text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    on ? "scale-[1.18]" : "scale-90",
                  )}
                  style={{ background: colorVar(a.color), boxShadow: on ? `0 0 0 3px ${dark ? "var(--color-ink)" : "var(--color-cream)"}, 0 0 0 5px ${colorVar(a.color)}` : undefined }}
                >
                  {pad(i + 1)}
                </span>
              </button>
            );
          })}
        </Draw>

        {/* caption: always takes the same space, so nothing moves when it changes */}
        <p
          id="audience-caption"
          aria-live="polite"
          className={cx(
            "mt-5 flex min-h-[3.5rem] items-start justify-center gap-3 text-center",
            dark ? "text-cream" : "text-ink",
          )}
        >
          {shown === null ? (
            <span className={cx("eyebrow pt-1", dark ? "text-cream/60" : "text-ink-soft")}>
              Hover or tap a number to see who it represents
            </span>
          ) : (
            <span className="serif text-[clamp(1.15rem,1.8vw,1.45rem)] leading-tight">
              <span className="eyebrow mr-2 align-middle opacity-70">{pad(shown + 1)}</span>
              {audiences[shown].title}
            </span>
          )}
        </p>
      </div>

      {/* Links */}
      <Reveal
        as="ul"
        stagger="li"
        each={0.06}
        className={cx("lg:col-span-6 lg:col-start-7 border-t", dark ? "border-cream/25" : "border-ink/20")}
      >
        {audiences.map((a, i) => (
          <li key={a.slug} className={cx("border-b", dark ? "border-cream/25" : "border-ink/20")}>
            <Link
              href={`/for/${a.slug}/`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="group flex min-h-14 items-center gap-4 py-4 md:gap-6 md:py-5"
            >
              <span
                aria-hidden="true"
                className="grid h-8 w-8 flex-none place-items-center rounded-full font-mono text-[0.6875rem] text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-125"
                style={{ background: colorVar(a.color) }}
              >
                {pad(i + 1)}
              </span>
              <span className="serif flex-1 text-[clamp(1.2rem,2.1vw,1.7rem)] leading-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                {a.title}
              </span>
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                aria-hidden="true"
                className="flex-none -translate-x-2 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
              >
                <path d="M3 11h16M12 4l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </li>
        ))}
      </Reveal>
    </div>
  );
}
