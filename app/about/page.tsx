import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Telescope } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { Aurora } from "@/components/sections/aurora";
import { FinalCTA } from "@/components/sections/cta";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";
import { buttonClasses } from "@/components/ui/button";
import { timeline, values, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Raze IT Solutions is a senior web development and growth studio founded in Lahore in 2019, shipping high-performance websites and marketing for clients on four continents.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-16 pt-40 sm:px-6">
        <Aurora variant="intense" />
        <div aria-hidden className="grid-bg absolute inset-0" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">About us</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-foam sm:text-7xl">
              Small team. Senior hands. <span className="text-gradient">Serious output.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sage">
              Raze IT Solutions started in 2019 with two developers and one rule: never ship a slow
              website. Seven years, 240+ projects and four continents later, the rule still holds.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <span className="eyebrow">Our story</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-foam">
              We got tired of agencies that <span className="text-gradient-accent">hide behind jargon.</span>
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-sage">
              <p>
                Both founders spent years inside agencies watching the same pattern: junior teams
                behind senior sales calls, reports designed to confuse, and websites that looked
                fine in a pitch deck and fell apart under real traffic.
              </p>
              <p>
                Raze was built as the opposite of that. Every client works directly with senior
                engineers and designers. Every staging link is shared from week one. Every report
                is written so a busy founder can read it in two minutes and know exactly what
                their money did.
              </p>
              <p>
                Today we&apos;re a team of fourteen — developers, designers, and growth specialists —
                serving clients across the US, UK, UAE, Australia and Pakistan. Small on purpose,
                because quality doesn&apos;t scale the way sales decks pretend it does.
              </p>
            </div>
            <Link href="/contact" className={buttonClasses("outline", "md", "mt-8")}>
              Work with us
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </Reveal>

          <div className="grid gap-5">
            <Reveal direction="left">
              <div className="glass card-hover rounded-3xl p-8">
                <span className="mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-jade/15 text-mint">
                  <Compass className="size-5" aria-hidden />
                </span>
                <h3 className="font-display text-xl font-semibold text-foam">Our mission</h3>
                <p className="mt-3 leading-relaxed text-sage">
                  To make elite-level web engineering and growth marketing accessible to
                  businesses that can&apos;t afford a Silicon Valley agency — without the
                  compromise that usually implies.
                </p>
              </div>
            </Reveal>
            <Reveal direction="left" delay={0.1}>
              <div className="glass card-hover rounded-3xl p-8">
                <span className="mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-mint/12 text-glow">
                  <Telescope className="size-5" aria-hidden />
                </span>
                <h3 className="font-display text-xl font-semibold text-foam">Our vision</h3>
                <p className="mt-3 leading-relaxed text-sage">
                  A web where speed, accessibility and honesty are the default — and where
                  &ldquo;agency&rdquo; stops being a word founders say with a sigh.
                </p>
              </div>
            </Reveal>
            <Reveal direction="left" delay={0.2}>
              <div className="grid grid-cols-2 gap-5">
                {stats.slice(0, 2).map((stat) => (
                  <div key={stat.label} className="glass rounded-3xl p-6 text-center">
                    <div className="font-display text-4xl font-semibold text-gradient-accent">
                      <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
                    </div>
                    <p className="mt-2 text-xs text-sage">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-20">
        <Aurora />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="What we believe"
            title={<>Values we&apos;d rather lose a deal <span className="text-gradient-accent">than break.</span></>}
          />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" staggerDelay={0.08}>
            {values.map((value, i) => (
              <StaggerItem key={value.title}>
                <div className="glass card-hover h-full rounded-3xl p-7">
                  <span className="font-mono text-sm text-mint">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-foam">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sage">{value.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Milestones"
          title={<>Seven years, <span className="text-gradient-accent">measured honestly.</span></>}
        />
        <div className="relative ml-4 border-l border-white/10 pl-10 sm:ml-8">
          {timeline.map((item, i) => (
            <Reveal key={item.year} delay={i * 0.06} className="relative pb-12 last:pb-0">
              <span
                aria-hidden
                className="absolute -left-[46px] top-1 flex size-4 items-center justify-center rounded-full border border-mint/50 bg-ink sm:-left-[46px]"
              >
                <span className="size-1.5 rounded-full bg-mint animate-pulse-dot" />
              </span>
              <span className="font-mono text-sm text-mint">{item.year}</span>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-foam">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-sage">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
