import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro } from "@/components/section-heading";
import { locations } from "@/data/site-content";
import { getContactDraftRecipient } from "@/lib/contact-delivery";

export const metadata: Metadata = { title: "Datenschutz", description: "Informationen zur Verarbeitung von Kontaktdaten und Anfragen durch Baumdienst Enbergs." };

export default function PrivacyPage() {
  const office = locations[0];
  return (
    <section className="section">
      <div className="container narrow stack-lg">
        <PageIntro title="Datenschutzhinweise" body="Hier erfahren Sie, welche Daten beim Besuch dieser Website und bei einer Anfrage verarbeitet werden." />
        <section className="card stack"><h2>Verantwortlicher</h2>
          <p>{office.company}<br />{office.address}, {office.city}<br /><a href={`mailto:${office.email}`}>{office.email}</a></p>
          <Link href="/impressum">Weitere Anbieterangaben</Link>
        </section>
        <section className="card stack"><h2>Aufruf der Website</h2>
          <p>Ihr Browser übermittelt dem Webserver technisch notwendige Angaben, darunter Ihre IP-Adresse, die angeforderte Adresse und Angaben zum Browser. Diese Daten ermöglichen die Auslieferung der Seite und den sicheren Betrieb. Grundlage ist unser berechtigtes Interesse nach Art. 6 Abs. 1 Buchst. f DSGVO.</p>
        </section>
        <section className="card stack"><h2>Kontakt und Anfragen</h2>
          {getContactDraftRecipient() ? (
            <p>Die Website verarbeitet Ihre Formularangaben im Browser und übergibt sie auf Ihren Wunsch als Entwurf an Ihr E-Mail-Programm oder als Text an die Zwischenablage. Erst wenn Sie die E-Mail versenden, erhält das Büro Ihre Nachricht.</p>
          ) : (
            <p>Die Formulare speichern Name, E-Mail-Adresse, Einsatzort, gewünschte Leistung und Nachricht zusammen mit dem Zeitpunkt der Anfrage auf dem Server. Weitere Angaben wie Telefonnummer, Unternehmen oder Zugang zum Grundstück sind freiwillig. Die Website versendet aus dem Formular keine automatische E-Mail.</p>
          )}
          <p>Wenn Sie ein Angebot oder eine Besichtigung anfragen, verarbeiten wir Ihre Angaben zur Vorbereitung oder Durchführung eines Vertrags gemäß Art. 6 Abs. 1 Buchst. b DSGVO. Sonstige Mitteilungen bearbeiten wir aufgrund unseres berechtigten Interesses an der Beantwortung gemäß Art. 6 Abs. 1 Buchst. f DSGVO.</p>
          <p>Für Daten aus der Kommunikation richtet sich die erforderliche Speicherdauer nach dem Anliegen, gegebenenfalls der Vertragsabwicklung und gesetzlichen Aufbewahrungspflichten.</p>
        </section>
        <section className="card stack"><h2>Ihre Rechte</h2>
          <p>Sie können Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung und unter den gesetzlichen Voraussetzungen die Übertragung Ihrer Daten verlangen. Einer Verarbeitung auf Grundlage berechtigter Interessen können Sie aus Gründen Ihrer besonderen Situation widersprechen.</p>
          <p>Wenden Sie sich dazu an die oben genannte E-Mail-Adresse. Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren, etwa bei der <a href="https://www.ldi.nrw.de/">Landesbeauftragten für Datenschutz und Informationsfreiheit Nordrhein-Westfalen</a>.</p>
        </section>
      </div>
    </section>
  );
}
