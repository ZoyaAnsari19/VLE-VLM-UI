"use client";

import type { ReactNode } from "react";
import { useLang } from "@/components/LangProvider";
import { SiteShell } from "@/components/SiteShell";
import { Icon } from "@/components/Icon";
import { LEGAL_LAST_UPDATED } from "@/lib/kisan-mitra/business";
import { routes } from "@/lib/kisan-mitra/routes";

interface LegalPageProps {
  /** Icon key for the eyebrow chip. */
  icon: string;
  title: string;
  /** One-line summary under the title. */
  intro?: string;
  /** Contact page shows details, not a policy, so it has no "last updated" line. */
  showUpdated?: boolean;
  children: ReactNode;
}

/**
 * Shared frame for the legal / policy pages: site chrome (nav + footer),
 * breadcrumb, one <h1>, "Last updated", then left-aligned readable prose.
 * Content is English only for now; the nav and footer still follow the language toggle.
 */
export function LegalPage({ icon, title, intro, showUpdated = true, children }: LegalPageProps) {
  return (
    <SiteShell skipHref="#legal-content" skipLabel="Skip to page content">
      <Header icon={icon} title={title} intro={intro} showUpdated={showUpdated} />
      <section className="legal-section" id="legal-content">
        <div className="container">
          <article className="legal-doc">{children}</article>
        </div>
      </section>
    </SiteShell>
  );
}

function Header({
  icon,
  title,
  intro,
  showUpdated,
}: Pick<LegalPageProps, "icon" | "title" | "intro"> & { showUpdated: boolean }) {
  const { t } = useLang();
  return (
    <section className="page-head-section legal-head">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href={routes.home()}>{t.nav_home}</a>
          <Icon name="chevronRight" />
          <span aria-current="page">{title}</span>
        </nav>
        <div className="legal-head-copy">
          <span className="eyebrow">
            <Icon name={icon} /> {title}
          </span>
          <h1 className="h2">{title}</h1>
          {intro && <p className="legal-intro">{intro}</p>}
          {showUpdated && <p className="legal-updated">Last updated: {LEGAL_LAST_UPDATED}</p>}
        </div>
      </div>
    </section>
  );
}

/** A numbered-by-heading block: <h2> plus its body. Keeps heading levels consistent across pages. */
export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="legal-block">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** mailto link for an address from the business config (renders plain text while it is still a placeholder). */
export function EmailLink({ email }: { email: string }) {
  if (email.startsWith("[")) return <>{email}</>;
  return <a href={`mailto:${email}`}>{email}</a>;
}
