import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { SITE } from "@/lib/utils";
import { NewsletterForm } from "@/components/sections/newsletter-form";

const columns = [
  {
    title: "Services",
    links: [
      { label: "WordPress Development", href: "/services#wordpress-development" },
      { label: "WooCommerce Stores", href: "/services#woocommerce-stores" },
      { label: "Shopify Development", href: "/services#shopify-development" },
      { label: "Meta & Google Ads", href: "/services#meta-ads" },
      { label: "SEO", href: "/services#seo" },
      { label: "Speed Optimization", href: "/services#speed-optimization" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our process", href: "/process" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Journal", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Request a quote", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Cookie Policy", href: "/cookie-policy" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Twitter, label: "X (Twitter)", href: "https://x.com" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-32 mx-auto h-64 max-w-3xl rounded-full bg-jade/15 blur-[100px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-jade to-mint font-display text-xl font-bold text-ink">
                R
              </span>
              <span className="font-display text-xl font-semibold tracking-tight text-foam">
                Raze<span className="text-mint"> IT Solutions</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sage">
              A senior web development and growth studio. We design, build and scale digital
              experiences measured against one thing: your revenue.
            </p>
            <div className="mt-7">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-mint">
                Monthly engineering notes
              </p>
              <NewsletterForm />
            </div>
            <div className="mt-7 flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/8 bg-white/5 text-sage transition-all duration-300 hover:-translate-y-1 hover:border-mint/40 hover:text-glow"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-mint">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="link-underline text-sm text-sage transition-colors hover:text-foam"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-7 sm:flex-row">
          <p className="text-xs text-sage/80">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-xs text-sage transition-colors hover:text-glow"
          >
            Chat with us on WhatsApp
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
