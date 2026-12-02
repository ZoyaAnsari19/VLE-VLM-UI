import type { Metadata } from "next";
import { EmailLink, LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { BUSINESS, LEGAL_PAGES } from "@/lib/kisan-mitra/business";
import { routes } from "@/lib/kisan-mitra/routes";

const page = LEGAL_PAGES.terms;

export const metadata: Metadata = {
  title: `${page.title} | ${BUSINESS.appName}`,
  description: page.description,
  alternates: { canonical: page.path },
};

export default function TermsPage() {
  return (
    <LegalPage
      icon="fileText"
      title={page.title}
      intro={`These terms govern your use of ${BUSINESS.appName}. Please read them before you register, apply or pay.`}
    >
      <LegalSection title="1. About these terms">
        <p>
          {BUSINESS.appName} is operated by <strong>{BUSINESS.legalName}</strong>, {BUSINESS.registeredAddress}
          (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By creating an account, applying for an exam, making a payment or otherwise
          using the app or website, you agree to these Terms &amp; Conditions and to our{" "}
          <a href={routes.privacy()}>Privacy Policy</a>. If you do not agree, please do not use the service.
        </p>
      </LegalSection>

      <LegalSection title="2. What the service is">
        <p>
          {BUSINESS.appName} helps candidates fill in application forms for government and competitive exams, pay the
          applicable fees, track their application status and buy digital study material. We provide the tools and support;
          we do not run the exams themselves (see section 5).
        </p>
      </LegalSection>

      <LegalSection title="3. Eligibility and your account">
        <ul>
          <li>You must be 18 years or older, or use the service together with a parent or legal guardian who agrees to these terms.</li>
          <li>You log in with your mobile number and a one-time password (OTP). Keep your phone and OTP private and do not share them.</li>
          <li>You are responsible for everything done through your account. Tell us at once if you think it is being misused.</li>
          <li>You must meet the eligibility conditions of the exam you apply for. We do not decide eligibility; the exam authority does.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Your responsibilities">
        <ul>
          <li>Give correct, complete and truthful information, and upload only genuine documents that belong to you.</li>
          <li>Keep your details up to date until your application is closed.</li>
          <li>Do not upload forged, altered or someone else&rsquo;s documents, impersonate anyone, or misuse the service.</li>
          <li>Do not attempt to hack, overload or reverse-engineer the app, or access data that is not yours.</li>
        </ul>
        <p>
          If any information or document turns out to be false or incomplete, your application may be rejected or cancelled,
          and fees already paid may not be refunded (see our <a href={routes.refund()}>Refund Policy</a>).
        </p>
      </LegalSection>

      <LegalSection title="5. We are not the exam conducting body">
        <p>
          <strong>
            {BUSINESS.appName} is not the exam conducting body and does not conduct, evaluate or control any exam.
          </strong>{" "}
          Decisions about exam dates, admit cards, centres, results, cut-offs, selection and appointment are taken only by
          the concerned recruiting authority or exam conducting body. We cannot guarantee that any application will be
          accepted, that you will be called for an exam, or that you will be selected. Please check the official notification
          of the exam for final and authoritative information.
        </p>
      </LegalSection>

      <LegalSection title="6. Fees and prices">
        <ul>
          <li>All amounts are in Indian Rupees (INR). [CONFIRM: are prices inclusive or exclusive of GST / other charges?]</li>
          <li>
            <strong>Application / form fee:</strong> the fee shown for an exam is paid when you submit your application.
          </li>
          <li>
            <strong>Study material:</strong> each item is priced on its page and is charged when you buy it.
          </li>
          <li>
            Your application moves forward only after we have verified your payment. Until then it stays pending.
          </li>
          <li>We may change prices at any time. The price shown when you pay is the price you pay.</li>
        </ul>
      </LegalSection>

      <LegalSection title="7. Payment methods">
        <p>
          At present you can pay by UPI or bank transfer. After paying, you enter the transaction reference (UTR) and may
          upload a payment screenshot, and we verify the payment against our bank records. Online payment through Razorpay
          is coming soon; when it is live, payments will be processed by Razorpay under its own terms. Payments that cannot
          be matched to a valid UTR may be delayed or rejected. Refunds, where applicable, are governed by our{" "}
          <a href={routes.refund()}>Cancellation &amp; Refund Policy</a>.
        </p>
      </LegalSection>

      <LegalSection title="8. Intellectual property">
        <p>
          All study material, text, design, logos and software on {BUSINESS.appName} belong to us or our licensors and are
          protected by copyright and other laws. When you buy study material, you get a personal, non-transferable licence
          to use it for your own preparation. You may not copy, share, upload elsewhere, resell, or otherwise distribute it,
          in whole or in part.
        </p>
      </LegalSection>

      <LegalSection title="9. Suspension or blocking of accounts">
        <p>We may suspend or block an account, and reject or cancel applications, if:</p>
        <ul>
          <li>you give false information or upload forged or someone else&rsquo;s documents;</li>
          <li>you attempt fraudulent or unauthorised payments;</li>
          <li>you copy or resell study material or otherwise break these terms;</li>
          <li>you misuse the service or harm other users; or</li>
          <li>we are required to do so by law or by the exam authority.</li>
        </ul>
      </LegalSection>

      <LegalSection title="10. Limitation of liability">
        <p>
          The service is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. To the extent the law
          allows, we are not liable for decisions of the exam authority, for delays, changes or cancellation of any exam,
          for loss caused by incorrect information you provided, or for interruptions beyond our reasonable control, such as
          network, bank or payment-gateway failures. Our total liability for any claim relating to the service is limited to
          the amount you paid us for the specific service the claim relates to. Nothing in these terms limits liability that
          cannot be limited by law.
        </p>
      </LegalSection>

      <LegalSection title="11. Changes to these terms">
        <p>
          We may update these terms from time to time. The &ldquo;Last updated&rdquo; date shows the latest version. By
          continuing to use the service after a change, you accept the updated terms.
        </p>
      </LegalSection>

      <LegalSection title="12. Governing law and jurisdiction">
        <p>
          These terms are governed by the laws of India. Subject to applicable law, the courts at{" "}
          {BUSINESS.jurisdictionCity} will have exclusive jurisdiction over any dispute arising from them or from your use of
          the service.
        </p>
      </LegalSection>

      <LegalSection title="13. Contact">
        <p>
          Questions about these terms? Write to <EmailLink email={BUSINESS.supportEmail} /> or visit our{" "}
          <a href={routes.contact()}>Contact Us</a> page.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
