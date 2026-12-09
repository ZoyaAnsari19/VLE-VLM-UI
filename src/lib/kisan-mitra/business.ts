// ============================================================
// BUSINESS / LEGAL DETAILS — the single source for the legal pages and footer.
//
// Anything wrapped in [SQUARE BRACKETS] is a placeholder the business still has
// to supply. Search the repo for "[" in this file (or grep the rendered pages)
// to find what is left. Do NOT guess these values; replace them here and every
// legal page, the footer and the contact page update together.
// ============================================================
import { routes } from "./routes";

// Support and the Grievance Officer currently share one person's contact details.
const SUPPORT_EMAIL = "ansarisajid592@gmail.com";
const SUPPORT_PHONE = "+91 9270000372";

export const BUSINESS = {
  /** Public product name, as used across the site. */
  appName: "Exam App",
  legalName: "[BUSINESS LEGAL NAME]",
  registeredAddress: "Zara Palace, Wadala Gaon, Nashik",
  /** Fill in whichever applies; leave the other as the placeholder or remove the row on the contact page. */
  gstin: "[GSTIN, if registered]",
  cin: "[CIN, if a company]",
  supportEmail: SUPPORT_EMAIL,
  supportPhone: SUPPORT_PHONE,
  supportHours: "Monday to Saturday, 10:00 AM – 6:00 PM IST",
  grievanceOfficer: {
    name: "Sajid Ansari",
    designation: "Technical Head",
    email: SUPPORT_EMAIL,
    phone: SUPPORT_PHONE,
    responseTime: "We respond within 24 hours of receiving your complaint.",
  },
  /** City whose courts have jurisdiction (Terms & Conditions). */
  jurisdictionCity: "Nashik",
  /** How long personal data is kept (Privacy Policy). */
  dataRetention: "6 months",
  /** Time within which digital items / application status become available (Shipping Policy). */
  deliveryTime: "1 hour",
  /** Time within which an approved refund reaches the customer (Refund Policy). */
  refundTime: "5–7 working days",
  /** How long after payment a refund / cancellation request can be made (Refund Policy). */
  refundRequestWindow: "7 days",
  /** Time within which we reply to a refund request with a decision (Refund Policy). */
  refundResponseTime: "3 working days",
  /** Where refund requests go. Same as the support email; set a separate address here if that changes. */
  refundEmail: SUPPORT_EMAIL,
} as const;

/** Shown at the top of every legal page. Update when any legal page's text changes. */
export const LEGAL_LAST_UPDATED = "3 December 2026";

export interface LegalPageMeta {
  path: string;
  /** Page <h1> and footer link text. */
  title: string;
  /** Meta description / sitemap context. */
  description: string;
}

export const LEGAL_PAGES = {
  privacy: {
    path: routes.privacy(),
    title: "Privacy Policy",
    description:
      `How ${BUSINESS.appName} collects, uses, stores and protects your personal data, your rights under the DPDP Act 2023, and how to reach our Grievance Officer.`,
  },
  terms: {
    path: routes.terms(),
    title: "Terms & Conditions",
    description:
      `The terms that apply when you register, apply for exams, pay fees or buy study material on ${BUSINESS.appName}, including eligibility, fees, payments and liability.`,
  },
  refund: {
    path: routes.refund(),
    title: "Cancellation & Refund Policy",
    description:
      `When ${BUSINESS.appName} form fees and digital study material can be cancelled or refunded, how long refunds take and where to send a refund request.`,
  },
  shipping: {
    path: routes.shipping(),
    title: "Shipping & Delivery Policy",
    description:
      `${BUSINESS.appName} is fully digital: no physical shipping. Study material and application status are delivered in the app after payment is verified.`,
  },
  contact: {
    path: routes.contact(),
    title: "Contact Us",
    description:
      `${BUSINESS.appName} business details, registered address, support email, phone, support hours and Grievance Officer contact.`,
  },
} as const satisfies Record<string, LegalPageMeta>;

/** Footer order. */
export const LEGAL_LINKS: readonly LegalPageMeta[] = [
  LEGAL_PAGES.privacy,
  LEGAL_PAGES.terms,
  LEGAL_PAGES.refund,
  LEGAL_PAGES.shipping,
  LEGAL_PAGES.contact,
];
