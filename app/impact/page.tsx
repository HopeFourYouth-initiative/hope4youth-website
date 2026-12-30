import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { StatusPill } from "@/components/StatusPill";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { Draw } from "@/components/motion/Draw";
import { impact, organization } from "@/content/pages";
import { programs } from "@/content/programs";
import { colorVar } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "Hope4Youth’s goals, our milestones so far, where each program stands, and the research on why youth mental-health access matters.",
};

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Impact"
        title="An honest look at *where we are.*"
        intro={impact.intro}
        color="teal"
      />

      {/* Goals */}
      <section className="py-16 md:py-28" aria-label="Our goals">
        <div className="wrap">
          <p className="eyebrow flex items-center gap-3 text-ink-soft">
            <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
            Our goals
          </p>
          <SplitWords as="h2" text="Where we’re *aiming.*" className="display mt-6 text-[clamp(2.25rem,5.4vw,5.25rem)]" />
          <p className="mt-6 max-w-[52ch] text-sm text-ink-soft">These are future goals — not completed achievements.</p>

          <Reveal stagger=".goal" each={0.14} className="mt-14 grid gap-12 border-t border-ink/20 pt-12 md:mt-20 md:grid-cols-2 md:gap-16">
            {impact.goals.map((g) => (
              <div key={g.label} className="goal">
                <p className="flex flex-wrap items-end gap-x-5 gap-y-2">
                  <span className="display text-[clamp(5.5rem,13vw,11rem)] !leading-[0.8] text-coral-deep">{g.number}</span>
                  <span className="serif max-w-[14ch] pb-1 text-[clamp(1.4rem,2.4vw,2.1rem)] leading-tight">{g.label}</span>
                </p>
                <p className="mt-6 max-w-[46ch] leading-relaxed text-ink-soft">{g.detail}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Milestones */}
      <section className="border-t border-ink/15 py-24 md:py-32" aria-label="Milestones">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow flex items-center gap-3 text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-yellow" aria-hidden="true" />
              Milestones
            </p>
            <SplitWords as="h2" text="Our story, *so far.*" className="display mt-6 text-[clamp(2rem,4.2vw,4rem)]" />
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <Reveal as="ol" stagger="li" each={0.1}>
              {impact.milestones.map((m, i) => (
                <li key={m.iso} className="relative flex gap-6 pb-10 last:pb-0">
                  <span className="relative flex flex-col items-center" aria-hidden="true">
                    <span
                      className="mt-1.5 h-3.5 w-3.5 rounded-full"
                      style={{ background: colorVar((["coral", "teal", "pink", "periwinkle"] as const)[i % 4]) }}
                    />
                    {i < impact.milestones.length - 1 && <span className="mt-1 w-px flex-1 bg-ink/30" />}
                  </span>
                  <div>
                    <time dateTime={m.iso} className="eyebrow text-ink-soft">{m.date}</time>
                    <p className="serif mt-2 text-[clamp(1.2rem,1.9vw,1.6rem)] leading-snug">{m.text}</p>
                  </div>
                </li>
              ))}
            </Reveal>
            <Reveal>
              <p className="mt-12 border-l-2 border-coral pl-5 text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed">
                {impact.milestonesTag}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Where programs stand */}
      <section className="bg-sand py-24 md:py-32" aria-label="Where each program stands">
        <div className="wrap">
          <p className="eyebrow flex items-center gap-3 text-ink-soft">
            <span className="h-2 w-2 rounded-full bg-pink" aria-hidden="true" />
            Where things stand today
          </p>
          <SplitWords as="h2" text="Plans first. *Results next.*" className="display mt-6 text-[clamp(2.25rem,5.4vw,5.25rem)]" />

          <div className="relative mt-16">
            <Draw scrub start="top 80%" end="bottom 70%" className="pointer-events-none absolute inset-x-0 top-[0.4rem] hidden lg:block">
              <svg viewBox="0 0 1200 8" preserveAspectRatio="none" className="h-2 w-full" fill="none" aria-hidden="true">
                <path data-draw pathLength={1} strokeDasharray="1 2" d="M0 4 H1200" stroke="var(--color-ink)" strokeOpacity="0.4" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              </svg>
            </Draw>
            <Reveal as="ol" stagger="li" each={0.12} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {programs.map((p) => (
                <li key={p.slug} className="relative">
                  <span className="relative block h-4 w-4 rounded-full border-[3px] border-sand" style={{ background: colorVar(p.color), boxShadow: "0 0 0 2px var(--color-ink)" }} aria-hidden="true" />
                  <h3 className="serif mt-6 text-[1.75rem] leading-tight">{p.name}</h3>
                  <StatusPill status={p.status} className="mt-3" />
                  <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-ink-soft">{p.notice}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Research */}
      <section className="py-24 md:py-32" aria-label="Why this work matters: research">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow flex items-center gap-3 text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
              Why it matters
            </p>
            <SplitWords as="h2" text="The gap, *in numbers.*" className="display mt-6 text-[clamp(2rem,4.2vw,4rem)]" />
            <p className="mt-6 max-w-[40ch] text-sm leading-relaxed text-ink-soft">
              National research figures, each with its source. These are not Hope4Youth results.
            </p>
          </div>
          <Reveal stagger="figure" each={0.14} className="grid gap-12 md:col-span-7 md:col-start-6">
            {impact.research.map((r) => (
              <figure key={r.value} className="border-t border-ink/25 pt-8">
                <p className="display text-[clamp(3.5rem,8vw,6.5rem)] !leading-[0.9] text-coral-deep">{r.value}</p>
                <blockquote className="serif mt-5 max-w-[34ch] text-[clamp(1.25rem,2vw,1.65rem)] leading-snug">{r.text}</blockquote>
                <figcaption className="mt-5 text-sm text-ink-soft">
                  Source:{" "}
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="link-line font-medium text-ink">
                    {r.source}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Vision */}
      <section className="on-dark bg-ink py-24 text-cream md:py-40" aria-label="Vision">
        <div className="wrap">
          <p className="eyebrow flex items-center gap-3 text-cream/60">
            <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
            Where we’re headed
          </p>
          <SplitWords as="h2" mode="scrub" text={organization.vision} className="display mt-8 max-w-[26ch] text-[clamp(1.9rem,4.4vw,4.25rem)] !leading-[1.08]" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
