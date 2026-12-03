import type { Metadata } from "next";
import { EmailLink, LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { BUSINESS, LEGAL_PAGES } from "@/lib/kisan-mitra/business";
import { routes } from "@/lib/kisan-mitra/routes";

const page = LEGAL_PAGES.privacy;
const g = BUSINESS.grievanceOfficer;

export const metadata: Metadata = {
  title: `${page.title} | ${BUSINESS.appName}`,
  description: page.description,
  alternates: { canonical: page.path },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      icon="shield"
      title={page.title}
      intro={`This policy explains what personal data ${BUSINESS.appName} collects, why we collect it, who we share it with, and the choices you have.`}
    >
      <LegalSection title="1. Who we are">
        <p>
          {BUSINESS.appName} is operated by <strong>{BUSINESS.legalName}</strong>, with its registered address at{" "}
          {BUSINESS.registeredAddress} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;). {BUSINESS.appName} is an
          app and website where candidates fill in forms for government and competitive exams, pay the applicable fees and
          buy study material.
        </p>
        <p>
          For the purposes of the Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;), we are the Data
          Fiduciary for the personal data you give us. This policy should be read together with our{" "}
          <a href={routes.terms()}>Terms &amp; Conditions</a>.
        </p>
      </LegalSection>

      <LegalSection title="2. What data we collect">
        <p>Depending on what you use, we collect the following:</p>
        <ul>
          <li>
            <strong>Identity and contact details:</strong>{" "}name, mobile number, email address, date of birth, gender,
            father&rsquo;s / mother&rsquo;s name and address.
          </li>
          <li>
            <strong>Identity verification:</strong>{" "}Aadhaar details, only to the extent needed to verify your identity and
            in masked form wherever possible.
          </li>
          <li>
            <strong>Eligibility details:</strong>{" "}educational qualification, category and category certificate, and
            disability (PwD) information where you choose to provide it.
          </li>
          <li>
            <strong>Documents you upload:</strong>{" "}photograph, signature, certificates and other supporting documents.
          </li>
          <li>
            <strong>Payment details:</strong>{" "}amount paid, payment reference / UTR number and payment screenshot. We do not
            store your card number, CVV, UPI PIN or net-banking password.
          </li>
          <li>
            <strong>Technical data:</strong>{" "}device and browser type, IP address and basic usage data, collected through
            cookies and similar technologies (see section 9).
          </li>
        </ul>
        <p>
          Some details above are sensitive. Please share only what the application form asks for.
        </p>
      </LegalSection>

      <LegalSection title="3. Why we use your data">
        <ul>
          <li>To create your account and log you in with a one-time password (OTP).</li>
          <li>To process your exam application and prepare it for submission to the concerned authority.</li>
          <li>To verify your documents, identity and eligibility.</li>
          <li>To receive and verify your payments and send you receipts.</li>
          <li>To send you exam notifications, application status and other service messages.</li>
          <li>To give you study material you have purchased and to provide customer support.</li>
          <li>To prevent fraud and misuse, and to meet our legal obligations.</li>
        </ul>
        <p>
          We process your data on the basis of your consent and, where the law permits, for the lawful purposes described
          above. You can withdraw consent at any time (see section 7), though some services may then stop working.
        </p>
      </LegalSection>

      <LegalSection title="4. Who we share it with">
        <ul>
          <li>
            <strong>Payment processor:</strong>{" "}when online payments go live, with Razorpay Software Private Limited so it
            can process your payment. Razorpay handles card, UPI and net-banking details under its own privacy policy.
          </li>
          <li>
            <strong>Exam conducting body / recruiting authority:</strong>{" "}only where required to process your application.
          </li>
          <li>
            <strong>Service providers</strong>{" "}that help us run the service, such as SMS / OTP, hosting and storage
            providers, who may use the data only on our instructions.
          </li>
          <li>
            <strong>Government, courts and law-enforcement agencies:</strong>{" "}when we are required to do so by law or a
            lawful order.
          </li>
        </ul>
        <p>
          We do not sell your personal data to anyone. We do not share your data with anyone
          for their own marketing without your consent.
        </p>
      </LegalSection>

      <LegalSection title="5. How long we keep your data">
        <p>
          If you are not selected, we delete your personal data {BUSINESS.dataRetention} after your application process
          ends. Where the law requires us to keep certain records, such as payment and accounting records, and for
          selected candidates, we keep the data for as long as it is needed for the purposes in section 3 and to meet
          legal and dispute-resolution requirements. After that we delete it or make it anonymous.
        </p>
      </LegalSection>

      <LegalSection title="6. How we protect your data">
        <p>
          We use reasonable security practices and procedures as required by the Information Technology Act, 2000 and its
          rules. These include access controls, encrypted connections (HTTPS) and limiting access to staff who need the
          data. No system is completely secure, so we cannot guarantee absolute security. If a personal data breach occurs,
          we will notify you and the authorities as required by law.
        </p>
      </LegalSection>

      <LegalSection title="7. Your rights">
        <p>Under the DPDP Act you may:</p>
        <ul>
          <li>ask for a summary of the personal data we hold about you and how it is used;</li>
          <li>ask us to correct, complete or update your data;</li>
          <li>ask us to delete your data, unless we must keep it by law;</li>
          <li>withdraw your consent; and</li>
          <li>make a complaint to our Grievance Officer, and to the Data Protection Board of India if unresolved.</li>
        </ul>
        <p>
          To use any of these rights, email <EmailLink email={BUSINESS.supportEmail} />. We may need to verify your identity
          first. Deleting data that is part of a submitted application may not be possible once it has been sent to the
          exam conducting body.
        </p>
      </LegalSection>

      <LegalSection title="8. Children (under 18)">
        <p>
          Our service is meant for candidates aged 18 and above. If you are under 18, you may use it only with the consent
          and supervision of a parent or legal guardian, who must provide the data on your behalf. We do not knowingly
          track, profile or send targeted advertising to children. If you believe a child&rsquo;s data was given without
          guardian consent, write to us and we will delete it.
        </p>
      </LegalSection>

      <LegalSection title="9. Cookies">
        <p>
          We use cookies and similar technologies, such as local storage, to keep you signed in, remember your language
          choice and save your application draft on your device, and to understand how the site is used. You can block or
          delete cookies in your browser settings, but parts of the site may not work properly without them.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes to this policy">
        <p>
          We may update this policy from time to time. The &ldquo;Last updated&rdquo; date at the top shows the latest
          version. If a change is significant, we will tell you through the app, by SMS or by email before it takes effect.
        </p>
      </LegalSection>

      <LegalSection title="11. Grievance Officer">
        <p>
          For any question, complaint or request about your personal data, contact our Grievance Officer. Details are also
          on our <a href={routes.contact()}>Contact Us</a> page.
        </p>
        <dl className="legal-details">
          <dt>Name</dt>
          <dd>{g.name}</dd>
          <dt>Designation</dt>
          <dd>{g.designation}</dd>
          <dt>Email</dt>
          <dd>
            <EmailLink email={g.email} />
          </dd>
          <dt>Phone</dt>
          <dd>{g.phone}</dd>
          <dt>Address</dt>
          <dd>{BUSINESS.registeredAddress}</dd>
          <dt>Response time</dt>
          <dd>{g.responseTime}</dd>
        </dl>
      </LegalSection>
    </LegalPage>
  );
}
