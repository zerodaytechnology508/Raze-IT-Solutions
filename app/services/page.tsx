import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { Aurora } from "@/components/sections/aurora";
import { FinalCTA } from "@/components/sections/cta";
import { ServiceIcon } from "@/components/sections/service-icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "WordPress, WooCommerce and Shopify development, landing pages, SEO, Meta & Google Ads, hosting, maintenance, migration, speed optimization and branding.",
};

const comparison = [
  { need: "Content-heavy site your team edits daily", pick: "WordPress Development" },
  { need: "Store with complex shipping, B2B or custom logic", pick: "WooCommerce Stores" },
  { need: "DTC brand that wants apps, speed and simplicity", pick: "Shopify Development" },
  { need: "One conversion goal, ad traffic, launching this month", pick: "Landing Pages" },
  { need: "Credibility site for a growing company", pick: "Business Websites" },
  { need: "Multi-region, multi-language, compliance-bound", pick: "Corporate Websites" },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-16 pt-40 sm:px-6">
        <Aurora variant="intense" />
        <div aria-hidden className="grid-bg absolute inset-0" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">Services</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-foam sm:text-7xl">
              Every discipline your growth <span className="text-gradient">depends on.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sage">
              Fifteen services, one senior team, zero hand-offs to juniors. Pick a card to jump
              straight to the details — timelines, deliverables and the exact stack we&apos;ll use.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Quick nav grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" staggerDelay={0.03}>
          {services.map((s) => (
            <StaggerItem key={s.slug}>
              <a
                href={`#${s.slug}`}
                className="glass card-hover flex h-full items-center gap-3 rounded-2xl p-4 text-sm text-foam"
              >
                <ServiceIcon name={s.icon} className="size-4 shrink-0 text-mint" />
                {s.title}
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Detailed sections */}
      <section className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6">
        {services.map((service, i) => (
          <Reveal key={service.slug}>
            <article
              id={service.slug}
              className="glass card-hover scroll-mt-32 rounded-[2rem] p-8 sm:p-12"
            >
              <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-jade/15 text-mint">
                      <ServiceIcon name={service.icon} className="size-6" />
                    </span>
                    <div>
                      <span className="font-mono text-xs text-sage/70">
                        {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                      </span>
                      <h2 className="font-display text-2xl font-semibold text-foam sm:text-3xl">
                        {service.title}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-6 leading-relaxed text-sage">{service.description}</p>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-sm text-foam/85">
                        <Check className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {service.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/8 bg-ink/40 p-7">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-mint">Deliverables</p>
                    <ul className="mt-4 space-y-2.5">
                      {service.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2.5 text-sm text-foam/85">
                          <span className="size-1.5 rounded-full bg-mint" aria-hidden />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-white/8 pt-5">
                    <span className="inline-flex items-center gap-2 text-sm text-sage">
                      <Clock className="size-4 text-mint" aria-hidden />
                      {service.timeline}
                    </span>
                    <Link href="/contact" className={buttonClasses("primary", "sm")}>
                      Get a quote
                      <ArrowUpRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      {/* Comparison table */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Not sure where to start?"
          title={<>Match your situation to <span className="text-gradient-accent">the right service.</span></>}
        />
        <Reveal>
          <div className="glass overflow-hidden rounded-3xl">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/8 bg-white/[0.03]">
                  <th className="px-6 py-4 font-mono text-xs uppercase tracking-widest text-mint">Your situation</th>
                  <th className="px-6 py-4 font-mono text-xs uppercase tracking-widest text-mint">Start with</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.need} className="border-b border-white/5 transition-colors last:border-0 hover:bg-white/[0.03]">
                    <td className="px-6 py-4 text-foam/90">{row.need}</td>
                    <td className="px-6 py-4 font-medium text-glow">{row.pick}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <FinalCTA />
    </>
  );
}
