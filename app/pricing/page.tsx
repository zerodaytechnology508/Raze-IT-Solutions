import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { Aurora } from "@/components/sections/aurora";
import { FinalCTA } from "@/components/sections/cta";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { buttonClasses } from "@/components/ui/button";
import { pricingTiers, featureMatrix, faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent, fixed-quote pricing for websites, e-commerce stores and growth programs. Milestone payments, no hidden costs, honest scope.",
};

function MatrixValue({ value }: { value: string | boolean }) {
  if (value === true) return <Check className="mx-auto size-4 text-mint" aria-label="Included" />;
  if (value === false) return <Minus className="mx-auto size-4 text-sage/40" aria-label="Not included" />;
  return <span className="text-foam/90">{value}</span>;
}

export default function PricingPage() {
  const pricingFaqs = faqs.filter((f) => f.category === "Pricing");

  return (
    <>
      <section className="relative overflow-hidden px-4 pb-16 pt-40 sm:px-6">
        <Aurora variant="intense" />
        <div aria-hidden className="grid-bg absolute inset-0" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">Pricing</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-foam sm:text-7xl">
              Numbers you can plan a <span className="text-gradient">business around.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sage">
              Fixed quotes before you sign. Milestone payments — 40% to start, 40% at design
              approval, 20% at launch. The only surprises we ship are good ones.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Tier cards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-5" staggerDelay={0.07}>
          {pricingTiers.map((tier) => (
            <StaggerItem key={tier.name} className="h-full">
              <div
                className={`card-hover relative flex h-full flex-col rounded-3xl p-7 ${
                  tier.highlighted
                    ? "border border-mint/40 bg-gradient-to-b from-jade/15 to-white/5 shadow-[0_0_60px_-20px_rgba(68,214,138,0.4)]"
                    : "glass"
                }`}
              >
                {tier.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-mint px-4 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-ink">
                    Most popular
                  </span>
                )}
                <h2 className="font-display text-lg font-semibold text-foam">{tier.name}</h2>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-display text-3xl font-semibold tracking-tight text-glow">{tier.price}</span>
                  {tier.period && <span className="text-xs text-sage">{tier.period}</span>}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-sage">{tier.description}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-foam/85">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-mint" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={buttonClasses(tier.highlighted ? "primary" : "ghost", "sm", "mt-7 w-full")}
                >
                  {tier.cta}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Feature matrix */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Compare plans"
          title={<>Every feature, <span className="text-gradient-accent">side by side.</span></>}
        />
        <Reveal>
          <div className="glass overflow-x-auto rounded-3xl">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/8 bg-white/[0.03]">
                  <th className="px-6 py-4 font-mono text-xs uppercase tracking-widest text-mint">Feature</th>
                  {featureMatrix.columns.map((col) => (
                    <th key={col} className="px-4 py-4 text-center font-display text-sm font-semibold text-foam">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {featureMatrix.rows.map((row) => (
                  <tr key={row.feature} className="border-b border-white/5 transition-colors last:border-0 hover:bg-white/[0.03]">
                    <td className="px-6 py-4 text-foam/90">{row.feature}</td>
                    {row.values.map((value, i) => (
                      <td key={i} className="px-4 py-4 text-center">
                        <MatrixValue value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <Reveal className="mt-6 text-center" delay={0.1}>
          <p className="text-sm text-sage">
            Need something between plans? <Link href="/contact" className="link-underline text-mint">Ask for a custom quote</Link> — most of our projects are.
          </p>
        </Reveal>
      </section>

      {/* Pricing FAQs */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Pricing questions"
          title={<>Before you <span className="text-gradient-accent">budget.</span></>}
        />
        <Reveal>
          <Accordion type="single" collapsible>
            {pricingFaqs.map((faq, i) => (
              <AccordionItem key={i} value={`pfaq-${i}`}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>

      <FinalCTA />
    </>
  );
}
