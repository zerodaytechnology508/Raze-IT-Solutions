import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Aurora } from "@/components/sections/aurora";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { WorldMap } from "@/components/sections/world-map";
import { buttonClasses } from "@/components/ui/button";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Raze IT Solutions. Tell us what you're building and we'll reply within one business day with an honest read on scope, timeline and budget.",
};

const info = [
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Studio", value: SITE.address },
  { icon: Clock, label: "Response time", value: "Within 1 business day" },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-16 pt-40 sm:px-6">
        <Aurora variant="intense" />
        <div aria-hidden className="grid-bg absolute inset-0" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">Contact</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-foam sm:text-7xl">
              Tell us what you&apos;re <span className="text-gradient">building.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sage">
              No discovery-call gauntlet, no sales scripts. Describe the project and a senior
              team member — the same one who&apos;d build it — replies within one business day.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <div className="flex flex-col gap-5">
            <Reveal delay={0.08}>
              <div className="glass rounded-3xl p-7">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-mint">Reach us directly</p>
                <ul className="mt-5 space-y-4">
                  {info.map(({ icon: Icon, label, value, href }) => (
                    <li key={label} className="flex items-start gap-3.5">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-jade/15 text-mint">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <div>
                        <p className="text-xs text-sage/70">{label}</p>
                        {href ? (
                          <a href={href} className="link-underline text-sm text-foam hover:text-glow">
                            {value}
                          </a>
                        ) : (
                          <p className="text-sm text-foam">{value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses("primary", "md", "mt-7 w-full")}
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Chat on WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="glass rounded-3xl p-7">
                <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-mint">Where we work</p>
                <WorldMap />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Reveal>
          <div className="glass rounded-3xl p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-mint">What happens after you send</p>
            <ol className="mt-6 grid gap-6 sm:grid-cols-3">
              {[
                { n: "01", t: "We read it properly", d: "A senior team member reviews your message — not a bot, not a sales rep." },
                { n: "02", t: "You get an honest reply", d: "Scope, rough budget and timeline within one business day. Sometimes the honest answer is a referral elsewhere." },
                { n: "03", t: "We scope it together", d: "A short call to align, then a fixed written quote. No pressure, no expiry-countdown tricks." },
              ].map((step) => (
                <li key={step.n}>
                  <span className="font-mono text-sm text-mint">{step.n}</span>
                  <h2 className="mt-2 font-display text-lg font-semibold text-foam">{step.t}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-sage">{step.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>
    </>
  );
}
