import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { FieldIcon } from "@/components/field-icon";
import { PageIntro, SectionHeading } from "@/components/section-heading";
import { fotos } from "@/data/gallery";
import { machines } from "@/data/site-content";
import styles from "./tools.module.css";

export const metadata: Metadata = {
  title: "Maschinenpark",
  description: "Wie Enbergs Fällkran, Raupenlift, Arbeitsbühnen und Wurzelstockfräsen für den jeweiligen Standort auswählt.",
};

const toolCaptions: Partial<Record<number, string>> = {
  15: "Die Motorsäge mit Bügelgriff und Führungsschiene im Herbstlaub.",
  16: "Die Schneidezähne der Sägekette im Detail.",
};

export default function MachinesPage() {
  return (
    <section className="section">
      <div className="container stack-xl">
        <PageIntro eyebrow="Maschinenpark" title="Reichweite für die Krone."
          body="Ein enger Garten verlangt eine andere Maschine als eine Fällung an der Straße. Wir wählen die Technik nach Baum, Boden und Zugang und planen auch den Weg des Holzes aus der Fläche."
          photo={{ src: "/assets/greifsaege-am-stamm.webp", alt: "Greifsäge hält einen Stammabschnitt während des Schnitts" }} />
        <section className="stack-lg">
          <SectionHeading title="Unsere Technik im Einsatz" />
          <div className="card-grid machine-card-grid">
            {machines.map((machine) => (
              <article key={machine.name} className="card">
                <FieldIcon name={machine.icon} className="service-symbol" size={43} />
                <p className="eyebrow">{machine.purpose}</p>
                <h3>{machine.name}</h3><p>{machine.benefit}</p>
                <Link href={machine.href}>Zur Leistung</Link>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.tool} aria-labelledby="motorsaege-title">
          <div className={styles.description}>
            <div className={styles.label}><FieldIcon name="motorsaege" size={52} /><p className="eyebrow">Werkzeug</p></div>
            <h2 className={styles.title} id="motorsaege-title">Die Motorsäge</h2>
            <p>Im Arbeitskorb und am Boden begleitet sie unser Team bei der Baumfällung. Oben werden Äste und Stammabschnitte abgetragen. Unten zerteilt die Bodenmannschaft das abgelegte Holz für den Abtransport.</p>
            <Link className={styles.story} href="/neuigkeiten/baumarbeiten-arbeitskorb-und-bodenmannschaft">Zur Reportage „Ein Schnitt, zwei Perspektiven“</Link>
          </div>
          <div className={styles.pair}>
            {fotos.filter(({ id }) => id in toolCaptions).map((foto) => (
              <figure key={foto.id}>
                <Image alt={foto.alt} src={foto.src} width={foto.width} height={foto.height} sizes="(max-width: 780px) 46vw, 29vw" />
                <figcaption>{toolCaptions[foto.id]}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="machine-film">
          <figure className="machine-video-card">
            <div className="machine-video-shell">
              <video aria-label="Einsatzaufnahme mit Blick in die Baumkrone" className="machine-video" controls muted playsInline
                poster="/assets/baumansicht-1-poster.png" preload="none">
                <source src="/assets/baumansicht-1.mp4" type="video/mp4" />
                <a href="/assets/baumansicht-1.mp4">Einsatzfilm öffnen</a>
              </video>
            </div>
            <figcaption className="card-note">Blick in den Bestand · Einsatzfilm</figcaption>
          </figure>
          <div className="stack">
            <p className="eyebrow">Einsatzplanung</p>
            <h2>Erst der Blick nach oben.</h2>
            <p>Zwischen dicht stehenden Bäumen ist der Platz für Korb und Ausleger begrenzt. Bei der Besichtigung achten wir ebenso auf Leitungen über der Krone wie auf Zufahrt und Stellfläche am Boden.</p>
            <div className="button-row"><Link className="button" href="/anfrage-vorbereiten">Einsatz besprechen</Link><Link className="button button--ghost" href="/neuigkeiten/arbeitsbuehne-baumpflege-zufahrt-und-standplatz">Bildreportage zur Arbeitsbühne</Link></div>
          </div>
        </section>
      </div>
    </section>
  );
}
