import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Aurora } from "@/components/sections/aurora";
import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 text-center">
      <Aurora variant="intense" />
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div className="relative">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-mint">Error 404</p>
        <h1 className="mt-4 font-display text-7xl font-semibold tracking-tight text-gradient sm:text-9xl">
          Lost signal.
        </h1>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-sage">
          This page doesn&apos;t exist — or it moved without leaving a redirect,
          which is exactly the kind of thing we fix for a living.
        </p>
        <Link href="/" className={buttonClasses("primary", "lg", "mt-10")}>
          <ArrowLeft className="size-4" aria-hidden />
          Back to home
        </Link>
      </div>
    </section>
  );
}
