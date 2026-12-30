import { FormButton, Button } from "./Button";
import { SplitWords } from "./motion/SplitWords";
import { Reveal } from "./motion/Reveal";
import { Draw } from "./motion/Draw";
import { partnership } from "@/content/pages";

/**
 * The closing "Partner With Us" call to action used at the bottom of pages.
 */
export function CtaBand({
  title = "Let’s bridge the gap, *together.*",
  text = partnership.formExplainer,
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-coral text-ink">
      <Draw className="pointer-events-none absolute inset-0" scrub start="top 90%" end="bottom 80%" each={0.2}>
        <svg viewBox="0 0 1440 700" preserveAspectRatio="none" className="h-full w-full" fill="none" aria-hidden="true">
          <path
            data-draw
            pathLength={1}
            strokeDasharray="1 2"
            d="M-40 120 C 300 20, 420 420, 760 330 S 1120 80, 1480 260"
            stroke="var(--color-yellow)"
            strokeOpacity="0.55"
            strokeWidth="26"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            data-draw
            pathLength={1}
            strokeDasharray="1 2"
            d="M-40 560 C 260 640, 520 300, 800 470 S 1200 660, 1480 430"
            stroke="var(--color-ink)"
            strokeOpacity="0.35"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </Draw>

      <div className="wrap relative py-24 md:py-40">
        <p className="eyebrow flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-ink" aria-hidden="true" />
          Partner With Us
        </p>
        <SplitWords
          text={title}
          emClassName="em text-cream"
          className="display mt-6 max-w-[13ch] text-[clamp(3rem,10vw,10rem)]"
        />
        <Reveal className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12">
          <p className="max-w-[54ch] text-[1.0625rem] font-medium md:col-span-6 md:col-start-7">
            {text}
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:col-start-7">
            <FormButton form="partner" />
            <Button href="/contact/" variant="outline">
              Contact Us
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
