import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageIntro } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Einblicke in unsere Einsätze",
  description: "Einblicke in Baumarbeiten mit Greifsäge, Raupenlift und Arbeitskorb bei Baumdienst Enbergs.",
};

const scenes = [
  { title: "Am Stamm", file: "baumarbeiten-2.jpg", alt: "Fachkraft in orangefarbener Schutzkleidung im Arbeitskorb an einem starken Baumstamm", body: "Aus dem Arbeitskorb erreichen wir den Stamm seitlich. So lässt sich auch zwischen benachbarten Kronen gezielt arbeiten.", href: "/leistungen/baumpflege", link: "Zur Baumpflege" },
  { title: "Unter der Krone", file: "raupenbuehne-im-bestand.webp", alt: "Gelber Raupenlift mit Arbeitskorb auf einem von Bäumen gesäumten Weg", body: "Wo wenig Platz zum Rangieren bleibt, kommt ein Raupenlift infrage. Vor dem Einsatz prüfen wir Zufahrt, Boden und Abstützfläche.", href: "/maschinenpark", link: "Zum Maschinenpark" },
  { title: "Im Griff", file: "greifsaege-am-stamm.webp", alt: "Nahaufnahme eines Greifaggregats am Stamm während des Sägeschnitts", body: "Der Greifer sichert einen Stammabschnitt während des Schnitts. Anschließend kann der Kran das Holz an der vorgesehenen Stelle ablegen.", href: "/leistungen/faellkran", link: "Zur Spezialfällung" },
];

export default function ProjectsPage() {
  return (
    <section className="section">
      <div className="container stack-xl">
        <PageIntro eyebrow="Einsätze" title="Ein Blick über die Schulter."
          body="Was vom Boden wie ein einzelner Schnitt aussieht, beginnt mit der Wahl des Zugangs. Drei Aufnahmen aus unserer Arbeit zeigen, wie unterschiedlich der Weg zum Baum sein kann." />
        <div className="card-grid">
          {scenes.map((scene) => (
            <article key={scene.file} className="media-card">
              <div className="media-thumb"><Image src={`/assets/${scene.file}`} alt={scene.alt} fill sizes="(max-width: 760px) 100vw, 33vw" style={{ objectFit: "cover" }} /></div>
              <div className="media-card__content stack"><h2>{scene.title}</h2><p>{scene.body}</p><Link href={scene.href}>{scene.link}</Link></div>
            </article>
          ))}
        </div>
        <div className="cta-banner"><div><p className="eyebrow">Einsatzgalerie</p><h2>Noch näher an der Krone.</h2></div><Link className="button" href="/galerie">Alle 16 Fotos ansehen</Link></div>
      </div>
    </section>
  );
}
