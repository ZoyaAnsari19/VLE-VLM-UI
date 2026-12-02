import type { Metadata } from "next";
import { EmailLink, LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { BUSINESS, LEGAL_PAGES } from "@/lib/kisan-mitra/business";
import { routes } from "@/lib/kisan-mitra/routes";

const page = LEGAL_PAGES.shipping;

export const metadata: Metadata = {
  title: `${page.title} | ${BUSINESS.appName}`,
  description: page.description,
  alternates: { canonical: page.path },
};

export default function ShippingPolicyPage() {
  return (
    <LegalPage
      icon="globe"
      title={page.title}
      intro={`Everything on ${BUSINESS.appName} is digital. This page explains what you receive and when.`}
    >
      <LegalSection title="1. No physical shipping">
        <p>
          {BUSINESS.appName} sells only digital services and digital products. <strong>We do not ship any physical goods</strong>,
          so there are no shipping charges, courier partners or delivery addresses involved.
        </p>
      </LegalSection>

      <LegalSection title="2. Study material">
        <p>
          Study material is available in your app account as soon as your payment is verified. You can open or download it
          from the study material section after logging in.
        </p>
      </LegalSection>

      <LegalSection title="3. Application status">
        <p>
          After you pay the application fee and it is verified, the status of your application is shown in the app, so you
          can follow each step without waiting for anything by post.
        </p>
      </LegalSection>

      <LegalSection title="4. Delivery time">
        <p>
          Digital items and application status are made available within {BUSINESS.deliveryTime} of successful payment
          verification. Payments made by UPI or bank transfer are verified against the UTR number you submit, so the time
          depends on how quickly the payment is received and matched.
        </p>
      </LegalSection>

      <LegalSection title="5. If you have not received access">
        <p>
          If your payment was made but your material or application status does not appear after {BUSINESS.deliveryTime}, email{" "}
          <EmailLink email={BUSINESS.supportEmail} /> with your registered mobile number and payment reference / UTR
          number. See our <a href={routes.refund()}>Cancellation &amp; Refund Policy</a> for what happens if we cannot
          deliver.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
