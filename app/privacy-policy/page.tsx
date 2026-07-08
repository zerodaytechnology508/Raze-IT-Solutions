import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Raze IT Solutions collects, uses and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="July 1, 2026"
      intro="Raze IT Solutions ('we', 'us') respects your privacy. This policy explains what information we collect through razeitsolutions.com and our services, why we collect it, and the choices you have."
      sections={[
        {
          heading: "Information we collect",
          body: [
            "Information you provide directly: when you submit our contact form, request a quote, or subscribe to our newsletter, we collect your name, email address, company name, and any project details you choose to share.",
            "Information collected automatically: like most websites, we use analytics tools that collect standard technical data — browser type, device, approximate location (city level), pages visited and time on site. This data is aggregated and does not personally identify you.",
          ],
        },
        {
          heading: "How we use your information",
          body: [
            "We use the information you provide to respond to enquiries, prepare quotes, deliver contracted services, send invoices, and — only if you subscribed — send our monthly newsletter.",
            "We use aggregated analytics data to understand how visitors use our website and to improve its content and performance. We do not sell, rent or trade your personal information to any third party.",
          ],
        },
        {
          heading: "Legal basis for processing",
          body: [
            "We process personal data on the basis of: (a) your consent, which you may withdraw at any time; (b) performance of a contract when you engage our services; and (c) our legitimate interest in operating and improving our business, balanced against your rights.",
          ],
        },
        {
          heading: "Data sharing and processors",
          body: [
            "We share data only with service providers necessary to run our business — such as email delivery, form processing, hosting and analytics providers — each bound by their own privacy commitments and processing data only on our instructions.",
            "We may disclose information if required by law or to protect our legal rights.",
          ],
        },
        {
          heading: "Data retention",
          body: [
            "Enquiry data is retained for up to 24 months after our last contact unless you become a client, in which case records are kept for the duration of our engagement plus any period required for legal and accounting purposes. Newsletter data is kept until you unsubscribe.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            "Depending on your jurisdiction, you may have the right to access, correct, delete, or export your personal data, and to object to or restrict certain processing. To exercise any of these rights, email us and we will respond within 30 days.",
          ],
        },
        {
          heading: "Security",
          body: [
            "We use encryption in transit (HTTPS), access controls and reputable infrastructure providers to protect your data. No method of transmission or storage is 100% secure, but we take reasonable, industry-standard measures.",
          ],
        },
        {
          heading: "Children's privacy",
          body: [
            "Our services are directed at businesses and are not intended for anyone under 18. We do not knowingly collect data from minors.",
          ],
        },
        {
          heading: "Changes to this policy",
          body: [
            "We may update this policy from time to time. Material changes will be reflected in the 'Last updated' date above. Continued use of the website after changes constitutes acceptance.",
          ],
        },
      ]}
    />
  );
}
