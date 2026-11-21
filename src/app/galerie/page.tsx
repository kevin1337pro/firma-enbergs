import type { Metadata } from "next";

import { fotos } from "@/data/gallery";
import { Gallery } from "./gallery";
import styles from "./gallery.module.css";

const description = "16 Fotografien aus der Arbeit von Baumdienst Enbergs. Entdecken Sie Arbeitsbühnen im Bestand, Baumpflege in den Kronen und die Ausrüstung am Boden.";

export const metadata: Metadata = {
  title: "Einsatzgalerie – Baumarbeiten im Ruhrgebiet",
  description,
  alternates: { canonical: "/galerie" },
  openGraph: {
    title: "Mitten im Einsatz · Baumdienst Enbergs",
    description,
    type: "website",
    url: "/galerie",
    images: [{ url: fotos[12].src, width: fotos[12].width, height: fotos[12].height, alt: fotos[12].alt }],
    locale: "de_DE",
  },
};

export default function GalleryPage() {
  return (
    <section className={styles.page} aria-labelledby="gallery-heading">
      <div className="container">
        <header className={styles.header}>
          <div>
            <p className={styles.kicker}>Einsatzgalerie</p>
            <h1 id="gallery-heading">Mitten im <em>Einsatz.</em></h1>
          </div>
          <p className={styles.intro}>Vom ersten Blick in die Krone bis zum Schnitt am Stamm. Unsere Aufnahmen zeigen die Baumarbeiten aus nächster Nähe.</p>
        </header>
        <Gallery />
      </div>
    </section>
  );
}
