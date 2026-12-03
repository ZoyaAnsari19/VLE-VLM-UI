import type { Metadata } from "next";
import { EmailLink, LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { BUSINESS, LEGAL_PAGES } from "@/lib/kisan-mitra/business";
import { routes } from "@/lib/kisan-mitra/routes";

const page = LEGAL_PAGES.refund;
const g = BUSINESS.grievanceOfficer;

export const metadata: Metadata = {
  title: `${page.title} | ${BUSINESS.appName}`,
  description: page.description,
  alternates: { canonical: page.path },
};

/**
 * REFUND RULES — the single place each rule is worded. The summary table and the
 * detailed sections below both read from here. Anything still in [BRACKETS] is a
 * business decision that has not been made; do not invent one.
 */
const RULES = {
  duplicate: "Yes. A duplicate payment is refunded in full.",
  paymentNotVerified:
    "Yes, if the money reached us. If we confirm that your payment was received but cannot be matched to an application, it is refunded in full. If the money did not reach us, there is nothing for us to refund; please check with your bank.",
  applicationRejected:
    "No. If your application is rejected, the form fee is not refunded. An application is rejected for a specific reason; you can correct the mistake and submit the form again.",
  examCancelled: "Yes. If the exam or notification is cancelled, the form fee is refunded.",
  examPostponed: "No. If the exam is only postponed, the form fee is not refunded.",
  withdrawn: "No. If you withdraw your application yourself, the form fee is not refunded.",
  materialAfterAccess:
    "No. Study material is not refunded once it has been opened or downloaded, except in the case described below.",
  materialFault:
    "If the material does not open, or you were given the wrong file, we will replace it with the correct file. If we cannot, we will refund the amount.",
  cancelAfterPayment: "No. Once payment is made, an application or payment cannot be cancelled from your side.",
} as const;

interface SummaryRow {
  situation: string;
  rule: string;
}

const SUMMARY: SummaryRow[] = [
  { situation: "Same fee paid twice (duplicate payment)", rule: RULES.duplicate },
  { situation: "Payment made but not verified, or rejected because of a wrong UTR", rule: RULES.paymentNotVerified },
  { situation: "Application rejected by our admin team", rule: RULES.applicationRejected },
  { situation: "Exam or notification cancelled", rule: RULES.examCancelled },
  { situation: "Exam or notification postponed", rule: RULES.examPostponed },
  { situation: "You withdraw the application", rule: RULES.withdrawn },
  { situation: "Study material after it has been opened or downloaded", rule: RULES.materialAfterAccess },
  { situation: "Study material does not open, or the wrong file was given", rule: RULES.materialFault },
  { situation: "You want to cancel after paying", rule: RULES.cancelAfterPayment },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      icon="rupee"
      title={page.title}
      intro="When you can cancel an application or purchase, when a refund is given, and how to ask for one."
    >
      <LegalSection title="1. Overview">
        <p>
          This policy applies to the two kinds of payments you can make on {BUSINESS.appName}: the{" "}
          <strong>form fee</strong>{" "}for an exam application, and the price of <strong>study material</strong>{" "}(PDFs,
          videos, books and papers). All study material is digital.
        </p>
        <p>
          Payments are currently made by UPI or bank transfer. You enter the UTR number and may upload a screenshot, and
          our admin team verifies the payment. Until it is verified, your payment shows as <em>pending</em>; it then becomes{" "}
          <em>approved</em> or <em>rejected</em>. Your application is <em>submitted</em>, <em>approved</em> or{" "}
          <em>rejected</em>. Refunds are reviewed and processed by our admin team when you request one; they are not
          automatic.
        </p>
        <p>
          Please also read our <a href={routes.terms()}>Terms &amp; Conditions</a>. Remember that we are not the exam
          conducting body, so decisions about an exam are taken by the concerned authority, not by us.
        </p>

        <h3>At a glance</h3>
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr>
                <th scope="col">Situation</th>
                <th scope="col">Refund?</th>
              </tr>
            </thead>
            <tbody>
              {SUMMARY.map((row) => (
                <tr key={row.situation}>
                  <th scope="row">{row.situation}</th>
                  <td data-label="Refund?">{row.rule}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">Last day to make a request</th>
                <td data-label="Refund?">{BUSINESS.refundRequestWindow} after payment</td>
              </tr>
              <tr>
                <th scope="row">Time to reply to your request</th>
                <td data-label="Refund?">{BUSINESS.refundResponseTime}</td>
              </tr>
              <tr>
                <th scope="row">Time for an approved refund to reach you</th>
                <td data-label="Refund?">{BUSINESS.refundTime}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </LegalSection>

      <LegalSection title="2. Form fee refunds">
        <p>The form fee is paid so that we can process your application. Here is what applies in each situation.</p>

        <h3>(a) Duplicate payment</h3>
        <p>
          {RULES.duplicate} Please send both UTR numbers when you write to us.
        </p>

        <h3>(b) Payment not verified, or rejected because of a wrong UTR</h3>
        <p>
          If money left your account but the payment stays pending or is rejected, for example because the UTR was entered
          wrongly, we will first check it against our bank records. {RULES.paymentNotVerified}
        </p>

        <h3>(c) Application rejected by the admin team</h3>
        <p>{RULES.applicationRejected}</p>

        <h3>(d) Exam or notification cancelled or postponed</h3>
        <p>
          The exam authority, not {BUSINESS.appName}, decides whether an exam is held, postponed or cancelled.
        </p>
        <ul>
          <li>
            <strong>Cancelled:</strong> {RULES.examCancelled}
          </li>
          <li>
            <strong>Postponed:</strong> {RULES.examPostponed}
          </li>
        </ul>

        <h3>(e) You withdraw your application</h3>
        <p>{RULES.withdrawn}</p>
      </LegalSection>

      <LegalSection title="3. Study material (digital) refunds">
        <p>
          Study material is available in the app as soon as your payment is verified. {RULES.materialAfterAccess}
        </p>
        <p>
          If a file does not open, is damaged, or is not the item you bought, tell us within {BUSINESS.refundRequestWindow}{" "}
          of payment, with a screenshot. {RULES.materialFault}
        </p>
      </LegalSection>

      <LegalSection title="4. When a refund is not given">
        <p>A refund is not given in the following cases, unless this policy says otherwise above:</p>
        <ul>
          <li>The application has been approved and sent to the exam authority.</li>
          <li>The application is rejected because of wrong, false or forged information or documents.</li>
          <li>You are not selected, or do not qualify, in the exam. We do not decide results.</li>
          <li>The study material has been opened or downloaded, except as stated in section 3.</li>
          <li>The money was sent to an account or UPI ID that is not on our official pages.</li>
          <li>Requests made after {BUSINESS.refundRequestWindow} from the date of payment.</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. How to request a refund">
        <p>
          Email <EmailLink email={BUSINESS.refundEmail} /> with the subject &ldquo;Refund request&rdquo; and include:
        </p>
        <ul>
          <li>your full name and registered mobile number;</li>
          <li>the UTR number or payment ID, and the amount and date of payment;</li>
          <li>the name of the exam or the study material;</li>
          <li>the reason for your request; and</li>
          <li>a screenshot of the payment, and of the problem if the material does not open.</li>
        </ul>
        <p>Requests with missing details take longer, because we have to ask you again.</p>
      </LegalSection>

      <LegalSection title="6. Refund process and time">
        <ul>
          <li>We reply to your request with a decision within {BUSINESS.refundResponseTime}.</li>
          <li>If a refund is approved, it reaches you within {BUSINESS.refundTime} of approval.</li>
          <li>
            The refund is sent back to the original payment source, that is, the bank account or UPI ID the money came
            from. Your bank may take a little extra time to show it in your statement.
          </li>
          <li>
            When online payment through Razorpay is introduced, refunds for those payments will go back to the original
            payment method in the same way.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="7. Cancellation">
        <p>
          {RULES.cancelAfterPayment} Before you pay, you can leave the process at any time without being charged. After
          payment, a refund is possible only in the cases described in sections 2 and 3, and the request must be made
          within {BUSINESS.refundRequestWindow} of payment, as explained in section 5.
        </p>
      </LegalSection>

      <LegalSection title="8. Contact">
        <p>For any question about a refund, reach us here. More details are on our <a href={routes.contact()}>Contact Us</a> page.</p>
        <dl className="legal-details">
          <dt>Refund email</dt>
          <dd>
            <EmailLink email={BUSINESS.refundEmail} />
          </dd>
          <dt>Support phone</dt>
          <dd>{BUSINESS.supportPhone}</dd>
          <dt>Support hours</dt>
          <dd>{BUSINESS.supportHours}</dd>
          <dt>Grievance Officer</dt>
          <dd>
            {g.name}, {g.designation}
            <br />
            <EmailLink email={g.email} /> · {g.phone}
          </dd>
        </dl>
        <p>
          See also our <a href={routes.shipping()}>Shipping &amp; Delivery Policy</a> and{" "}
          <a href={routes.privacy()}>Privacy Policy</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
