import Link from "next/link";

import { PageIntro } from "@/components/section-heading";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container stack-lg">
        <PageIntro
          eyebrow="Fehler 404"
          title="Seite nicht gefunden."
          body="Vielleicht hat sich die Adresse geändert. Auf der Startseite finden Sie alle Leistungen und Kontaktwege."
        />
        <div className="button-row">
          <Link className="button" href="/">Zur Startseite</Link>
          <Link className="button button--ghost" href="/kontakt">Zum Kontakt</Link>
        </div>
      </div>
    </section>
  );
}
