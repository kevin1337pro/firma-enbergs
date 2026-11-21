import Image from "next/image";
import Link from "next/link";
import { FieldIcon } from "@/components/field-icon";
import { HeroSlide } from "@/components/hero-slide";
import { fotos } from "@/data/gallery";
import { newsArticles } from "@/data/news";
import { customerVoices, googleProfiles, reviewDate } from "@/data/reviews";
import { locations, siteUrl } from "@/data/site-content";
import { socialProfiles } from "@/data/social";
import styles from "./home.module.css";

const specialties = [
  {
    icon: "baumpflege", href: "/leistungen/baumpflege", title: "Baumpflege", photo: fotos[1].src, position: "50% 43%", alt: fotos[1].alt,
    copy: "Totholz entfernen, Kronen auslichten und Wege freihalten. Wir pflegen Bäume dort, wo sie wachsen.",
  },
  {
    icon: "faellkran", href: "/leistungen/faellkran", title: "Spezialfällung", photo: "/assets/greifsaege-am-stamm.webp", position: "50% 46%",
    alt: "Eine Greifsäge fasst einen Stammabschnitt.",
    copy: "Wo Häuser, Straßen oder Leitungen wenig Raum lassen, tragen wir den Baum Stück für Stück ab.",
  },
  {
    icon: "gutachten-beratung", href: "/leistungen/gutachten-beratung", title: "Baumberatung", photo: fotos[4].src, position: "50% 28%", alt: fotos[4].alt,
    copy: "Ein Riss im Stamm oder ein lichter Wipfel? Wir schauen mit Ihnen vor Ort hin und besprechen die nächsten Schritte.",
  },
] as const;

export default function Home() {
  const organization = {
    "@context": "https://schema.org", "@type": "Organization", name: locations[0].company, url: siteUrl,
    logo: new URL("/assets/baumdienst-enbergs-logo.png", siteUrl).href, sameAs: socialProfiles.map(profile => profile.href),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <section className={styles.hero} aria-labelledby="start-title">
        <div className={`woodcut-corner ${styles.intro}`}>
          <span className={styles.kicker}>Baumdienst im Ruhrgebiet</span>
          <h1 id="start-title">Arbeitsplatz<br /><em>Baumkrone.</em></h1>
          <p>Baumpflege, Spezialfällung und Beratung aus Bottrop-Kirchhellen und Castrop-Rauxel. Wir kümmern uns um Ihren Baum, vom Wurzelraum bis in die Krone.</p>
          <div className={styles.heroLinks}>
            <Link className={styles.yellowButton} href="/anfrage-vorbereiten">Besichtigung anfragen</Link>
            <a className={styles.lightLink} href="#leistungen">Zu den Leistungen</a>
          </div>
        </div>
        <HeroSlide />
      </section>

      <aside className={styles.reviewStrip} aria-label="Google-Bewertungen beider Standorte">
        <div className={styles.reviewStripInner}>
          <p className={styles.stripLabel}>Google-Rezensionen</p>
          {googleProfiles.map(profile => (
            <a className={styles.stripRating} key={profile.location} href={profile.url}>
              <strong><span aria-hidden="true">★</span> {profile.score}<small>/5</small></strong>
              <span>{profile.location}<small>{profile.count} Rezensionen</small></span>
            </a>
          ))}
          <a className={styles.inkLink} href="#kundenstimmen">Kundenstimmen lesen</a>
        </div>
      </aside>

      <section id="leistungen" className={`woodcut-corner ${styles.services}`} aria-labelledby="service-title">
        <div className="container">
          <div className={styles.sectionTop}>
            <div><span className={styles.label}>Unsere Leistungen</span><h2 id="service-title">Was Ihr Baum braucht.</h2></div>
            <Link className={styles.inkLink} href="/leistungen">Alle Leistungen ansehen</Link>
          </div>
          <div className={styles.cards}>
            {specialties.map(service => (
              <Link key={service.href} href={service.href} className={styles.card}>
                <div className={styles.cardPhoto}><Image src={service.photo} alt={service.alt} fill sizes="(max-width: 700px) 100vw, 31vw" style={{ objectPosition: service.position }} /></div>
                <h3><FieldIcon name={service.icon} size={32} />{service.title}</h3>
                <p>{service.copy}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.journal} aria-labelledby="journal-title">
        <div className="container">
          <div className={styles.sectionTop}>
            <div><span className={styles.label}>Einsatzgalerie &amp; Neuigkeiten</span><h2 id="journal-title">Vor Ort <em>mit Enbergs.</em></h2></div>
          </div>
          <div className={styles.journalLayout}>
            <Link href="/galerie" className={styles.galleryCard}>
              <div className={styles.pair}>
                {[fotos[3], fotos[12]].map(photo => <div key={photo.id}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 47vw, 29vw" /></div>)}
              </div>
              <div className={styles.galleryCaption}><FieldIcon name="galerie" size={29} /><span>Zur Einsatzgalerie</span><small>{fotos.length} Fotografien</small><span aria-hidden="true">↗</span></div>
            </Link>
            <div className={styles.newsList}>
              <h3><FieldIcon name="neuigkeiten" size={26} /> Aus der Praxis</h3>
              {newsArticles.map(article => {
                const cover = fotos[article.coverId - 1];
                return <Link href={`/neuigkeiten/${article.slug}`} key={article.slug} className={styles.story}>
                  <Image src={cover.src} alt="" width={92} height={90} sizes="76px" />
                  <span><small>{article.category}</small><strong>{article.title}</strong></span><span aria-hidden="true">↗</span>
                </Link>;
              })}
              <Link className={styles.inkLink} href="/neuigkeiten">Alle Neuigkeiten lesen</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="kundenstimmen" className={styles.reviews} aria-labelledby="reviews-title">
        <div className="container">
          <div className={styles.sectionTop}>
            <div><span className={styles.label}>Kundenstimmen auf Google</span><h2 id="reviews-title">Nach dem <em>Einsatz.</em></h2></div>
          </div>
          <div className={styles.quotes}>{customerVoices.map(voice => (
            <figure key={voice.name}>
              <span className={styles.stars} aria-label="5 von 5 Sternen" role="img">★★★★★</span>
              <blockquote cite={voice.url}>„{voice.quote}“</blockquote>
              <figcaption><a href={voice.url}>{voice.name}</a><span> · {voice.location}</span></figcaption>
            </figure>
          ))}</div>
          <div className={styles.reviewSources}>
            <p>Ausgewählte Rezensionsauszüge · Stand {reviewDate}</p>
            {googleProfiles.map(profile => <a key={profile.location} href={profile.url}>Alle Rezensionen für {profile.location}</a>)}
          </div>
        </div>
      </section>

      <section className={styles.machinery} aria-labelledby="machine-title">
        <div className={styles.machinePhoto}><Image src="/assets/raupenbuehne-im-bestand.webp" alt="Eine gelbe Raupenbühne steht mit ausgefahrenen Stützen auf einem schmalen Weg." fill sizes="(max-width: 740px) 100vw, 58vw" /></div>
        <div className={styles.machineCopy}>
          <span className={styles.label}>Maschinenpark</span>
          <h2 id="machine-title">Wenn der Zugang<br />schmal wird.</h2>
          <p>Die Raupenbühne kommt auch durch schmale Zufahrten. Vor Ort fahren wir die Stützen aus und bringen den Arbeitskorb dorthin, wo ein Ast geschnitten werden muss.</p>
          <Link className={styles.inkLink} href="/maschinenpark">Unsere Technik kennenlernen</Link>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="contact-title">
        <div className="container">
          <div className={styles.contactLayout}>
            <div><span className={styles.label}>Kontakt</span><h2 id="contact-title">Schauen wir uns<br />Ihren Baum an.</h2></div>
            <div className={styles.contactText}><p>Ob einzelne Eiche im Garten oder eine ganze Baumreihe an der Straße – erzählen Sie uns, worum es geht.</p>
              <Link className={styles.darkButton} href="/anfrage-vorbereiten">Besichtigung anfragen</Link>
              <a className={styles.phone} href={`tel:${locations[0].tel}`}>Zentrale anrufen · {locations[0].phone}</a>
            </div>
          </div>
        </div>
      </section>
      <div className={styles.regionBar}>
        <div className={styles.regionInner}>
          <span className={styles.regionLabel}><FieldIcon name="standort" size={24} />Unsere Standorte</span>
          <div className={styles.regionLinks}><Link href="/einsatzgebiete/bottrop-kirchhellen">Bottrop-Kirchhellen</Link><span aria-hidden="true">/</span><Link href="/einsatzgebiete/castrop-rauxel">Castrop-Rauxel</Link></div>
          <Link className={styles.inkLink} href="/einsatzgebiete">Einsatzort finden</Link>
        </div>
      </div>
    </>
  );
}
