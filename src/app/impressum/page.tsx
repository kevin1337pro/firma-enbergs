import type { Metadata } from "next";

import { PageIntro } from "@/components/section-heading";
import { locations } from "@/data/site-content";

export const metadata: Metadata = { title: "Impressum", description: "Anbieterkennzeichnung und Kontaktdaten der Baumdienst Enbergs GmbH." };

export default function ImprintPage() {
  const office = locations[0];
  return (
    <section className="section">
      <div className="container narrow stack-lg">
        <PageIntro title="Impressum" />
        <section className="card stack">
          <h2>Anbieter</h2>
          <address>{office.company}<br />{office.address}<br />46244 Bottrop</address>
          <p>Geschäftsführer: Reinhard Enbergs</p>
          <p>Telefon <a href={`tel:${office.tel}`}>{office.phone}</a><br />Telefax 02045 963 97 30<br /><a href={`mailto:${office.email}`}>{office.email}</a></p>
        </section>
        <section className="card stack">
          <h2>Register und Steuerangaben</h2>
          <p>Amtsgericht Gelsenkirchen · Handelsregister HRB 8460<br />Umsatzsteuer-Identifikationsnummer: DE814614393</p>
        </section>
        <section className="card stack">
          <h2>Berufshaftpflicht</h2>
          <p>Provinzial Rheinland Versicherung AG<br />Provinzialplatz 1, 40195 Düsseldorf<br />Räumlicher Geltungsbereich: Deutschland</p>
        </section>
        <section className="card stack">
          <h2>Verbraucherschlichtung</h2>
          <p>Das Unternehmen nimmt an keinem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teil und ist hierzu auch nicht verpflichtet.</p>
          <a href="https://www.baumdienst-enbergs.de/impressum.html">Veröffentlichte Anbieterkennzeichnung des Unternehmens</a>
        </section>
      </div>
    </section>
  );
}
