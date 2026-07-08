import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarClock } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { Aurora } from "@/components/sections/aurora";
import { FinalCTA } from "@/components/sections/cta";
import { Reveal } from "@/components/motion/reveal";
import { buttonClasses } from "@/components/ui/button";
import { processSteps } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "The seven-stage process behind every Raze IT Solutions project — discovery, planning, design, development, testing, deployment and maintenance. Published timelines, weekly demos, no surprises.",
};

const promises = [
  "A dated project plan in week one — and 94% of launches hit it",
  "Staging links you can open any time, from the first sprint",
  "Weekly demos with honest changelogs, never status theatre",
  "One senior point of contact from kickoff to launch",
];

export default function ProcessPage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-16 pt-40 sm:px-6">
        <Aurora variant="intense" />
        <div aria-hidden className="grid-bg absolute inset-0" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">Our process</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-foam sm:text-7xl">
              Seven stages. Zero <span className="text-gradient">black boxes.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sage">
              Most project anxiety comes from not knowing what&apos;s happening. So we published
              the entire machine — every stage, what happens inside it, and how long it takes.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Steps timeline */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="relative ml-4 border-l border-white/10 pl-10 sm:ml-10 sm:pl-14">
          {processSteps.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.05} className="relative pb-14 last:pb-0">
              <span
                aria-hidden
                className="absolute -left-[59px] top-0 flex size-10 items-center justify-center rounded-2xl border border-mint/30 bg-pine font-mono text-sm text-glow shadow-[0_0_24px_-6px_rgba(68,214,138,0.5)] sm:-left-[75px] sm:size-12"
              >
                {step.step}
              </span>
              <div className="glass card-hover rounded-3xl p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-2xl font-semibold text-foam">{step.title}</h2>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-mint">
                    <CalendarClock className="size-3.5" aria-hidden />
                    {step.duration}
                  </span>
                </div>
                <p className="mt-4 leading-relaxed text-sage">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Promises */}
      <section className="relative py-16">
        <Aurora />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our commitments"
            title={<>What every stage <span className="text-gradient-accent">guarantees you.</span></>}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {promises.map((promise, i) => (
              <Reveal key={promise} delay={i * 0.07}>
                <div className="glass card-hover flex h-full items-start gap-4 rounded-3xl p-6">
                  <span className="font-mono text-sm text-mint">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-sm leading-relaxed text-foam/90">{promise}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center" delay={0.2}>
            <Link href="/contact" className={buttonClasses("primary", "lg")}>
              Start stage one
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
