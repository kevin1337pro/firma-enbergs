import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro, SectionHeading } from "@/components/section-heading";
import { locations } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Unternehmen",
  description: "Das Team von Baumdienst Enbergs arbeitet in Bottrop-Kirchhellen und Castrop-Rauxel. Lernen Sie Betrieb und Ansprechpartner kennen.",
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container stack-xl">
        <PageIntro eyebrow="Unternehmen" title="Baumdienst aus dem Revier."
          body="Unsere Arbeit beginnt mit einem Blick auf den ganzen Baum. Ob alter Hausbaum, Straßenallee oder Baufeld – wir bringen Fachleute, passende Technik und die Erfahrung aus unserem Revier zusammen."
          photo={{ src: "/einblicke/09.webp", alt: "Gelbe Enbergs-Fahrzeuge zwischen Sträuchern und Bäumen am Einsatzort.", position: "50% 49%" }} />
        <div className="split-layout">
          <article className="card stack"><SectionHeading title="Ein Termin am Baum" />
            <p>Bei der Besichtigung schauen wir auf Krone, Stamm und Wurzeln. Wir prüfen, welche Flächen frei bleiben müssen und wie Menschen und Maschinen den Baum erreichen. Dann besprechen wir mit Ihnen, welche Arbeiten anstehen.</p>
            <Link href="/anfrage-vorbereiten">Besichtigung anfragen</Link>
          </article>
          <article className="card stack"><SectionHeading title="Ein eingespieltes Team" />
            <p>Unser Büro koordiniert Termine und Rückfragen. Die Bauleitung plant Zufahrt, Absicherung und Materialabfuhr. Vor Ort arbeiten Fachkräfte am Boden, im Arbeitskorb und am Seil zusammen.</p>
            <Link href="/karriere">Arbeiten bei Enbergs</Link>
          </article>
        </div>
        <section className="stack-lg">
          <SectionHeading title="Ihre Ansprechpartner" />
          <div className="card-grid card-grid--compact">
            {locations.map((office, index) => (
              <article key={office.title} className="card">
                <p className="eyebrow">{office.title}</p><h3>{index === 0 ? "Reinhard Enbergs" : "Marc Nottbeck"}</h3>
                <p>Geschäftsführung · {office.company}</p>
                <a href={`tel:${office.tel}`}>{office.phone}</a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
