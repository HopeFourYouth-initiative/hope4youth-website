import type { ReactNode } from "react";
import type { BrandColor } from "@/content/programs";
import { SplitWords } from "./motion/SplitWords";
import { Reveal } from "./motion/Reveal";
import { Draw } from "./motion/Draw";
import { colorVar } from "@/lib/utils";

/**
 * The top section used on every inner page: small label, big animated title,
 * an intro paragraph, and a thread that draws itself across the page.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  color = "coral",
  children,
}: {
  eyebrow: string;
  title: string; // wrap words in *asterisks* for italic emphasis
  intro?: string;
  color?: BrandColor;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-48">
      {/* soft color field */}
      <div
        aria-hidden="true"
        className="absolute -right-[12vw] -top-[18vw] h-[46vw] w-[46vw] rounded-full opacity-60"
        style={{ background: colorVar(color) }}
      />
      <Draw className="pointer-events-none absolute inset-x-0 bottom-0 top-24" start="top 100%" duration={2.6}>
        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="h-full w-full" fill="none" aria-hidden="true">
          <path
            data-draw
            pathLength={1}
            strokeDasharray="1 2"
            d="M1500 60 C 1180 40, 1240 330, 960 360 S 620 520, 380 500 S 80 560, -40 590"
            stroke="var(--color-ink)"
            strokeOpacity="0.3"
            strokeWidth="1.75"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </Draw>

      <div className="wrap relative">
        <Reveal variant="fade" className="eyebrow flex items-center gap-3 text-ink-soft">
          <span className="h-2 w-2 rounded-full bg-ink" aria-hidden="true" />
          {eyebrow}
        </Reveal>
        <SplitWords
          as="h1"
          mode="load"
          delay={0.15}
          text={title}
          className={
            title.length > 44
              ? "display mt-6 max-w-[22ch] text-[clamp(2.25rem,5.6vw,5.5rem)]"
              : "display mt-6 max-w-[16ch] text-[clamp(2.75rem,8vw,7.75rem)]"
          }
        />
        {intro && (
          <Reveal delay={0.5} className="mt-8 max-w-[58ch] text-[clamp(1.0625rem,1.5vw,1.3125rem)] leading-relaxed md:ml-[16.666%] md:mt-12">
            <p>{intro}</p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.65} className="mt-8 md:ml-[16.666%]">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
