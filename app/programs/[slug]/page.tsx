import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { programs, getProgram } from "@/content/programs";
import { StatusPill } from "@/components/StatusPill";
import { ProgramGlyph } from "@/components/ProgramGlyph";
import { FormButton, Button } from "@/components/Button";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { Draw } from "@/components/motion/Draw";
import { Parallax } from "@/components/motion/Parallax";
import { asset, colorVar, pad } from "@/lib/utils";
import { organization } from "@/content/pages";

type Props = { params: Promise<{ slug: string }> };

// Tells the static export which program pages to build
export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) return {};
  return {
    title: `${program.name} (${program.status})`,
    description: `${program.summary} Status: ${program.status}.`,
  };
}

export default async function ProgramPage({ params }: Props) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();

  const index = programs.findIndex((p) => p.slug === slug);
  const next = programs[(index + 1) % programs.length];
  const accent = colorVar(program.color);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44" style={{ background: accent }}>
        <Draw className="pointer-events-none absolute inset-0" start="top 100%" duration={2.6}>
          <svg viewBox="0 0 1440 700" preserveAspectRatio="none" className="h-full w-full" fill="none" aria-hidden="true">
            <path data-draw pathLength={1} strokeDasharray="1 2" d="M-40 600 C 300 660, 420 260, 780 330 S 1180 120, 1480 220" stroke="var(--color-ink)" strokeOpacity="0.35" strokeWidth="1.75" vectorEffect="non-scaling-stroke" />
            <path data-draw pathLength={1} strokeDasharray="1 2" d="M-40 420 C 280 300, 620 620, 900 520 S 1260 520, 1480 600" stroke="var(--color-cream)" strokeOpacity="0.45" strokeWidth="20" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </Draw>

        <div className="wrap relative">
          <nav aria-label="Breadcrumb" className="eyebrow">
            <Link href="/programs/" className="link-line">Our Programs</Link>
            <span aria-hidden="true"> / </span>
            <span>{pad(index + 1)}</span>
          </nav>

          <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-9">
              <StatusPill status={program.status} className="mb-6 !text-xs" />
              <SplitWords as="h1" mode="load" delay={0.15} text={program.name} className="display text-[clamp(3.25rem,11vw,11rem)]" />
              <Reveal delay={0.5}>
                <p className="serif mt-6 text-[clamp(1.4rem,2.8vw,2.5rem)] italic leading-tight">{program.tagline}</p>
              </Reveal>
            </div>
            <Parallax speed={-30} className="hidden md:col-span-3 md:block">
              <ProgramGlyph slug={program.slug} className="ml-auto h-56 w-56" />
            </Parallax>
          </div>
        </div>
      </section>

      {/* Honest status notice */}
      <section className="on-dark bg-ink text-cream" aria-label="Program status">
        <div className="wrap grid gap-4 py-7 md:grid-cols-12 md:items-center">
          <p className="eyebrow text-cream/60 md:col-span-3">Status — {program.status}</p>
          <p className="max-w-[70ch] font-medium md:col-span-9">{program.notice}</p>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 md:py-32" aria-label={`About ${program.name}`}>
        <div className="wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow flex items-start gap-3 text-ink-soft">
              <span className="mt-1 h-2 w-2 flex-none rounded-full" style={{ background: accent }} aria-hidden="true" />
              {program.strand}
            </p>
            {program.illustration && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={asset(program.illustration.src)}
                alt=""
                width={program.illustration.width}
                height={program.illustration.height}
                loading="lazy"
                decoding="async"
                className="mt-10 hidden h-auto w-full md:block"
                style={{ maxWidth: Math.min(program.illustration.width, 200) }}
              />
            )}
          </div>
          <Reveal stagger="p" className="space-y-7 md:col-span-8">
            {program.body.map((para, i) => (
              <p key={i} className={i === 0 ? "serif text-[clamp(1.4rem,2.5vw,2.25rem)] leading-[1.25]" : "max-w-[62ch] text-[1.0625rem] leading-relaxed"}>
                {para}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Lists */}
      {program.lists.map((list, li) => (
        <section key={list.title} className={li % 2 === 0 ? "bg-sand py-20 md:py-28" : "py-20 md:py-28"} aria-label={list.title}>
          <div className="wrap grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <SplitWords as="h2" text={list.title} className="display text-[clamp(2rem,4vw,3.75rem)]" />
              {list.intro && <p className="mt-5 text-sm text-ink-soft">{list.intro}</p>}
            </div>
            <Reveal as="ol" stagger="li" each={0.08} className="border-t border-ink/20 md:col-span-7 md:col-start-6">
              {list.items.map((item, i) => (
                <li key={item} className="flex items-baseline gap-5 border-b border-ink/20 py-5">
                  <span className="grid h-7 w-7 flex-none place-items-center self-center rounded-full font-mono text-[0.6875rem]" style={{ background: accent }} aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <span className="serif text-[clamp(1.15rem,1.8vw,1.5rem)] leading-snug">{item}</span>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      ))}

      {/* Infographic: image plus the same information as real text */}
      {program.infographic && (
        <section className="bg-sand py-20 md:py-28" aria-labelledby="infographic-title">
          <div className="wrap grid items-start gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="eyebrow text-ink-soft">At a glance</p>
              <h2 id="infographic-title" className="display mt-5 text-[clamp(2.25rem,4.6vw,4.25rem)]">{program.infographic.title}</h2>
              <p className="serif mt-3 text-[clamp(1.25rem,2vw,1.6rem)] italic">{program.infographic.tagline}</p>
              <p className="mt-6 leading-relaxed">{program.infographic.summary}</p>

              <h3 className="eyebrow mt-10 text-ink-soft">How it comes together</h3>
              <ol className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-medium">
                {program.infographic.flow.map((step, i) => (
                  <li key={step} className="flex items-center gap-3">
                    <span>{step}</span>
                    {i < program.infographic!.flow.length - 1 && (
                      <span aria-hidden="true" className="text-ink-soft">{i === 0 ? "+" : "→"}</span>
                    )}
                  </li>
                ))}
              </ol>

              <h3 className="eyebrow mt-10 text-ink-soft">Each kit includes</h3>
              <ul className="mt-4 space-y-2">
                {program.infographic.includes.map((x) => (
                  <li key={x} className="flex items-baseline gap-3">
                    <span className="h-2 w-2 flex-none translate-y-[-1px] rounded-full" style={{ background: accent }} aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>

              <h3 className="eyebrow mt-10 text-ink-soft">Distributed through</h3>
              <p className="mt-4">{program.infographic.distributedThrough.join(" · ")}</p>

              <p className="mt-10 border-l-2 pl-4 font-medium" style={{ borderColor: accent }}>{program.infographic.note}</p>
            </div>
            <Reveal variant="fade" className="md:col-span-6 md:col-start-7">
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(program.infographic.src)}
                  alt={program.infographic.alt}
                  width={program.infographic.width}
                  height={program.infographic.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-[1.25rem] shadow-[0_30px_60px_-40px_rgba(34,30,58,0.35)]"
                />
              </figure>
            </Reveal>
          </div>
        </section>
      )}

      {/* Professional oversight */}
      {program.oversight && (
        <section className="py-20 md:py-28" aria-labelledby="oversight-title">
          <div className="wrap grid gap-10 md:grid-cols-12">
            <h2 id="oversight-title" className="display text-[clamp(2rem,4vw,3.75rem)] md:col-span-4">Professional oversight</h2>
            <Reveal className="md:col-span-7 md:col-start-6">
              <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed">{organization.oversight}</p>
            </Reveal>
          </div>
        </section>
      )}

      {/* Get in touch (interest only — nothing to sign up for yet) */}
      <section className="border-t border-ink/15 py-20 md:py-28" aria-label="Get in touch about this program">
        <div className="wrap grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SplitWords as="h2" text={`Interested in *${program.name}?*`} className="display text-[clamp(2.25rem,5.4vw,5.25rem)]" />
            <p className="mt-6 max-w-[56ch] leading-relaxed">
              {program.status === "Launching Soon"
                ? "Potential partners can inquire now about requesting or distributing kits once the program launches. Submitting the form registers your interest — it is not a kit request."
                : "This program hasn’t started yet. If you’d like to collaborate or hear when it launches, let us know — there is nothing to enroll in or apply for at this time."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <FormButton form="partner" label={program.status === "Launching Soon" ? "Become a Partner" : "Register partner interest"} />
            <Button href="/contact/" variant="outline">Contact Us</Button>
          </div>
        </div>
      </section>

      {/* Next program */}
      <Link
        href={`/programs/${next.slug}/`}
        className="group relative block overflow-hidden border-t border-ink py-14 md:py-20"
        style={{ ["--accent" as string]: colorVar(next.color) }}
      >
        <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--accent)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
        <span className="wrap relative flex flex-wrap items-end justify-between gap-6">
          <span>
            <span className="eyebrow block text-ink-soft">Next program</span>
            <span className="display mt-3 block text-[clamp(2.5rem,7vw,6.5rem)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4">
              {next.name}
            </span>
          </span>
          <StatusPill status={next.status} />
        </span>
      </Link>
    </>
  );
}
