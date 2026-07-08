import type { Metadata } from "next";
import { SectionHeading } from "@/components/sections/section-heading";
import { Aurora } from "@/components/sections/aurora";
import { FinalCTA } from "@/components/sections/cta";
import { Reveal } from "@/components/motion/reveal";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Case studies from Raze IT Solutions — e-commerce rebuilds, corporate platforms, web apps and marketing programs, each measured before and after.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-16 pt-40 sm:px-6">
        <Aurora variant="intense" />
        <div aria-hidden className="grid-bg absolute inset-0" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">Portfolio</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-foam sm:text-7xl">
              Work that survives <span className="text-gradient">measurement.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sage">
              Every case study below shows the numbers before we arrived and after we shipped.
              If a project can&apos;t be measured, we don&apos;t list it.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <PortfolioGrid />
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <SectionHeading
          eyebrow="Your project next"
          title={<>The next before/after on this page <span className="text-gradient-accent">could be yours.</span></>}
          description="Most engagements start with a short call where we look at your current numbers and tell you honestly what's achievable."
        />
      </section>

      <FinalCTA />
    </>
  );
}
