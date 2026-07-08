import { Reveal } from "@/components/motion/reveal";
import { SITE } from "@/lib/utils";

export type LegalSection = { heading: string; body: string[] };

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <article className="relative overflow-hidden px-4 pb-24 pt-40 sm:px-6">
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <span className="eyebrow">Legal</span>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-foam sm:text-5xl">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-4 font-mono text-xs uppercase tracking-widest text-sage/70">
            Last updated: {updated}
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="mt-8 leading-relaxed text-sage">{intro}</p>
        </Reveal>

        <div className="mt-10 space-y-10">
          {sections.map((section, i) => (
            <Reveal key={section.heading} delay={0.03 * Math.min(i, 5)}>
              <section>
                <h2 className="font-display text-xl font-semibold text-foam">
                  {i + 1}. {section.heading}
                </h2>
                <div className="mt-3 space-y-3">
                  {section.body.map((p, j) => (
                    <p key={j} className="text-sm leading-[1.85] text-foam/80">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 border-t border-white/8 pt-8 text-sm leading-relaxed text-sage">
            Questions about this policy? Contact us at{" "}
            <a href={`mailto:${SITE.email}`} className="link-underline text-mint">
              {SITE.email}
            </a>
            .
          </p>
        </Reveal>
      </div>
    </article>
  );
}
