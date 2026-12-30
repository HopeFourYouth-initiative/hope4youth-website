import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { audiences, getAudience } from "@/content/audiences";
import { getProgram } from "@/content/programs";
import { forms, notProvided } from "@/content/site";
import { CrisisNote } from "@/components/CrisisNote";
import { partnership } from "@/content/pages";
import { PageHero } from "@/components/PageHero";
import { StatusPill } from "@/components/StatusPill";
import { FormButton, Button } from "@/components/Button";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { asset, colorVar, pad } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

// Tells the static export which audience pages to build
export function generateStaticParams() {
  return audiences.map((a) => ({ slug: a.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const audience = getAudience(slug);
  if (!audience) return {};
  return {
    title: audience.title,
    description: `How ${audience.title.toLowerCase()} can get involved with Hope4Youth.`,
  };
}

export default async function AudiencePage({ params }: Props) {
  const { slug } = await params;
  const audience = getAudience(slug);
  if (!audience) notFound();

  const index = audiences.findIndex((a) => a.slug === slug);
  const prev = audiences[(index - 1 + audiences.length) % audiences.length];
  const next = audiences[(index + 1) % audiences.length];
  const accent = colorVar(audience.color);
  const isYouth = audience.slug === "youth-and-families";

  return (
    <>
      <PageHero
        eyebrow={`Partner With Us / ${pad(index + 1)} of ${pad(audiences.length)}`}
        title={audience.title}
        intro={`How ${audience.title.toLowerCase()} can get involved with Hope4Youth.`}
        color={audience.color}
      >
        <FormButton form={audience.form} label={audience.ctaLabel} />
      </PageHero>

      {/* Audience switcher */}
      <nav aria-label="Audience pages" className="border-y border-ink/15">
        <ul className="wrap flex gap-x-6 overflow-x-auto py-1 text-sm font-medium [scrollbar-width:none]">
          {audiences.map((a) => (
            <li key={a.slug} className="flex-none">
              <Link
                href={`/for/${a.slug}/`}
                aria-current={a.slug === slug ? "page" : undefined}
                className="flex min-h-11 items-center gap-2 py-2 aria-[current=page]:font-bold [&>span:last-child]:aria-[current=page]:underline [&>span:last-child]:decoration-[1.5px] [&>span:last-child]:underline-offset-4"
              >
                <span className="h-2 w-2 rounded-full" style={{ background: colorVar(a.color) }} aria-hidden="true" />
                <span className="link-grow">{a.shortTitle}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Opportunities */}
      <section className="py-20 md:py-32" aria-label="Ways to get involved">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow flex items-center gap-3 text-ink-soft">
              <span className="h-2 w-2 rounded-full" style={{ background: accent }} aria-hidden="true" />
              Ways to get involved
            </p>
            <SplitWords as="h2" text="What we can do *together.*" className="display mt-6 text-[clamp(2.25rem,4.6vw,4.5rem)]" />
            <Reveal className="mt-8">
              <p className="border-l-2 pl-4 text-[0.9375rem] leading-relaxed" style={{ borderColor: accent }}>
                {partnership.statusNote}
              </p>
            </Reveal>
            {audience.illustration && (
              <Reveal variant="fade" className="mt-12 hidden md:block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(audience.illustration.src)}
                  alt=""
                  width={audience.illustration.width}
                  height={audience.illustration.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                  style={{ maxWidth: Math.min(audience.illustration.width, 240) }}
                />
              </Reveal>
            )}
          </div>

          <Reveal as="ol" stagger="li" each={0.08} className="border-t border-ink/25 md:col-span-7 md:col-start-6">
            {audience.opportunities.map((o, i) => {
              const program = o.program ? getProgram(o.program) : undefined;
              return (
                <li key={o.text} className="group relative border-b border-ink/25">
                  <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0 transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" style={{ background: accent, opacity: 0.35 }} />
                  <div className="relative flex items-baseline gap-5 py-6 md:gap-8 md:py-7">
                    <span className="eyebrow w-6 flex-none text-ink-soft">{pad(i + 1)}</span>
                    <div className="flex-1">
                      <p className="serif text-[clamp(1.3rem,2.3vw,2rem)] leading-[1.15]">{o.text}</p>
                      {program && (
                        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                          <Link href={`/programs/${program.slug}/`} className="inline-flex min-h-11 items-center font-semibold">
                            <span className="link-line">{program.name}</span>
                          </Link>
                          <StatusPill status={program.status} />
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Clear boundaries for youth and families */}
      {isYouth && (
        <section className="on-dark bg-ink py-20 text-cream md:py-28" aria-label="What Hope4Youth does and does not provide">
          <div className="wrap grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <SplitWords as="h2" text="What Hope4Youth does and *does not* provide." emClassName="em text-coral" className="display text-[clamp(2rem,4.4vw,4rem)]" />
            </div>
            <Reveal stagger="div" className="grid gap-8 md:col-span-6 md:col-start-7">
              <div className="border-t border-cream/30 pt-5">
                <p className="eyebrow text-teal">What we do</p>
                <p className="mt-3 leading-relaxed">
                  Hope4Youth is a youth-led nonprofit initiative. Through planned programs and partnerships with
                  schools, hospitals, mental-health facilities, and community organizations, we work to challenge
                  stigma, provide practical resources, and improve access to professional care.
                </p>
              </div>
              <div className="border-t border-cream/30 pt-5">
                <p className="eyebrow text-coral">What we do not do</p>
                <p className="mt-3 leading-relaxed">{notProvided}</p>
                <CrisisNote className="mt-5 border-l-2 border-coral pl-5" headingClassName="text-cream" />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Call to action */}
      <section className="relative overflow-hidden py-20 md:py-32" style={{ background: accent }} aria-label="Take the next step">
        <div className="wrap grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow">Next step</p>
            <SplitWords as="h2" text="Start with a *simple* form." emClassName="em" className="display mt-5 text-[clamp(2.5rem,7vw,7rem)]" />
          </div>
          <Reveal className="md:col-span-5">
            <p className="max-w-[44ch] font-medium leading-relaxed">
              The {forms[audience.form].description.toLowerCase()} opens in a new tab. It takes a few minutes, and
              the Hope4Youth team will follow up by email.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <FormButton form={audience.form} label={audience.ctaLabel} />
              {audience.form !== "contact" && (
                <Button href="/contact/" variant="outline">Contact Us</Button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Previous / next audience */}
      <nav aria-label="More audience pages" className="grid border-t border-ink md:grid-cols-2">
        {[
          { a: prev, label: "Previous" },
          { a: next, label: "Next" },
        ].map(({ a, label }, i) => (
          <Link
            key={label}
            href={`/for/${a.slug}/`}
            className={`group relative overflow-hidden px-[clamp(1.25rem,4.5vw,4.5rem)] py-12 md:py-16 ${i === 0 ? "border-b border-ink md:border-b-0 md:border-r" : "md:text-right"}`}
            style={{ ["--accent" as string]: colorVar(a.color) }}
          >
            <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--accent)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
            <span className="eyebrow relative block text-ink-soft">{label}</span>
            <span className="serif relative mt-3 block text-[clamp(1.5rem,2.8vw,2.5rem)] leading-tight">{a.title}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
