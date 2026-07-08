import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Aurora } from "@/components/sections/aurora";
import { Reveal } from "@/components/motion/reveal";
import { FaqList } from "@/components/sections/faq-list";
import { buttonClasses } from "@/components/ui/button";
import { FinalCTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to the questions we hear before every project — timelines, pricing, technology choices, SEO, ads budgets and post-launch support.",
};

export default function FaqPage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-16 pt-40 sm:px-6">
        <Aurora variant="intense" />
        <div aria-hidden className="grid-bg absolute inset-0" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">FAQ</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-foam sm:text-7xl">
              Everything clients ask <span className="text-gradient">before signing.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sage">
              Straight answers, written the way we&apos;d say them on a call. Search below or
              browse by category.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <FaqList />
        <Reveal className="mt-12 text-center" delay={0.1}>
          <p className="text-sm text-sage">Didn&apos;t find your question?</p>
          <Link href="/contact" className={buttonClasses("outline", "md", "mt-4")}>
            Ask us directly
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </section>

      <FinalCTA />
    </>
  );
}
