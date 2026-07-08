import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { SITE } from "@/lib/utils";

export function FinalCTA() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-[2.5rem] px-6 py-20 text-center sm:px-12 noise">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_120%,rgba(27,156,104,0.35),transparent)]"
          />
          <div aria-hidden className="grid-bg absolute inset-0" />
          <div className="relative">
            <span className="eyebrow justify-center">Start your project</span>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foam sm:text-6xl">
              Your competitors&apos; websites are{" "}
              <span className="text-gradient-accent">already loading.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-sage sm:text-lg">
              Tell us what you&apos;re building. We&apos;ll reply within one business day with an
              honest read on scope, timeline and budget — no pressure, no fog.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Magnetic>
                <Link href="/contact" className={buttonClasses("primary", "lg")}>
                  Request a quote
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses("outline", "lg")}
                >
                  <MessageCircle className="size-4" aria-hidden />
                  WhatsApp us
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
