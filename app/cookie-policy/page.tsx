import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Raze IT Solutions uses cookies and similar technologies.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      updated="July 1, 2026"
      intro="This policy explains what cookies are, which ones this website uses, and how you can control them."
      sections={[
        {
          heading: "What cookies are",
          body: [
            "Cookies are small text files stored on your device by your browser. They help websites remember information about your visit — from keeping you logged in to understanding which pages are most useful.",
          ],
        },
        {
          heading: "Cookies we use",
          body: [
            "Strictly necessary cookies: required for core site functionality such as security and load balancing. These cannot be switched off.",
            "Analytics cookies: we use privacy-respecting analytics to measure visits, traffic sources and page performance in aggregate. This helps us improve the site. No personally identifying profiles are built.",
            "Marketing cookies: if we run advertising campaigns, platforms such as Google or Meta may set cookies to measure campaign effectiveness. These are only active where consent is required and given.",
          ],
        },
        {
          heading: "Third-party cookies",
          body: [
            "Some embedded content (for example maps or videos) may set cookies from third-party domains. These are governed by the respective third party's own cookie policy.",
          ],
        },
        {
          heading: "Managing cookies",
          body: [
            "You can control or delete cookies through your browser settings — all major browsers let you block cookies entirely, block third-party cookies, or clear cookies on exit. Blocking strictly necessary cookies may affect site functionality.",
            "You can also opt out of analytics tracking using browser extensions or the 'Do Not Track' setting, which we honour.",
          ],
        },
        {
          heading: "Changes",
          body: [
            "We may update this policy as our use of cookies changes. The 'Last updated' date above reflects the latest revision.",
          ],
        },
      ]}
    />
  );
}
