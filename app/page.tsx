import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Together } from "@/components/home/Together";
import { Barriers } from "@/components/home/Barriers";
import { Approach } from "@/components/home/Approach";
import { ProgramsExplorer } from "@/components/ProgramsExplorer";
import { AudienceNetwork } from "@/components/AudienceNetwork";
import { Marquee } from "@/components/Marquee";
import { CtaBand } from "@/components/CtaBand";
import { MemberPortrait } from "@/components/MemberPortrait";
import { Button, FormButton } from "@/components/Button";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { Draw } from "@/components/motion/Draw";
import { organization, partnership, getInvolved, impact } from "@/content/pages";
import { coFounders } from "@/content/team";

/**
 * HOMEPAGE
 * The page reads as one story, top to bottom:
 * hero → change doesn’t happen alone → why we exist → the gaps → our approach → programs → partners →
 * youth leadership → get involved → impact & vision → final call to action.
 * The text comes from the files in /content.
 */
export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 1b. Change doesn’t happen alone (the thread graphic) */}
      <Together />

      {/* 2. Mission and purpose */}
      <section className="relative pb-24 pt-20 md:pb-40 md:pt-36" aria-label="Why Hope4Youth exists">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <p className="eyebrow flex items-start gap-3 text-ink-soft md:col-span-3">
            <span className="mt-1 h-2 w-2 flex-none rounded-full bg-coral" aria-hidden="true" />
            Why we exist
          </p>
          <div className="md:col-span-9">
            <SplitWords
              as="h2"
              mode="scrub"
              text={organization.purposeLead}
              className="display text-[clamp(2.1rem,5.4vw,5.25rem)] !leading-[1.04]"
            />
            <Reveal stagger="p" className="mt-12 grid gap-8 md:mt-20 md:grid-cols-2 md:gap-12">
              <p className="text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed">
                {organization.firstTenSeconds}
              </p>
              <div>
                <p className="eyebrow mb-3 text-ink-soft">Who we serve</p>
                <p className="leading-relaxed text-ink-soft">{organization.whoWeServe}</p>
                <Link href="/about/" className="link-line mt-6 inline-block font-semibold text-ink">
                  More about Hope4Youth
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. The barriers */}
      <Barriers />

      {/* 4. Our approach */}
      <Approach />

      <div className="bg-sand pb-20 pt-10 md:pb-28 md:pt-16">
        <Marquee items={organization.marquee} />
      </div>

      {/* 5. Programs */}
      <section className="relative py-24 md:py-36" aria-label="Our programs">
        <div className="wrap">
          <div className="grid items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="eyebrow flex items-center gap-3 text-ink-soft">
                <span className="h-2 w-2 rounded-full bg-pink" aria-hidden="true" />
                Our programs
              </p>
              <SplitWords
                as="h2"
                text="Four programs, *taking shape.*"
                className="display mt-6 text-[clamp(2.5rem,6.6vw,6.5rem)]"
              />
            </div>
            <Reveal className="md:col-span-4">
              <p className="border-l-2 border-coral pl-4 text-[0.9375rem] leading-relaxed">
                <strong>No program is active yet.</strong> Care in Kits is launching soon. Pathways to
                Care, Unmuted, and MindWise are coming soon.
              </p>
            </Reveal>
          </div>
          <div className="mt-12 md:mt-20">
            <ProgramsExplorer />
          </div>
          <Reveal className="mt-10 flex justify-end">
            <Button href="/programs/" variant="outline">
              All programs
            </Button>
          </Reveal>
        </div>
      </section>

      {/* 6. Partnerships */}
      <section className="on-dark relative overflow-hidden bg-ink py-24 text-cream md:py-36" aria-label="Partner with us">
        <div className="wrap">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-cream/60">
                <span className="h-2 w-2 rounded-full bg-yellow" aria-hidden="true" />
                Partner With Us
              </p>
              <SplitWords
                as="h2"
                text="We reach young people *through* the places they already trust."
                emClassName="em text-coral"
                className="display mt-6 text-[clamp(2.25rem,5.4vw,5.25rem)]"
              />
            </div>
            <Reveal className="flex flex-col justify-end gap-6 md:col-span-4 md:col-start-9">
              <p className="leading-relaxed text-cream/85">{partnership.short}</p>
              <div>
                <FormButton form="partner" variant="coral" />
              </div>
            </Reveal>
          </div>
          <div className="mt-14 md:mt-20">
            <AudienceNetwork dark />
          </div>
          <Reveal className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-cream/20 pt-8">
            <p className="max-w-[60ch] text-sm text-cream/70">{partnership.statusNote}</p>
            <Link href="/partner/" className="link-line font-semibold">
              How partnerships work
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 7. Youth leadership */}
      <section className="relative overflow-hidden py-24 md:py-40" aria-label="Youth leadership">
        <div className="wrap">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="eyebrow flex items-center gap-3 text-ink-soft">
                <span className="h-2 w-2 rounded-full bg-periwinkle" aria-hidden="true" />
                Youth leadership
              </p>
              <SplitWords
                as="h2"
                text="Led by youth. *For youth.*"
                className="display mt-6 text-[clamp(2.5rem,6.6vw,6.5rem)]"
              />
            </div>
            <Reveal className="md:col-span-5 md:col-start-8 md:pt-16">
              <p className="text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed">{organization.youthLed}</p>
              <Link href="/about/#team" className="link-line mt-6 inline-block font-semibold">
                Meet the whole team
              </Link>
            </Reveal>
          </div>

          <ul className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 md:mt-24 md:grid-cols-4 md:gap-x-8">
            {coFounders.map((m, i) => (
              <li key={m.name} className={i % 2 === 1 ? "md:mt-20" : ""}>
                <Parallax speed={i % 2 === 1 ? -34 : -12}>
                  <Reveal variant="scale" delay={i * 0.08}>
                    <MemberPortrait member={m} />
                  </Reveal>
                  <h3 className="serif mt-5 text-[clamp(1.2rem,1.9vw,1.6rem)] leading-tight">{m.name}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-ink-soft">{m.title}</p>
                </Parallax>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Ways to get involved */}
      <section className="relative bg-sand" aria-label="Get involved">
        <div className="wrap pb-12 pt-24 md:pt-36">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-ink-soft">
                <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
                Get involved
              </p>
              <SplitWords
                as="h2"
                text="Turn awareness into *meaningful action.*"
                className="display mt-6 text-[clamp(2.5rem,6.6vw,6.5rem)]"
              />
            </div>
            <Reveal className="md:col-span-4 md:col-start-9 md:pt-10">
              <p className="leading-relaxed">{getInvolved.intro}</p>
            </Reveal>
          </div>
        </div>

        <Reveal stagger=".way" each={0.12} className="grid border-y border-ink md:grid-cols-3">
          {[
            {
              n: "01",
              title: "Volunteer",
              text: "Students can volunteer, lead chapters, support campaigns, and help deliver programs.",
              form: "volunteer" as const,
              bg: "hover:bg-teal",
            },
            {
              n: "02",
              title: "Sponsor",
              text: "Businesses and donors can fund approved program expenses or supply Hope4Youth programs.",
              form: "sponsor" as const,
              bg: "hover:bg-yellow",
            },
            {
              n: "03",
              title: "Partner",
              text: "Schools, healthcare institutions, and community organizations can host programs and provide expertise.",
              form: "partner" as const,
              bg: "hover:bg-pink",
            },
          ].map((w) => (
            <div
              key={w.n}
              className={`way group flex min-h-[22rem] flex-col justify-between gap-10 border-b border-ink p-[clamp(1.25rem,3vw,3rem)] transition-colors duration-700 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 ${w.bg}`}
            >
              <div className="flex items-start justify-between">
                <span className="eyebrow">{w.n}</span>
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true" className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45">
                  <path d="M10 34 34 10M14 10h20v20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <h3 className="display text-[clamp(2.5rem,5vw,4.5rem)]">{w.title}</h3>
                <p className="mt-4 max-w-[36ch] text-[0.9375rem] leading-relaxed">{w.text}</p>
                <div className="mt-6">
                  <FormButton form={w.form} small />
                </div>
              </div>
            </div>
          ))}
        </Reveal>
        <div className="wrap py-8 text-right">
          <Link href="/get-involved/" className="link-line font-semibold">
            All the ways to get involved
          </Link>
        </div>
      </section>

      {/* 9. Impact and vision */}
      <section className="relative overflow-hidden py-24 md:py-40" aria-label="Our vision">
        <Draw className="pointer-events-none absolute inset-0" scrub start="top 80%" end="bottom 70%">
          <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="h-full w-full" fill="none" aria-hidden="true">
            <path
              data-draw
              pathLength={1}
              strokeDasharray="1 2"
              d="M-40 560 C 380 600, 520 780, 820 700 S 1180 420, 1480 500"
              stroke="var(--color-periwinkle)"
              strokeOpacity="0.32"
              strokeWidth="22"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </Draw>
        <div className="wrap relative">
          <p className="eyebrow flex items-center gap-3 text-ink-soft">
            <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
            Our vision
          </p>
          <SplitWords
            as="h2"
            mode="scrub"
            text={organization.vision}
            className="serif mt-8 max-w-[34ch] text-[clamp(1.6rem,3.5vw,3.25rem)] !leading-[1.16]"
          />

          <Reveal stagger=".stat" className="mt-20 grid gap-10 border-t border-ink/20 pt-10 md:mt-28 md:grid-cols-2 md:gap-16">
            {impact.goals.map((g) => (
              <div key={g.label} className="stat">
                <p className="eyebrow text-ink-soft">Our goal</p>
                <p className="mt-3 flex flex-wrap items-end gap-x-5 gap-y-1">
                  <span className="display text-[clamp(4.5rem,11vw,9rem)] !leading-[0.8] text-coral-deep">{g.number}</span>
                  <span className="serif max-w-[13ch] pb-1 text-[clamp(1.25rem,2vw,1.75rem)] leading-tight">{g.label}</span>
                </p>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-12">
            <Button href="/impact/" variant="outline">
              Our impact
            </Button>
          </Reveal>
        </div>
      </section>

      {/* 10. Final call to action */}
      <CtaBand />
    </>
  );
}
