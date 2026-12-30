"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { programs } from "@/content/programs";
import { StatusPill } from "./StatusPill";
import { ProgramGlyph } from "./ProgramGlyph";
import { Reveal } from "./motion/Reveal";
import { colorVar, cx, pad } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Interactive list of programs.
 * Hover (or focus) washes a row in the program's color; click opens its details.
 * This only reveals information — there is no enrollment or sign-up functionality.
 */
export function ProgramsExplorer({ defaultOpen = 0 }: { defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <Reveal stagger=".program-row" each={0.1} className="border-t border-ink/20">
      {programs.map((p, i) => {
        const isOpen = open === i;
        return (
          <div
            key={p.slug}
            className="program-row group relative border-b border-ink/20"
            style={{ ["--accent" as string]: colorVar(p.color) }}
          >
            {/* color wash */}
            <span
              aria-hidden="true"
              className={cx(
                "absolute inset-0 origin-bottom bg-[var(--accent)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                isOpen ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100 group-focus-within:scale-y-100",
              )}
            />

            <h3 className="relative">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`program-panel-${p.slug}`}
                id={`program-button-${p.slug}`}
                className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 px-1 py-6 text-left sm:px-4 md:gap-x-8 md:py-8"
              >
                <span className="eyebrow self-start pt-2 md:pt-4">{pad(i + 1)}</span>
                <span className="display text-[clamp(2.1rem,6.4vw,5.75rem)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:group-hover:translate-x-5">
                  {p.name}
                </span>
                <span className="flex items-center gap-4 md:gap-6">
                  <span className="hidden sm:block">
                    <StatusPill status={p.status} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative grid h-10 w-10 flex-none place-items-center rounded-full border-[1.5px] border-ink md:h-12 md:w-12"
                  >
                    <span className="absolute h-[1.5px] w-4 bg-ink" />
                    <span
                      className={cx(
                        "absolute h-4 w-[1.5px] bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        isOpen && "rotate-90",
                      )}
                    />
                  </span>
                </span>
                <span className="col-start-2 sm:hidden">
                  <StatusPill status={p.status} />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`program-panel-${p.slug}`}
                  role="region"
                  aria-labelledby={`program-button-${p.slug}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="relative overflow-hidden"
                >
                  <div className="grid gap-8 px-1 pb-10 sm:px-4 md:grid-cols-12 md:pb-14">
                    <div className="md:col-span-6 md:col-start-2">
                      <p className="serif text-[clamp(1.35rem,2.4vw,2rem)] italic leading-tight">
                        {p.tagline}
                      </p>
                      <p className="mt-5 max-w-[52ch] text-[1.0625rem]">{p.summary}</p>
                      <p className="mt-5 max-w-[52ch] border-l-2 border-ink pl-4 text-sm font-medium">
                        {p.notice}
                      </p>
                      <Link
                        href={`/programs/${p.slug}/`}
                        className="link-line mt-7 inline-block font-semibold"
                      >
                        Read about {p.name}
                      </Link>
                    </div>
                    <motion.div
                      initial={{ rotate: -14, scale: 0.8, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      transition={{ duration: 1, ease: EASE, delay: 0.1 }}
                      className="hidden md:col-span-3 md:col-start-9 md:block"
                    >
                      <ProgramGlyph slug={p.slug} className="ml-auto h-44 w-44" />
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </Reveal>
  );
}
