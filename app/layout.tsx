import type { Metadata } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { ScrollProgress } from "@/components/providers/scroll-progress";
import { CursorGlow } from "@/components/providers/cursor-glow";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SITE } from "@/lib/utils";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Raze IT Solutions — Web Development, E-Commerce & Growth Agency",
    template: "%s — Raze IT Solutions",
  },
  description:
    "Raze IT Solutions designs, builds and scales high-performance websites, WooCommerce and Shopify stores, and revenue-focused Meta, Google Ads and SEO programs.",
  keywords: [
    "web development agency", "WordPress development", "WooCommerce", "Shopify development",
    "landing pages", "SEO agency", "Google Ads management", "Meta Ads agency",
    "website speed optimization", "website maintenance", "branding agency",
  ],
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: "Raze IT Solutions — Web Development, E-Commerce & Growth Agency",
    description:
      "High-performance websites, stores and marketing programs, engineered to move revenue.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Raze IT Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Raze IT Solutions — Web Development, E-Commerce & Growth Agency",
    description:
      "High-performance websites, stores and marketing programs, engineered to move revenue.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE.url },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: SITE.url,
  description:
    "Web development, e-commerce and digital growth agency specializing in WordPress, WooCommerce, Shopify, SEO and paid advertising.",
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  sameAs: [
    "https://facebook.com",
    "https://instagram.com",
    "https://linkedin.com",
  ],
  makesOffer: [
    "WordPress Development", "WooCommerce Stores", "Shopify Development",
    "Landing Pages", "SEO", "Google Ads", "Meta Ads", "Branding",
  ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-L1WE158TY2"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-L1WE158TY2');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <ScrollProgress />
          <CursorGlow />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
