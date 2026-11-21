import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/section-heading";
import { locations, serviceOptions } from "@/data/site-content";
import { getContactDraftRecipient } from "@/lib/contact-delivery";

export const metadata: Metadata = {
  title: "Besichtigung anfragen",
  description: "Einsatzort, Baum und Anliegen beschreiben und eine Besichtigung bei Baumdienst Enbergs anfragen.",
};

export default async function RequestPage({ searchParams }: { searchParams: Promise<{ leistung?: string | string[]; ort?: string | string[] }> }) {
  const { leistung, ort } = await searchParams;
  const location = typeof ort === "string" ? ort.trim().slice(0, 120) : "";
  const selected = typeof leistung === "string" ? leistung : undefined;
  return (
    <section className="section">
      <div className="container stack-xl">
        <PageIntro eyebrow="Anfrage" title="Erzählen Sie uns von Ihrem Baum."
          body="Für eine erste Einschätzung brauchen wir den Einsatzort, eine kurze Beschreibung und eine Möglichkeit, Sie zu erreichen." />
        <div className="contact-section">
          <aside className="card stack">
            <h2>Lieber direkt sprechen?</h2>
            <p>Bei dringenden Arbeiten rufen Sie uns bitte an.</p>
            {locations.map((office) => <p key={office.title}>{office.title}<br /><a href={`tel:${office.tel}`}>{office.phone}</a></p>)}
          </aside>
          <ContactForm key={`${selected ?? ""}:${location}`} location={location} detailed sourcePage="anfrage-vorbereiten" options={serviceOptions} selected={selected} draftRecipient={getContactDraftRecipient()} />
        </div>
      </div>
    </section>
  );
}
