import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Raze IT Solutions refund and cancellation policy for projects and retainers.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      updated="July 1, 2026"
      intro="We'd rather earn your satisfaction than argue about refunds — but a clear policy protects both sides. Here's exactly how refunds and cancellations work."
      sections={[
        {
          heading: "Project deposits",
          body: [
            "The initial 40% deposit reserves your slot in our production calendar and funds discovery and planning. It becomes non-refundable once discovery work has begun. If you cancel before any work starts, we refund the deposit minus any payment-processing fees.",
          ],
        },
        {
          heading: "Mid-project cancellation",
          body: [
            "If you cancel after work has begun, you pay for work completed to date at the milestone rates in your proposal. Any payments exceeding completed work are refunded within 14 days, and all completed work is handed over to you.",
          ],
        },
        {
          heading: "Post-delivery",
          body: [
            "Once a milestone is approved in writing, payments for that milestone are non-refundable. This is why our process includes staging links and weekly demos — you approve work you have actually seen, not descriptions of it.",
          ],
        },
        {
          heading: "Retainers and subscriptions",
          body: [
            "Monthly retainers (maintenance, SEO, ads management, hosting) can be cancelled with 30 days' written notice. The current billing month is not refundable; no further months are charged after the notice period ends.",
          ],
        },
        {
          heading: "Our satisfaction commitment",
          body: [
            "If a deliverable does not materially match the agreed specification, tell us within the support window and we will fix it at no charge. If we cannot fix a genuine non-conformity, we will refund the affected milestone — that has happened rarely, and we intend to keep it that way.",
          ],
        },
        {
          heading: "How to request a refund",
          body: [
            "Email us with your project reference and the reason for the request. We acknowledge within 2 business days and resolve within 14. Approved refunds are returned via the original payment method.",
          ],
        },
      ]}
    />
  );
}
