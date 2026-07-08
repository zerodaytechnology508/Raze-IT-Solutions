import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms governing use of the Raze IT Solutions website and services.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="July 1, 2026"
      intro="These terms govern your use of razeitsolutions.com and, together with a signed proposal or statement of work, any services we provide. By using this website or engaging our services, you agree to these terms."
      sections={[
        {
          heading: "Services and scope",
          body: [
            "Each engagement is defined by a written proposal or statement of work specifying deliverables, timeline and price. Work outside that scope is quoted separately before we begin it — we never invoice for surprises.",
          ],
        },
        {
          heading: "Payments",
          body: [
            "Unless otherwise agreed in writing, standard projects are invoiced 40% on commencement, 40% on design approval, and 20% on launch. Retainers are invoiced monthly in advance. Invoices are due within 14 days.",
            "We may pause work on accounts more than 14 days overdue after written notice.",
          ],
        },
        {
          heading: "Client responsibilities",
          body: [
            "Timely delivery of content, feedback and approvals is essential to hitting published timelines. Delays in client-side inputs may shift delivery dates proportionally.",
            "You warrant that all materials you supply (text, images, logos, data) are owned by you or properly licensed, and you indemnify us against third-party claims arising from supplied materials.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "Upon full payment, all deliverables created specifically for you — designs, code, content — are assigned to you. We retain rights to pre-existing tools, libraries and know-how, which are licensed to you for use within the deliverables.",
            "We may display completed work in our portfolio unless you request otherwise in writing.",
          ],
        },
        {
          heading: "Revisions",
          body: [
            "Each package includes the number of revision rounds stated in your proposal. A revision round is a consolidated set of feedback on a delivered milestone. Additional rounds are billed at our standard hourly rate, quoted in advance.",
          ],
        },
        {
          heading: "Third-party services",
          body: [
            "Websites depend on third-party services (hosting, domains, plugins, payment gateways, ad platforms). We are not responsible for changes, outages or pricing decisions made by third parties, though we will always help you respond to them.",
          ],
        },
        {
          heading: "Warranties and liability",
          body: [
            "We warrant deliverables will materially conform to the agreed specification for 30 days after launch (or the support window in your package, if longer) and will fix non-conformities at no charge.",
            "To the maximum extent permitted by law, our total liability under any engagement is limited to the fees paid for that engagement, and we are not liable for indirect or consequential losses including lost profits or data.",
          ],
        },
        {
          heading: "Termination",
          body: [
            "Either party may terminate an engagement with 14 days' written notice. You remain liable for work completed and costs committed up to the termination date; we will hand over all completed work upon settlement.",
          ],
        },
        {
          heading: "Governing law",
          body: [
            "These terms are governed by the laws of Pakistan. Disputes will first be addressed in good-faith negotiation before any formal proceedings.",
          ],
        },
      ]}
    />
  );
}
