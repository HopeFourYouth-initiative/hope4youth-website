import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProgramsExplorer } from "@/components/ProgramsExplorer";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/Marquee";
import { organization } from "@/content/pages";

export const metadata: Metadata = {
  title: "Our Programs",
  description:
    "Care in Kits is launching soon. Pathways to Care, Unmuted, and MindWise are coming soon. No Hope4Youth program is currently active.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Programs"
        title="Four programs, *one* connected network."
        intro={organization.different[0]}
        color="pink"
      />

      <section className="pb-24 md:pb-36" aria-label="Program list">
        <div className="wrap">
          <Reveal className="mb-12 grid gap-6 border-y border-ink/20 py-6 md:grid-cols-12">
            <p className="eyebrow text-ink-soft md:col-span-3">Program status</p>
            <p className="max-w-[62ch] md:col-span-9">
              <strong>None of the programs are active.</strong> Care in Kits is the only program
              launching soon; Pathways to Care, Unmuted, and MindWise are planned and will start later.
              There is no enrollment, referral, or registration at this time.
            </p>
          </Reveal>
          <ProgramsExplorer defaultOpen={null} />
        </div>
      </section>

      <div className="bg-sand py-14 md:py-20">
        <Marquee items={organization.marquee} />
      </div>

      <CtaBand
        title="Help a program *take shape.*"
        text="Schools, healthcare institutions, and community organizations can use the Partner With Us form to ask about Care in Kits ahead of its launch or to talk about future programs."
      />
    </>
  );
}
