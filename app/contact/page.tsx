import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FormButton } from "@/components/Button";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { site, socials, type FormKey } from "@/content/site";
import { CrisisNote } from "@/components/CrisisNote";
import { pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Hope4Youth by email or through our contact, partner, sponsor, and volunteer forms.",
};

const FORM_GUIDE: { key: FormKey; title: string; text: string; hover: string }[] = [
  {
    key: "contact",
    title: "General questions",
    text: "Anything else — questions, ideas, or suggesting a school or community organization for partnership.",
    hover: "hover:bg-periwinkle",
  },
  {
    key: "partner",
    title: "Partner or collaborate",
    text: "For schools, hospitals, mental-health facilities, clinics, community organizations, professionals, and researchers.",
    hover: "hover:bg-coral",
  },
  {
    key: "sponsor",
    title: "Sponsor or donate",
    text: "For businesses and donors interested in funding or supplying Hope4Youth programs.",
    hover: "hover:bg-yellow",
  },
  {
    key: "volunteer",
    title: "Volunteer",
    text: "For students interested in volunteering or starting a chapter.",
    hover: "hover:bg-teal",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s start a *conversation.*"
        intro="Choose the form that fits, or email us directly. Each form opens in a new tab."
        color="coral"
      >
        <FormButton form="contact" />
      </PageHero>

      {/* Email */}
      <section className="pb-20 md:pb-28" aria-label="Email">
        <div className="wrap">
          <Reveal className="border-y border-ink py-10 md:py-14">
            <p className="eyebrow text-ink-soft">Official contact email</p>
            <a
              href={`mailto:${site.email}`}
              className="display link-line mt-4 inline-block break-all text-[clamp(1.5rem,5.2vw,5rem)] !leading-[1.1]"
            >
              {site.email}
            </a>
          </Reveal>
        </div>
      </section>

      {/* Forms */}
      <section aria-label="Forms" className="pb-24 md:pb-32">
        <div className="wrap">
          <SplitWords as="h2" text="Which form *do I use?*" className="display text-[clamp(2.25rem,5.4vw,5.25rem)]" />
          <Reveal stagger=".form-row" each={0.1} className="mt-12 border-t border-ink/25">
            {FORM_GUIDE.map((f, i) => (
              <div
                key={f.key}
                className={`form-row grid gap-4 border-b border-ink/25 px-1 py-7 transition-colors duration-500 sm:px-4 md:grid-cols-12 md:items-center ${f.hover}`}
              >
                <span className="eyebrow md:col-span-1">{pad(i + 1)}</span>
                <h3 className="serif text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight md:col-span-4">{f.title}</h3>
                <p className="text-[0.9375rem] leading-relaxed md:col-span-4">{f.text}</p>
                <div className="md:col-span-3 md:text-right">
                  <FormButton form={f.key} small />
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Social + location + safety */}
      <section className="on-dark bg-ink py-20 text-cream md:py-28" aria-label="Social media and location">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-cream/60">Social media</p>
            <p className="display mt-4 break-all text-[clamp(1.6rem,3.6vw,3.25rem)]">{site.socialHandle}</p>
            <ul className="mt-8 border-t border-cream/25" aria-label="Hope4Youth on social media">
              {socials.map((s) => (
                <li key={s.name} className="border-b border-cream/25">
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Hope4Youth on ${s.name} (opens in a new tab)`}
                    className="group flex min-h-12 items-center justify-between gap-4 py-3 font-medium"
                  >
                    <span className="link-grow">{s.name}</span>
                    <span aria-hidden="true" className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-10 md:col-span-5 md:col-start-8">
            <div>
              <p className="eyebrow text-cream/60">Location</p>
              <p className="serif mt-4 text-[clamp(1.4rem,2.4vw,2rem)] leading-tight">{site.location}</p>
            </div>
            <div className="border-l-2 border-coral pl-5">
              <p className="eyebrow text-coral">Please note</p>
              <CrisisNote className="mt-3" headingClassName="text-cream" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
