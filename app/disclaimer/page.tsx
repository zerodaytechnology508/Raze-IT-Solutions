import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Disclaimer for razeitsolutions.com content and case-study results.",
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      updated="July 1, 2026"
      intro="Please read this disclaimer carefully before relying on any content published on razeitsolutions.com."
      sections={[
        {
          heading: "General information only",
          body: [
            "Content on this website — including blog articles, guides and FAQ answers — is provided for general informational purposes. It reflects our professional experience but does not constitute legal, financial or tax advice for your specific situation.",
          ],
        },
        {
          heading: "Results and case studies",
          body: [
            "Case-study figures shown on this website are real results from specific client engagements. They are examples, not guarantees — outcomes depend on your market, budget, starting point, competition and many factors outside any agency's control.",
            "Where performance targets appear in a proposal, only those written commitments are contractual.",
          ],
        },
        {
          heading: "External links",
          body: [
            "This website may link to external sites for convenience. We do not control and are not responsible for the content, policies or practices of third-party websites.",
          ],
        },
        {
          heading: "No professional relationship",
          body: [
            "Reading this website, subscribing to our newsletter or contacting us does not create a client relationship. An engagement begins only when both parties sign a proposal or statement of work.",
          ],
        },
        {
          heading: "Limitation of liability",
          body: [
            "To the fullest extent permitted by law, Raze IT Solutions accepts no liability for loss or damage arising from reliance on information published on this website.",
          ],
        },
      ]}
    />
  );
}
