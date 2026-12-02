import type { Metadata } from "next";
import { EmailLink, LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { BUSINESS, LEGAL_PAGES } from "@/lib/kisan-mitra/business";
import { routes } from "@/lib/kisan-mitra/routes";

const page = LEGAL_PAGES.refund;

export const metadata: Metadata = {
  title: `${page.title} | ${BUSINESS.appName}`,
  description: page.description,
  alternates: { canonical: page.path },
};

// Every [BRACKETED] rule below is a business decision that has not been made yet.
// Replace each with the real rule before the page goes live.
export default function RefundPolicyPage() {
  return (
    <LegalPage
      icon="rupee"
      title={page.title}
      intro="When you can cancel an application or purchase, when a refund is given, and how to ask for one."
    >
      <LegalSection title="1. Application (form) fee">
        <p>
          The application fee is paid so that we can process your form for the exam. Once your application has been
          submitted, [REFUND RULE: is the form fee refundable after submission? Yes / No / Partly — state it here].
        </p>
        <p>The fee will be refunded in these cases:</p>
        <ul>
          <li>
            <strong>Duplicate payment:</strong> [REFUND RULE: e.g. the extra amount is refunded in full / not refunded].
          </li>
          <li>
            <strong>Application rejected by us:</strong> [REFUND RULE: e.g. refunded in full / minus processing charges / not refunded].
          </li>
          <li>
            <strong>Exam cancelled by the exam authority:</strong> [REFUND RULE: refunded / not refunded / depends on the
            authority].
          </li>
          <li>
            <strong>Payment debited but application not created:</strong> [REFUND RULE].
          </li>
        </ul>
        <p>
          A fee is not refunded if the application was rejected because of wrong or false information or documents, or
          [OTHER NON-REFUNDABLE CASES].
        </p>
      </LegalSection>

      <LegalSection title="2. Digital study material">
        <p>
          Study material is a digital product that is available in the app as soon as your payment is verified. Once you
          have downloaded or opened it, [REFUND RULE: is it refundable after access? Yes / No]. If the material cannot be
          opened or is not the item you bought, [REFUND RULE: e.g. we will fix it or refund it within N days].
        </p>
      </LegalSection>

      <LegalSection title="3. Cancellation">
        <p>
          You may ask to cancel an application or purchase [CANCELLATION RULE: until when, e.g. before the application is
          submitted to the authority / within N hours of payment]. After that period, cancellation is not possible.
        </p>
      </LegalSection>

      <LegalSection title="4. How long a refund takes and how it is paid">
        <ul>
          <li>
            Once a refund is approved, it is processed within {BUSINESS.refundTime}.
          </li>
          <li>
            [REFUND METHOD: the refund goes back to the original payment source / by bank transfer to the account you
            give us]. Your bank may take extra time to show it in your statement.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="5. How to request a refund">
        <p>
          Email <EmailLink email={BUSINESS.refundEmail} /> with your registered mobile number, application ID, payment
          reference / UTR number, the amount and the reason for your request. We will reply with a decision within
          [N working days]. You can also reach us through our <a href={routes.contact()}>Contact Us</a> page.
        </p>
      </LegalSection>

      <LegalSection title="6. Related policies">
        <p>
          See also our <a href={routes.terms()}>Terms &amp; Conditions</a>,{" "}
          <a href={routes.shipping()}>Shipping &amp; Delivery Policy</a> and <a href={routes.privacy()}>Privacy Policy</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
