import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { Aurora } from "@/components/sections/aurora";
import { FinalCTA } from "@/components/sections/cta";
import { ServiceIcon } from "@/components/sections/service-icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";
import { Marquee } from "@/components/motion/marquee";
import { TiltCard } from "@/components/motion/tilt-card";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  services, stats, clients, projects, processSteps, techStack, whyUs,
  testimonials, pricingTiers, faqs, posts,
} from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Social proof — client marquee */}
      <section className="relative border-y border-white/8 py-10" aria-label="Clients">
        <Marquee>
          {clients.map((client) => (
            <span key={client} className="font-display text-xl font-medium text-sage/50 transition-colors hover:text-sage">
              {client}
            </span>
          ))}
        </Marquee>
      </section>

      {/* Stats */}
      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <Aurora />
        <Stagger className="relative grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="glass card-hover rounded-3xl p-8 text-center">
                <div className="font-display text-5xl font-semibold tracking-tight text-gradient-accent sm:text-6xl">
                  <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
                </div>
                <p className="mt-3 text-sm text-sage">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Services */}
      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow="What we do"
          title={<>Fifteen disciplines. <span className="text-gradient-accent">One obsession.</span></>}
          description="Everything a modern business needs to win online — designed, built and managed by one senior team."
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" staggerDelay={0.06}>
          {services.slice(0, 8).map((service) => (
            <StaggerItem key={service.slug}>
              <Link
                href={`/services#${service.slug}`}
                className="glass card-hover group flex h-full flex-col rounded-3xl p-7"
              >
                <span className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl bg-jade/15 text-mint transition-all duration-500 group-hover:scale-110 group-hover:bg-jade/25">
                  <ServiceIcon name={service.icon} className="size-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-foam">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-sage">{service.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-mint opacity-0 transition-all duration-300 group-hover:opacity-100">
                  Explore <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 text-center" delay={0.2}>
          <Link href="/services" className={buttonClasses("outline", "md")}>
            View all 15 services
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </section>

      {/* Featured work */}
      <section className="relative py-24">
        <Aurora variant="intense" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Featured work"
            title={<>Proof, not <span className="text-gradient-accent">promises.</span></>}
            description="A few recent projects — each one measured before and after, because that's the only honest way to sell this work."
            align="left"
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.1}>
                <TiltCard intensity={5}>
                  <Link
                    href="/portfolio"
                    className="group block overflow-hidden rounded-3xl border border-white/8 bg-white/5"
                  >
                    <div className={`relative flex aspect-[4/3] items-end bg-gradient-to-br ${project.gradient} p-7`}>
                      <div aria-hidden className="grid-bg absolute inset-0 opacity-60" />
                      <div className="relative">
                        <Badge className="mb-3">{project.category}</Badge>
                        <h3 className="font-display text-2xl font-semibold text-foam">{project.title}</h3>
                      </div>
                      <ArrowUpRight className="absolute right-6 top-6 size-6 text-glow opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden />
                    </div>
                    <div className="flex items-center justify-between gap-4 p-6">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-sage/70">{project.before.label} · before</p>
                        <p className="font-display text-xl font-semibold text-sage line-through decoration-jade/60">{project.before.value}</p>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-mint" aria-hidden />
                      <div className="text-right">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-sage/70">{project.after.label} · after</p>
                        <p className="font-display text-xl font-semibold text-glow">{project.after.value}</p>
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10" delay={0.2}>
            <Link href="/portfolio" className={buttonClasses("ghost", "md")}>
              Browse the full portfolio
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Process preview */}
      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow="How we work"
          title={<>A process with <span className="text-gradient-accent">no surprises.</span></>}
          description="Seven stages, published timelines, weekly demos. You always know exactly where your project stands."
        />
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" staggerDelay={0.07}>
          {processSteps.slice(0, 4).map((step) => (
            <StaggerItem key={step.step}>
              <div className="glass card-hover h-full rounded-3xl p-7">
                <span className="font-mono text-sm text-mint">{step.step}</span>
                <h3 className="mt-3 font-display text-xl font-semibold text-foam">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sage">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 text-center" delay={0.2}>
          <Link href="/process" className={buttonClasses("outline", "md")}>
            See all seven stages
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </section>

      {/* Tech stack marquee */}
      <section className="border-y border-white/8 py-12" aria-label="Technology stack">
        <p className="mb-8 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-sage/70">
          The stack we ship with
        </p>
        <Marquee>
          {techStack.map((tech) => (
            <span key={tech} className="glass rounded-full px-6 py-2.5 font-mono text-sm text-sage">
              {tech}
            </span>
          ))}
        </Marquee>
        <Marquee reverse className="mt-4">
          {[...techStack].reverse().map((tech) => (
            <span key={tech} className="glass rounded-full px-6 py-2.5 font-mono text-sm text-sage">
              {tech}
            </span>
          ))}
        </Marquee>
      </section>

      {/* Why us */}
      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <Aurora />
        <SectionHeading
          eyebrow="Why choose us"
          title={<>The unfair advantages <span className="text-gradient-accent">we give you.</span></>}
        />
        <Stagger className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.07}>
          {whyUs.map((item) => (
            <StaggerItem key={item.title}>
              <div className="glass card-hover group h-full rounded-3xl p-8">
                <span className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl bg-mint/12 text-glow transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <ServiceIcon name={item.icon} className="size-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-foam">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sage">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Testimonials */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Client voices"
            title={<>What they say when <span className="text-gradient-accent">the invoices stop.</span></>}
          />
          <Stagger className="grid gap-5 md:grid-cols-2" staggerDelay={0.1}>
            {testimonials.map((t) => (
              <StaggerItem key={t.name}>
                <figure className="glass card-hover h-full rounded-3xl p-8">
                  <div className="mb-5 font-display text-5xl leading-none text-jade" aria-hidden>&ldquo;</div>
                  <blockquote className="text-base leading-relaxed text-foam/90">{t.quote}</blockquote>
                  <figcaption className="mt-6 border-t border-white/8 pt-5">
                    <p className="font-display font-semibold text-foam">{t.name}</p>
                    <p className="mt-0.5 text-sm text-sage">{t.role}</p>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <Aurora />
        <SectionHeading
          eyebrow="Pricing"
          title={<>Honest numbers, <span className="text-gradient-accent">stated upfront.</span></>}
          description="Fixed quotes, milestone payments, no surprise invoices. Here's where most projects land."
        />
        <div className="relative grid gap-6 lg:grid-cols-3">
          {pricingTiers.slice(0, 3).map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.1}>
              <div
                className={`card-hover relative h-full rounded-3xl p-8 ${
                  tier.highlighted
                    ? "border border-mint/40 bg-gradient-to-b from-jade/15 to-white/5 shadow-[0_0_60px_-20px_rgba(68,214,138,0.4)]"
                    : "glass"
                }`}
              >
                {tier.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-mint px-4 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-ink">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold text-foam">{tier.name}</h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-semibold tracking-tight text-glow">{tier.price}</span>
                  <span className="text-sm text-sage">{tier.period}</span>
                </div>
                <p className="mt-3 text-sm text-sage">{tier.description}</p>
                <ul className="mt-6 space-y-2.5">
                  {tier.features.slice(0, 5).map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-foam/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/pricing"
                  className={buttonClasses(tier.highlighted ? "primary" : "ghost", "md", "mt-8 w-full")}
                >
                  See full details
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center" delay={0.2}>
          <Link href="/pricing" className="link-underline text-sm text-mint">
            Compare all five plans, feature by feature →
          </Link>
        </Reveal>
      </section>

      {/* FAQ preview */}
      <section className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow="Questions"
          title={<>Asked before <span className="text-gradient-accent">every project.</span></>}
        />
        <Reveal>
          <Accordion type="single" collapsible>
            {faqs.slice(0, 4).map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
        <Reveal className="mt-8 text-center" delay={0.1}>
          <Link href="/faq" className="link-underline text-sm text-mint">
            Browse all questions →
          </Link>
        </Reveal>
      </section>

      {/* Latest articles */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow="Journal"
          title={<>Notes from <span className="text-gradient-accent">the workshop.</span></>}
          align="left"
        />
        <Stagger className="grid gap-5 md:grid-cols-3" staggerDelay={0.1}>
          {posts.slice(0, 3).map((post) => (
            <StaggerItem key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="glass card-hover group flex h-full flex-col rounded-3xl p-7">
                <div className="flex items-center gap-3">
                  <Badge>{post.category}</Badge>
                  <span className="text-xs text-sage/70">{post.readTime} read</span>
                </div>
                <h3 className="mt-4 flex-1 font-display text-xl font-semibold leading-snug text-foam transition-colors group-hover:text-glow">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sage">{post.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-mint">
                  Read article
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <FinalCTA />
    </>
  );
}
