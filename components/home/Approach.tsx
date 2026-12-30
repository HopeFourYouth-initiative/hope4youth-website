import Link from "next/link";
import { organization } from "@/content/pages";
import { programs } from "@/content/programs";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { Draw } from "@/components/motion/Draw";
import { StatusPill } from "@/components/StatusPill";
import { colorVar, pad } from "@/lib/utils";

// Order of the four strands (matches the homepage priorities in the reference document)
const ORDER = ["unmuted", "mindwise", "care-in-kits", "pathways-to-care"];
const STRAND_X = [150, 450, 750, 1050];

/**
 * APPROACH CHAPTER
 * Four strands — awareness, education, resources, access to care — each tied
 * to a planned program, weave into one coordinated network.
 */
export function Approach() {
  const strands = ORDER.map((slug) => programs.find((p) => p.slug === slug)!);

  return (
    <section className="relative bg-sand pb-10 pt-24 md:pt-40" aria-label="Our approach">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="eyebrow flex items-center gap-3 text-ink-soft md:col-span-3">
            <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
            Our approach
          </p>
          <div className="md:col-span-9">
            <SplitWords
              as="h2"
              text="We don’t stop at *raising awareness.*"
              className="display max-w-[14ch] text-[clamp(2.5rem,6.6vw,6.5rem)]"
            />
            <Reveal className="mt-8 max-w-[56ch] text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed">
              <p>{organization.different[0]}</p>
            </Reveal>
          </div>
        </div>

        {/* Four strands */}
        <Reveal stagger=".strand" each={0.12} className="mt-16 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          {strands.map((p, i) => (
            <div key={p.slug} className="strand flex flex-col">
              <div className="flex items-center gap-3">
                <span className="h-4 w-4 rounded-full" style={{ background: colorVar(p.color) }} aria-hidden="true" />
                <span className="eyebrow text-ink-soft">Strand {pad(i + 1)}</span>
              </div>
              <h3 className="serif mt-4 text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.05]">{p.strand}</h3>
              <p className="mt-3 text-[0.9375rem] text-ink-soft">{p.tagline}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                <Link href={`/programs/${p.slug}/`} className="link-line font-semibold">
                  {p.name}
                </Link>
                <StatusPill status={p.status} />
              </div>
              <span className="mt-6 hidden h-10 w-[3px] rounded-full lg:block" style={{ background: colorVar(p.color), marginLeft: "0.4rem" }} aria-hidden="true" />
            </div>
          ))}
        </Reveal>

        {/* The strands converge (drawn as you scroll) */}
        <Draw scrub start="top 85%" end="bottom 60%" each={0.05} className="hidden lg:block">
          <svg viewBox="0 0 1200 240" className="h-auto w-full" fill="none" aria-hidden="true">
            {STRAND_X.map((x, i) => (
              <path
                key={x}
                data-draw
                pathLength={1}
                strokeDasharray="1 2"
                d={`M${x - 140} 0 C ${x - 140} 130, 600 70, 600 205`}
                stroke={colorVar(strands[i].color)}
                strokeWidth="6"
                strokeLinecap="round"
              />
            ))}
            <circle data-pop cx="600" cy="212" r="16" fill="var(--color-ink)" />
          </svg>
        </Draw>

        <Reveal className="mx-auto mt-10 max-w-[30ch] text-center lg:mt-4">
          <p className="display text-[clamp(1.9rem,4vw,3.5rem)]">
            One <em className="text-coral-deep">coordinated</em> network of programs.
          </p>
        </Reveal>

        <Reveal stagger="p" className="mt-14 grid gap-8 border-t border-ink/15 pt-10 md:mt-20 md:grid-cols-12">
          <p className="text-[1.0625rem] leading-relaxed md:col-span-5 md:col-start-2">{organization.different[1]}</p>
          <p className="text-[1.0625rem] leading-relaxed md:col-span-5">{organization.different[2]}</p>
        </Reveal>
      </div>
    </section>
  );
}
