import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { PageIntro, SectionHeading } from "@/components/section-heading";
import { googleProfiles } from "@/data/reviews";
import { locations, serviceOptions } from "@/data/site-content";
import { getContactDraftRecipient } from "@/lib/contact-delivery";

export const metadata: Metadata = { title: "Kontakt", description: "Telefon, E-Mail und Anschriften für den direkten Kontakt zu Baumdienst Enbergs in Bottrop-Kirchhellen und Castrop-Rauxel." };

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container stack-xl">
        <PageIntro eyebrow="Kontakt" title="Sprechen wir über Ihren Baum."
          body="Sie möchten eine Besichtigung vereinbaren oder benötigen eine Einschätzung? Rufen Sie den Standort in Ihrer Nähe an oder schreiben Sie uns." />
        <div className="split-layout">
          {locations.map((office) => (
            <article key={office.title} className="card stack">
              <p className="eyebrow">{office.company}</p><h2>{office.title}</h2>
              <p>{office.address}<br />{office.city}</p>
              <div className="footer-links">
                <a href={`tel:${office.tel}`}>{office.phone}</a>
                <a href={`mailto:${office.email}`}>{office.email}</a>
                {googleProfiles.filter(profile => profile.location === office.title).map(profile =>
                  <a key={profile.location} href={profile.url}>Google-Rezensionen für {profile.location} lesen</a>
                )}
              </div>
            </article>
          ))}
        </div>
        <section className="contact-section" id="anfrage">
          <SectionHeading title="Ihre Nachricht" body="Beschreiben Sie uns Ihren Einsatzort und Ihr Anliegen. Bei zeitkritischen Arbeiten erreichen Sie uns am besten telefonisch." />
          <ContactForm sourcePage="kontaktseite" options={serviceOptions} draftRecipient={getContactDraftRecipient()} />
        </section>
      </div>
    </section>
  );
}
