import type { Metadata } from "next";
import { Aurora } from "@/components/sections/aurora";
import { Reveal } from "@/components/motion/reveal";
import { BlogList } from "@/components/sections/blog-list";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import { FinalCTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Engineering notes from the Raze IT Solutions workshop — performance, development, SEO, design and marketing insights written from real client work.",
};

export default function BlogPage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-16 pt-40 sm:px-6">
        <Aurora variant="intense" />
        <div aria-hidden className="grid-bg absolute inset-0" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">Journal</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-foam sm:text-7xl">
              Notes from <span className="text-gradient">the workshop.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sage">
              No filler, no AI-listicle fog. Everything here comes from real client work —
              the audits, migrations and campaigns we run every week.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <BlogList />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl p-10 text-center">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_60%_100%_at_50%_120%,rgba(27,156,104,0.25),transparent)]"
            />
            <div className="relative">
              <span className="eyebrow justify-center">Newsletter</span>
              <h2 className="mt-4 font-display text-3xl font-semibold text-foam">
                One email a month. <span className="text-gradient-accent">Worth opening.</span>
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-sage">
                The best of what we learned that month — performance findings, ad benchmarks and
                things that broke so yours don&apos;t have to.
              </p>
              <div className="mt-6 flex justify-center">
                <NewsletterForm />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <FinalCTA />
    </>
  );
}
