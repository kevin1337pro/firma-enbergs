import type { Metadata } from "next";
import Link from "next/link";

import { FieldIcon } from "@/components/field-icon";
import { PageIntro } from "@/components/section-heading";
import { services } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Leistungen",
  description: "Baumpflege, Spezialfällung, Seilklettertechnik und Rodung in Bottrop, Castrop-Rauxel und im Ruhrgebiet.",
};

export default function ServicesPage() {
  return (
    <section className="section">
      <div className="container stack-xl">
        <PageIntro eyebrow="Leistungen" title="Von der Wurzel bis zur Krone."
          body="Wir pflegen Bäume, sichern geschädigte Kronen und schaffen Platz, wenn ein Baum weichen muss. Hier finden Sie die passende Leistung für Ihr Grundstück."
          photo={{ src: "/assets/arbeitsbuehne-am-industriebau.webp", alt: "Enbergs-Fahrzeug mit ausgefahrenem Kran neben einem Industriegebäude" }} />
        <div className="card-grid card-grid--services">
          {services.map((service) => (
            <article key={service.slug} className="card service-card">
              <FieldIcon name={service.slug} className="service-symbol" size={40} />
              <h2><Link href={`/leistungen/${service.slug}`}>{service.shortTitle}</Link></h2>
              <p>{service.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
