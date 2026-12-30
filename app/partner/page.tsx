import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { AudienceNetwork } from "@/components/AudienceNetwork";
import { CtaBand } from "@/components/CtaBand";
import { FormButton } from "@/components/Button";
import { StatusPill } from "@/components/StatusPill";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { Draw } from "@/components/motion/Draw";
import { partnership, organization } from "@/content/pages";
import { programs } from "@/content/programs";
import { forms } from "@/content/site";
import { colorVar } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Schools, hospitals, mental-health facilities, clinics, and community organizations: connect with Hope4Youth through the Partner With Us form.",
};

const STEPS = [
  {
    title: "Tell us who you are",
    text: "Open the Partner With Us form and share your organization and what you have in mind.",
  },
  {
    title: "We start a conversation",
    text: "The Hope4Youth team follows up by email to learn about your community and its needs.",
  },
  {
    title: "We shape it together",
    text: "Rather than imposing one universal solution, Hope4Youth adapts its resources to each community’s needs.",
  },
];

export default function PartnerPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner With Us"
        title="Trusted organizations are how we *reach* young people."
        intro={partnership.short}
        color="yellow"
      >
        <div className="flex flex-wrap items-center gap-4">
          <FormButton form="partner" />
          <a href="#audiences" className="link-line font-semibold">Find your page</a>
        </div>
      </PageHero>

      {/* Focus */}
      <section className="py-16 md:py-28" aria-label="Partnership focus">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <p className="eyebrow flex items-start gap-3 text-ink-soft md:col-span-3">
            <span className="mt-1 h-2 w-2 flex-none rounded-full bg-coral" aria-hidden="true" />
            Why partner
          </p>
          <div className="md:col-span-9">
            <SplitWords
              as="h2"
              mode="scrub"
              text={organization.different[2]}
              className="serif text-[clamp(1.5rem,3vw,2.75rem)] !leading-[1.18]"
            />
            <Reveal className="mt-12 grid gap-8 border-t border-ink/15 pt-10 md:grid-cols-2">
              <p className="leading-relaxed">{partnership.formExplainer}</p>
              <p className="leading-relaxed text-ink-soft">{partnership.secondary}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Audiences */}
      <section id="audiences" className="on-dark bg-ink py-24 text-cream md:py-36" aria-label="Who we work with">
        <div className="wrap">
          <p className="eyebrow flex items-center gap-3 text-cream/60">
            <span className="h-2 w-2 rounded-full bg-yellow" aria-hidden="true" />
            Who we work with
          </p>
          <SplitWords
            as="h2"
            text="Seven ways in. *Choose yours.*"
            emClassName="em text-coral"
            className="display mt-6 text-[clamp(2.5rem,6.6vw,6.5rem)]"
          />
          <div className="mt-14 md:mt-20">
            <AudienceNetwork dark />
          </div>
        </div>
      </section>

      {/* What partners can connect with */}
      <section className="py-24 md:py-36" aria-label="Programs partners can connect with">
        <div className="wrap">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-ink-soft">
                <span className="h-2 w-2 rounded-full bg-pink" aria-hidden="true" />
                What you’d be partnering on
              </p>
              <SplitWords as="h2" text="Programs, and *where they stand.*" className="display mt-6 text-[clamp(2.25rem,5.4vw,5.25rem)]" />
            </div>
            <Reveal className="md:col-span-4 md:col-start-9 md:pt-12">
              <p className="border-l-2 border-coral pl-4 text-[0.9375rem] leading-relaxed">{partnership.statusNote}</p>
            </Reveal>
          </div>
          <Reveal stagger="a" each={0.1} className="mt-14 grid gap-px bg-ink/20 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p) => (
              <Link
                key={p.slug}
                href={`/programs/${p.slug}/`}
                className="group relative flex min-h-[17rem] flex-col justify-between overflow-hidden bg-cream p-6"
                style={{ ["--accent" as string]: colorVar(p.color) }}
              >
                <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--accent)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                <span className="relative"><StatusPill status={p.status} /></span>
                <span className="relative">
                  <span className="display block text-[clamp(1.9rem,2.8vw,2.6rem)]">{p.name}</span>
                  <span className="mt-3 block text-sm leading-relaxed">{p.tagline}</span>
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-sand py-24 md:py-36" aria-label="How partnering works">
        <div className="wrap">
          <p className="eyebrow flex items-center gap-3 text-ink-soft">
            <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
            How it starts
          </p>
          <SplitWords as="h2" text="One form. *A real conversation.*" className="display mt-6 text-[clamp(2.25rem,5.4vw,5.25rem)]" />

          <div className="relative mt-16 md:mt-24">
            <Draw scrub start="top 80%" end="bottom 70%" className="pointer-events-none absolute inset-x-0 top-5 hidden md:block">
              <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="h-14 w-full" fill="none" aria-hidden="true">
                <path data-draw pathLength={1} strokeDasharray="1 2" d="M20 20 C 220 70, 300 -20, 420 20 S 700 70, 820 20 S 1080 -20, 1180 30" stroke="var(--color-coral)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
              </svg>
            </Draw>
            <Reveal as="ol" stagger="li" each={0.14} className="relative grid gap-10 md:grid-cols-3 md:gap-8">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-ink font-mono text-sm text-cream" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="serif mt-6 text-[clamp(1.5rem,2.3vw,2rem)] leading-tight">{s.title}</h3>
                  <p className="mt-3 max-w-[38ch] leading-relaxed text-ink-soft">{s.text}</p>
                </li>
              ))}
            </Reveal>
          </div>

          <Reveal className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ink/20 pt-8">
            <FormButton form="partner" />
            <a href={forms.sponsor.url} target="_blank" rel="noopener noreferrer" className="link-line font-semibold">
              Looking to sponsor instead? Sponsor form<span aria-hidden="true"> ↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
