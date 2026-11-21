import Image from "next/image";
import Link from "next/link";
import { locations } from "@/data/site-content";
import { socialProfiles } from "@/data/social";
import { FieldIcon } from "./field-icon";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={`woodcut-corner ${styles.footer}`}>
      <div className="container">
        <div className={styles.columns}>
          <div className={styles.identity}>
            <Link aria-label="Baumdienst Enbergs – Startseite" className={styles.brand} href="/">
              <Image alt="Baumdienst Enbergs GmbH" height={367} src="/assets/baumdienst-enbergs-logo.png" width={300} />
            </Link>
            <nav className={styles.social} aria-label="Baumdienst Enbergs in sozialen Medien">
              {socialProfiles.map(({ platform, icon, href }) => (
                <a href={href} key={platform}><FieldIcon name={icon} size={21} />{platform}</a>
              ))}
            </nav>
          </div>
          {locations.map(location => (
            <section className={styles.office} key={location.title}>
              <h2>{location.title}</h2>
              <address>{location.address}<br />{location.city}</address>
              <a href={`tel:${location.tel}`}>{location.phone}</a>
              <a className={styles.mail} href={`mailto:${location.email}`}><FieldIcon name="brief" size={16} /> {location.email}</a>
            </section>
          ))}
          <div className={styles.explore}>
            <h2>Entdecken</h2>
            <nav aria-label="Weitere Seiten">
              <Link href="/galerie">Einsatzgalerie</Link>
              <Link href="/neuigkeiten">Neuigkeiten</Link>
              <Link href="/einsatzgebiete">Einsatzgebiete</Link>
              <Link href="/karriere">Karriere</Link>
              <Link href="/#kundenstimmen">Kundenstimmen</Link>
              <Link href="/kontakt">Kontakt</Link>
            </nav>
          </div>
        </div>
        <div className={styles.legal}>
          <p>© Baumdienst Enbergs GmbH</p>
          <nav aria-label="Rechtliches"><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link></nav>
        </div>
      </div>
    </footer>
  );
}
