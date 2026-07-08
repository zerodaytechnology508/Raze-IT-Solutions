"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight, Play, ChevronDown } from "lucide-react";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { buttonClasses } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";

const HEADLINE = ["We engineer", "digital experiences", "that outperform."];

export function Hero() {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set("[data-hero-line] > span, [data-hero-fade]", { y: 0, opacity: 1 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(
        "[data-hero-line] > span",
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.12 },
        0.2
      ).fromTo(
        "[data-hero-fade]",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
        0.9
      );
    }, scope);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={scope}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden pt-28 pb-16"
    >
      {/* layered background */}
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(27,156,104,0.16),transparent_70%)]" />
      <HeroCanvas />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6">
        <div data-hero-fade className="mb-7 inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/8 px-4 py-1.5 opacity-0">
          <span className="size-1.5 animate-pulse-dot rounded-full bg-mint" aria-hidden />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-glow">
            Booking projects for Q4 2026
          </span>
        </div>

        <h1 className="font-display text-[clamp(2.6rem,8vw,6.2rem)] font-semibold leading-[1.02] tracking-tight text-foam">
          {HEADLINE.map((line, i) => (
            <span key={i} data-hero-line className="block overflow-hidden pb-1">
              <span className="block will-change-transform">
                {i === 2 ? <span className="text-gradient">{line}</span> : line}
              </span>
            </span>
          ))}
        </h1>

        <p
          data-hero-fade
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-sage opacity-0 sm:text-lg"
        >
          Websites, stores and growth programs built by a senior team that treats your
          revenue like the only metric that matters. WordPress. Shopify. Next.js. Ads. SEO.
        </p>

        <div data-hero-fade className="mt-10 flex flex-col items-center justify-center gap-4 opacity-0 sm:flex-row">
          <Magnetic>
            <Link href="/contact" className={buttonClasses("primary", "lg")}>
              Request a quote
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="/portfolio" className={buttonClasses("ghost", "lg")}>
              <Play className="size-4 fill-current" aria-hidden />
              See our work
            </Link>
          </Magnetic>
        </div>

        <div data-hero-fade className="mt-14 opacity-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-sage/70">
            Trusted by teams shipping on four continents
          </p>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-sage/60" aria-hidden>
        <ChevronDown className="size-5 animate-bounce" />
      </div>
    </section>
  );
}
