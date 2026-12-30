import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { MemberPortrait, Monogram } from "@/components/MemberPortrait";
import { AnchorHighlight } from "@/components/AnchorHighlight";
import { LogoBadge } from "@/components/Logo";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { Draw } from "@/components/motion/Draw";
import { organization, faqs } from "@/content/pages";
import { coFounders, directorsAndCoordinators, structure, allMembers, advisoryBoard } from "@/content/team";
import { colorVar } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the youth-led team behind Hope4Youth, a nonprofit initiative in Cumming, Georgia — our purpose, vision, Adult Advisory Board, and answers to common questions.",
};

/** A name in "How we're organized" that jumps to that person's bio card. */
function NameLink({ id, name }: { id: string; name: string }) {
  return (
    <a href={`#${id}`} data-jump className="link-grow inline-block py-0.5 font-semibold leading-snug">
      {name}
    </a>
  );
}

export default function AboutPage() {
  return (
    <>
      <AnchorHighlight />
      <PageHero
        eyebrow="About Us"
        title="Young people, closing the *distance* to support."
        intro={organization.purposeLead + " " + organization.barriersLead + " " + organization.barriers.slice(0, -1).join(", ") + ", and " + organization.barriers.slice(-1) + "."}
        color="periwinkle"
      />

      {/* ---------------- Team ---------------- */}
      <section id="team" className="scroll-mt-24 pb-24 pt-4 md:pb-36 md:pt-8" aria-label="Our team">
        <div className="wrap">
          <p className="eyebrow flex items-center gap-3 text-ink-soft">
            <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
            Co-Founders &amp; Executive Leadership
          </p>
          <SplitWords as="h2" text="The people *behind* Hope4Youth." className="display mt-6 max-w-[14ch] text-[clamp(2.5rem,6.6vw,6.5rem)]" />
          <p className="mt-6 max-w-[52ch] text-sm text-ink-soft">
            Hover over a photo to reveal its color, or click or tap to keep it in color.
          </p>

          <div className="mt-14 space-y-20 md:mt-24 md:space-y-28">
            {coFounders.map((m, i) => (
              <article
                key={m.id}
                id={m.id}
                tabIndex={-1}
                aria-labelledby={`${m.id}-name`}
                className="bio-card grid items-center gap-8 md:grid-cols-12"
              >
                <Reveal variant="fade" className={`mx-auto w-full max-w-[22rem] md:col-span-4 md:max-w-none ${i % 2 === 1 ? "md:order-2 md:col-start-9" : ""}`}>
                  <MemberPortrait member={m} priority={i === 0} />
                </Reveal>
                <Reveal className={`md:col-span-7 ${i % 2 === 1 ? "md:order-1 md:col-start-1" : "md:col-start-6"}`}>
                  <h3 id={`${m.id}-name`} className="display text-[clamp(2rem,4.4vw,4rem)]">{m.name}</h3>
                  <p className="mt-3 font-semibold">{m.title}</p>
                  {m.focus && (
                    <p className="eyebrow mt-3 flex items-start gap-2 text-ink-soft">
                      <span className="mt-[0.3em] h-2 w-2 flex-none rounded-full" style={{ background: colorVar(m.color) }} aria-hidden="true" />
                      Primary focus: {m.focus}
                    </p>
                  )}
                  <blockquote className="serif mt-7 max-w-[62ch] border-l-2 pl-6 text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.55]" style={{ borderColor: colorVar(m.color) }}>
                    “{m.bio}”
                  </blockquote>
                </Reveal>
              </article>
            ))}
          </div>

          {/* Directors & coordinators */}
          <div className="mt-24 border-t border-ink/15 pt-20 md:mt-36 md:pt-28">
            <p className="eyebrow flex items-center gap-3 text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-periwinkle" aria-hidden="true" />
              Directors &amp; Coordinators
            </p>
            <SplitWords as="h2" text="Leading the *day-to-day.*" className="display mt-6 text-[clamp(2.25rem,5.4vw,5.25rem)]" />

            <div className="mt-14 grid gap-x-12 gap-y-16 md:mt-20 md:grid-cols-2">
              {directorsAndCoordinators.map((m) => (
                <Reveal
                  as="article"
                  key={m.id}
                  id={m.id}
                  tabIndex={-1}
                  aria-labelledby={`${m.id}-name`}
                  className="bio-card grid grid-cols-1 items-start gap-6 min-[480px]:grid-cols-[10rem_1fr] sm:grid-cols-[12rem_1fr] sm:gap-8"
                >
                  <div className="mx-auto w-full max-w-[14rem] min-[480px]:max-w-none">
                    <MemberPortrait member={m} />
                  </div>
                  <div>
                    <h3 id={`${m.id}-name`} className="serif text-[clamp(1.5rem,2.2vw,1.9rem)] leading-tight">{m.name}</h3>
                    <p className="mt-1.5 text-sm font-semibold">{m.title}</p>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">“{m.bio}”</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Adult Advisory Board */}
          <div className="mt-24 border-t border-ink/15 pt-20 md:mt-36 md:pt-28">
            <p className="eyebrow flex items-center gap-3 text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
              Advisers
            </p>
            <SplitWords as="h2" text="Adult Advisory *Board.*" className="display mt-6 text-[clamp(2.25rem,5.4vw,5.25rem)]" />
            <div className="mt-14 grid gap-x-12 gap-y-14 md:mt-20 lg:grid-cols-3">
              {advisoryBoard.map((a) => (
                <Reveal
                  as="article"
                  key={a.id}
                  id={a.id}
                  tabIndex={-1}
                  aria-labelledby={`${a.id}-name`}
                  className="bio-card grid grid-cols-[6rem_1fr] items-start gap-6 lg:grid-cols-1"
                >
                  <Monogram name={a.name} color={a.color} className="w-24 lg:w-28" />
                  <div>
                    <h3 id={`${a.id}-name`} className="serif text-[clamp(1.5rem,2.2vw,1.9rem)] leading-tight">{a.name}</h3>
                    <p className="mt-1.5 text-sm font-semibold">{a.title}</p>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">{a.bio}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Structure ---------------- */}
      <section className="bg-sand py-24 md:py-36" aria-label="How the team is organized">
        <div className="wrap">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="eyebrow flex items-center gap-3 text-ink-soft">
                <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
                How we’re organized
              </p>
              <SplitWords as="h2" text="Three teams, *one* board." className="display mt-6 text-[clamp(2.25rem,5.4vw,5.25rem)]" />
            </div>
            <Reveal className="md:col-span-5 md:col-start-8 md:pt-10">
              <p className="leading-relaxed">{structure.intro}</p>
              <p className="mt-4 text-sm text-ink-soft">Select a name to read that person’s bio.</p>
            </Reveal>
          </div>

          {/* Operations + Adult Advisory Board first */}
          <Reveal stagger=".team-col" each={0.12} className="mt-14 grid gap-6 md:mt-20 md:grid-cols-3">
            <div className="team-col border-t-[6px] border-coral bg-cream p-6 md:p-8">
              <h3 className="serif text-[1.75rem] leading-tight">Operations</h3>
              <ul className="mt-6">
                <li>
                  <NameLink id={coFounders[0].id} name={coFounders[0].name} />
                  <span className="block text-sm text-ink-soft">{coFounders[0].title.replace("Co-Founder & ", "")}</span>
                </li>
              </ul>
            </div>
            <div className="team-col border-t-[6px] border-ink bg-cream p-6 md:col-span-2 md:p-8">
              <h3 className="serif text-[1.75rem] leading-tight">Adult Advisory Board</h3>
              <ul className="mt-6 grid gap-5 sm:grid-cols-3">
                {advisoryBoard.map((a) => (
                  <li key={a.id}>
                    <NameLink id={a.id} name={a.name} />
                    <span className="block text-sm text-ink-soft">{a.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* The three teams */}
          <Reveal stagger=".team-col" each={0.12} className="mt-6 grid gap-6 md:grid-cols-3">
            {structure.teams.map((t) => {
              const members = allMembers.filter((m) => m.team === t.name);
              return (
                <div key={t.name} className="team-col border-t-[6px] bg-cream p-6 md:p-8" style={{ borderColor: colorVar(t.color) }}>
                  <h3 className="serif text-[1.75rem] leading-tight">{t.label}</h3>
                  <ol className="mt-6">
                    {members.map((m, i) => (
                      <li key={m.id} className="relative flex gap-4 pb-5 last:pb-0">
                        <span className="relative flex flex-col items-center" aria-hidden="true">
                          <span className="mt-2 h-3 w-3 rounded-full" style={{ background: i === 0 ? "var(--color-ink)" : colorVar(t.color) }} />
                          {i < members.length - 1 && <span className="mt-1 w-px flex-1 bg-ink/30" />}
                        </span>
                        <span>
                          <NameLink id={m.id} name={m.name} />
                          <span className="block text-sm text-ink-soft">{m.title.replace("Co-Founder & ", "")}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* ---------------- Purpose ---------------- */}
      <section className="py-24 md:py-36" aria-label="Purpose and background">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <p className="eyebrow flex items-start gap-3 text-ink-soft md:col-span-3">
            <span className="mt-1 h-2 w-2 flex-none rounded-full bg-coral" aria-hidden="true" />
            Purpose
          </p>
          <div className="md:col-span-9">
            <SplitWords
              as="h2"
              mode="scrub"
              text={organization.purposeResponse.replace("The organization wants", "Hope4Youth wants")}
              className="serif text-[clamp(1.6rem,3.4vw,3.1rem)] !leading-[1.16]"
            />
            <Reveal className="mt-14 grid gap-10 border-t border-ink/15 pt-10 md:grid-cols-2">
              <div>
                <h3 className="eyebrow mb-3 text-ink-soft">Who Hope4Youth serves</h3>
                <p className="leading-relaxed">{organization.whoWeServe}</p>
              </div>
              <div>
                <h3 className="eyebrow mb-3 text-ink-soft">Where we are</h3>
                <p className="leading-relaxed">
                  Hope4Youth is a youth-led nonprofit initiative based in Cumming, Georgia, United States.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Vision ---------------- */}
      <section className="on-dark relative overflow-hidden bg-ink py-24 text-cream md:py-40" aria-label="Vision statement">
        <Draw className="pointer-events-none absolute inset-0" scrub start="top 80%" end="bottom 60%">
          <svg viewBox="0 0 1440 800" preserveAspectRatio="none" className="h-full w-full" fill="none" aria-hidden="true">
            <path data-draw pathLength={1} strokeDasharray="1 2" d="M-40 640 C 300 760, 520 200, 860 330 S 1260 120, 1480 60" stroke="var(--color-coral)" strokeOpacity="0.45" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            <path data-draw pathLength={1} strokeDasharray="1 2" d="M-40 200 C 360 80, 600 620, 940 560 S 1300 640, 1480 520" stroke="var(--color-teal)" strokeOpacity="0.22" strokeWidth="14" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </Draw>
        <div className="wrap relative grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="eyebrow flex items-center gap-3 text-cream/60">
              <span className="h-2 w-2 rounded-full bg-yellow" aria-hidden="true" />
              Vision statement
            </p>
            <SplitWords
              as="h2"
              mode="scrub"
              text={organization.vision}
              className="display mt-8 max-w-[26ch] text-[clamp(1.9rem,4.2vw,4rem)] !leading-[1.08]"
            />
          </div>
          <Reveal variant="scale" className="hidden md:col-span-3 md:col-start-10 md:block">
            {/* The badge sits on its own white circle, so it reads on the dark background */}
            <LogoBadge alt="" className="w-full max-w-[16rem]" />
          </Reveal>
        </div>
      </section>

      {/* ---------------- Youth-led approach + oversight ---------------- */}
      <section className="py-24 md:py-36" aria-label="Youth leadership approach">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="eyebrow flex items-center gap-3 text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-pink" aria-hidden="true" />
              What makes us different
            </p>
            <SplitWords
              as="h2"
              text="Youth-led, on *purpose.*"
              className="display mt-6 text-[clamp(2.5rem,6.6vw,6.5rem)]"
            />
          </div>
          <Reveal stagger="p, h3" className="space-y-6 md:col-span-5 md:col-start-8 md:pt-6">
            <p className="text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed">{organization.youthLed}</p>
            {organization.different.map((p) => (
              <p key={p} className="leading-relaxed text-ink-soft">{p}</p>
            ))}
            <h3 className="eyebrow !mt-10 border-t border-ink/15 pt-8 text-ink-soft">Professional oversight</h3>
            <p className="leading-relaxed">{organization.oversight}</p>
            <p className="text-sm text-ink-soft">{organization.mindForward}</p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Questions ---------------- */}
      <section id="faq" className="bg-sand py-24 md:py-36" aria-label="Questions parents and partners may have">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow flex items-center gap-3 text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-yellow" aria-hidden="true" />
              Questions
            </p>
            <SplitWords as="h2" text="What parents and partners *ask.*" className="display mt-6 text-[clamp(2rem,4.2vw,4rem)]" />
          </div>
          <Reveal stagger="details" each={0.07} className="border-t border-ink/20 md:col-span-7 md:col-start-6">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-ink/20">
                <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="serif text-[clamp(1.1rem,1.6vw,1.35rem)] leading-snug">{f.q}</span>
                  <span aria-hidden="true" className="relative mt-1 grid h-7 w-7 flex-none place-items-center rounded-full border border-ink">
                    <span className="absolute h-px w-3 bg-ink" />
                    <span className="absolute h-3 w-px bg-ink transition-transform duration-500 group-open:rotate-90" />
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-6 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
