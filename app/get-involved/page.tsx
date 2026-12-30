import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { FormButton } from "@/components/Button";
import { StatusPill } from "@/components/StatusPill";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { getInvolved } from "@/content/pages";
import { audiences } from "@/content/audiences";
import { getProgram } from "@/content/programs";
import type { FormKey } from "@/content/site";
import { colorVar, pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Volunteer, sponsor, or partner with Hope4Youth and help turn mental-health awareness into meaningful action.",
};

const WAYS: { title: string; who: string; text: string; form: FormKey; color: string; href: string; more: string }[] = [
  {
    title: "Volunteer",
    who: "Students",
    text: "Students can volunteer, lead chapters, support campaigns, and help deliver programs — gaining leadership and teamwork experience, demonstrating initiative, earning verified service hours, and creating measurable change.",
    form: "volunteer",
    color: "var(--color-teal)",
    href: "/for/students/",
    more: "For students, volunteers, and chapters",
  },
  {
    title: "Sponsor",
    who: "Businesses and donors",
    text: "Businesses and donors can fund approved program expenses, donate requested supplies, or provide in-kind services, space, printing, or transportation.",
    form: "sponsor",
    color: "var(--color-yellow)",
    href: "/for/sponsors/",
    more: "For businesses, sponsors, and donors",
  },
  {
    title: "Partner",
    who: "Organizations and professionals",
    text: "Schools, professionals, healthcare institutions, businesses, and other organizations can host programs, provide expertise, sponsor resources, and help more young people feel heard, understood, and connected to support.",
    form: "partner",
    color: "var(--color-pink)",
    href: "/partner/",
    more: "Partnership overview",
  },
];

export default function GetInvolvedPage() {
  const kits = getProgram("care-in-kits")!;
  const support = kits.lists.find((l) => l.title === "Ways to support the program");

  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Help turn awareness into *action.*"
        intro={getInvolved.intro}
        color="teal"
      />

      {/* Why */}
      <section className="py-16 md:py-28" aria-label="Why get involved">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <p className="eyebrow flex items-start gap-3 text-ink-soft md:col-span-3">
            <span className="mt-1 h-2 w-2 flex-none rounded-full bg-coral" aria-hidden="true" />
            Why get involved
          </p>
          <div className="md:col-span-9">
            <SplitWords as="h2" mode="scrub" text={getInvolved.why[0]} className="serif text-[clamp(1.5rem,3vw,2.75rem)] !leading-[1.18]" />
          </div>
        </div>
      </section>

      {/* Three ways */}
      <section aria-label="Ways to get involved" className="border-t border-ink">
        {WAYS.map((w, i) => (
          <Reveal
            key={w.title}
            variant="fade"
            className="group relative overflow-hidden border-b border-ink"
          >
            <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-within:scale-x-100" style={{ background: w.color }} />
            <div className="wrap relative grid gap-6 py-12 md:grid-cols-12 md:items-center md:py-16">
              <div className="flex items-baseline gap-5 md:col-span-5">
                <span className="eyebrow">{pad(i + 1)}</span>
                <h2 className="display text-[clamp(3rem,8vw,7.5rem)]">{w.title}</h2>
              </div>
              <div className="md:col-span-4">
                <p className="eyebrow mb-2 text-ink-soft">{w.who}</p>
                <p className="leading-relaxed">{w.text}</p>
                <Link href={w.href} className="link-line mt-4 inline-block text-sm font-semibold">
                  {w.more}
                </Link>
              </div>
              <div className="md:col-span-3 md:text-right">
                <FormButton form={w.form} />
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Care in Kits support */}
      {support && (
        <section className="bg-sand py-24 md:py-36" aria-label="Support Care in Kits">
          <div className="wrap grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <StatusPill status={kits.status} />
              <SplitWords as="h2" text="Support *Care in Kits.*" className="display mt-6 text-[clamp(2.25rem,5.4vw,5.25rem)]" />
              <p className="mt-6 max-w-[44ch] leading-relaxed">{kits.summary}</p>
              <p className="mt-4 max-w-[44ch] text-sm text-ink-soft">{kits.notice}</p>
              <Link href="/programs/care-in-kits/" className="link-line mt-6 inline-block font-semibold">
                About Care in Kits
              </Link>
            </div>
            <Reveal as="ol" stagger="li" className="border-t border-ink/25 md:col-span-6 md:col-start-7">
              {support.items.map((item, i) => (
                <li key={item} className="flex items-baseline gap-5 border-b border-ink/25 py-5">
                  <span className="eyebrow text-ink-soft">{pad(i + 1)}</span>
                  <span className="serif text-[clamp(1.25rem,2.1vw,1.75rem)] leading-snug">{item}</span>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* Audience directory */}
      <section className="on-dark bg-ink py-24 text-cream md:py-32" aria-label="Find your page">
        <div className="wrap">
          <SplitWords as="h2" text="Find the page *made for you.*" emClassName="em text-coral" className="display max-w-[14ch] text-[clamp(2.25rem,5.4vw,5.25rem)]" />
          <Reveal as="ul" stagger="li" each={0.06} className="mt-14 grid gap-x-10 border-t border-cream/25 md:grid-cols-2">
            {audiences.map((a, i) => (
              <li key={a.slug} className="border-b border-cream/25">
                <Link href={`/for/${a.slug}/`} className="group flex items-center gap-5 py-5">
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-full font-mono text-[0.6875rem] text-ink transition-transform duration-500 group-hover:scale-125" style={{ background: colorVar(a.color) }}>
                    {pad(i + 1)}
                  </span>
                  <span className="serif text-[clamp(1.15rem,1.9vw,1.6rem)] leading-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                    {a.title}
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
