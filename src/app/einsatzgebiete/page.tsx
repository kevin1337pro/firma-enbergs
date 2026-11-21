import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro, SectionHeading } from "@/components/section-heading";
import { regions } from "@/data/regions";
import { locations } from "@/data/site-content";
import { TownDirectory } from "./town-directory";
import styles from "./regions.module.css";

export const metadata: Metadata = {
  title: "Einsatzgebiete im Ruhrgebiet",
  description: "Einsatzort für Baumarbeiten wählen. Standorte und direkte Kontakte in Bottrop-Kirchhellen und Castrop-Rauxel, Ortsauswahl von Duisburg bis Dortmund.",
  alternates: { canonical: "/einsatzgebiete" },
};

export default function RegionsPage() {
  return (
    <section className="section">
      <div className="container stack-xl">
        <PageIntro eyebrow="Einsatzgebiete" title="Baumdienst im Ruhrgebiet."
          body="Unsere Büros in Bottrop-Kirchhellen und Castrop-Rauxel planen Besichtigungen zwischen Niederrhein und östlichem Revier. Welches Team zu Ihnen kommt, klären wir anhand des Grundstücks und der Aufgabe."
          photo={{ src: "/einblicke/09.webp", alt: "Gelbes Einsatzfahrzeug von Enbergs auf einem von Bäumen gesäumten Weg.", position: "55% 55%" }} />
        <TownDirectory />
        <section className="stack-lg">
          <SectionHeading title="Unsere beiden Standorte" />
          <div className={styles.offices}>
            {locations.map((office) => (
              <article className={styles.office} key={office.title}>
                <h3>{office.title}</h3>
                <p>{office.company}<br />{office.address} · {office.city}</p>
                <a className={styles.officePhone} href={"tel:" + office.tel}>{office.phone}</a>
                <a href={"mailto:" + office.email}>{office.email}</a>
              </article>
            ))}
          </div>
        </section>
        <nav aria-label="Örtliche Hinweise" className="stack-lg">
          <SectionHeading title="Die Besichtigung vorbereiten" />
          <div className={styles.guides}>
            {regions.map((region) => (
              <Link key={region.slug} href={"/einsatzgebiete/" + region.slug}>
                <span>{region.name}</span><strong>{region.guidanceTitle}</strong><i aria-hidden="true">→</i>
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
