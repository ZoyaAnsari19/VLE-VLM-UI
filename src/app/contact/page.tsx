import type { Metadata } from "next";
import { EmailLink, LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { BUSINESS, LEGAL_PAGES } from "@/lib/kisan-mitra/business";
import { routes } from "@/lib/kisan-mitra/routes";

const page = LEGAL_PAGES.contact;
const g = BUSINESS.grievanceOfficer;

export const metadata: Metadata = {
  title: `${page.title} | ${BUSINESS.appName}`,
  description: page.description,
  alternates: { canonical: page.path },
};

// Details only, no contact form: there is no backend to receive form submissions.
export default function ContactPage() {
  return (
    <LegalPage
      icon="headset"
      title={page.title}
      intro="Questions about your application, payment or study material? Reach us using the details below."
      showUpdated={false}
    >
      <LegalSection title="Business details">
        <dl className="legal-details">
          <dt>Business name</dt>
          <dd>{BUSINESS.legalName}</dd>
          <dt>Brand / app</dt>
          <dd>{BUSINESS.appName}</dd>
          <dt>Registered address</dt>
          <dd>{BUSINESS.registeredAddress}</dd>
          {/* GSTIN / CIN are shown only once they are filled in (see business.ts). */}
          {!BUSINESS.gstin.startsWith("[") && (
            <>
              <dt>GSTIN</dt>
              <dd>{BUSINESS.gstin}</dd>
            </>
          )}
          {!BUSINESS.cin.startsWith("[") && (
            <>
              <dt>CIN</dt>
              <dd>{BUSINESS.cin}</dd>
            </>
          )}
        </dl>
      </LegalSection>

      <LegalSection title="Customer support">
        <dl className="legal-details">
          <dt>Email</dt>
          <dd>
            <EmailLink email={BUSINESS.supportEmail} />
          </dd>
          <dt>Phone</dt>
          <dd>{BUSINESS.supportPhone}</dd>
          <dt>Support hours</dt>
          <dd>{BUSINESS.supportHours}</dd>
        </dl>
        <p>
          When you write to us about an application or payment, please include your registered mobile number, application
          ID and payment reference / UTR number so that we can help faster.
        </p>
      </LegalSection>

      <LegalSection title="Grievance Officer">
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
          <dt>Response time</dt>
          <dd>{g.responseTime}</dd>
        </dl>
      </LegalSection>

      <LegalSection title="Policies">
        <p>
          <a href={routes.privacy()}>Privacy Policy</a> · <a href={routes.terms()}>Terms &amp; Conditions</a> ·{" "}
          <a href={routes.refund()}>Cancellation &amp; Refund Policy</a> · <a href={routes.shipping()}>Shipping &amp; Delivery Policy</a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
