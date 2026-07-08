"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";

const links = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Journal" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav
          className={cn(
            "flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500",
            scrolled ? "glass-strong shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)]" : "bg-transparent"
          )}
          aria-label="Main navigation"
        >
          <Link href="/" className="group flex items-center gap-2.5" aria-label="Raze IT Solutions — home">
            <span className="relative flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-jade to-mint font-display text-lg font-bold text-ink transition-transform duration-500 group-hover:rotate-[10deg]">
              R
              <span className="absolute inset-0 rounded-xl bg-mint/40 blur-lg opacity-0 transition-opacity group-hover:opacity-100" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-foam">
              Raze<span className="text-mint"> IT</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm transition-colors duration-300",
                    pathname.startsWith(link.href)
                      ? "bg-white/8 text-glow"
                      : "text-sage hover:bg-white/5 hover:text-foam"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Magnetic className="hidden lg:block">
              <Link href="/contact" className={buttonClasses("primary", "sm")}>
                Request a quote
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </Magnetic>
            <button
              className="flex size-10 items-center justify-center rounded-full bg-white/5 text-foam lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-20 z-50 lg:hidden"
          >
            <div className="glass-strong rounded-3xl p-6">
              <ul className="flex flex-col gap-1">
                {links.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <Link
                      href={link.href}
                      className="block rounded-2xl px-4 py-3 font-display text-2xl font-medium text-foam transition-colors hover:bg-white/5 hover:text-glow"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <Link href="/contact" className={buttonClasses("primary", "lg", "mt-5 w-full")}>
                Request a quote
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
