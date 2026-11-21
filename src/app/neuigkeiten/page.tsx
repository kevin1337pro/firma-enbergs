import type { Metadata } from "next";
import Link from "next/link";

import { formatNewsDate, newsArticles } from "@/data/news";
import { NewsPhoto, findNewsPhoto } from "./news-photo";
import styles from "./news.module.css";

const title = "Neuigkeiten aus der Baumpflege im Ruhrgebiet";
const description = "Bildreportagen von Baumdienst Enbergs über Kronenpflege, Arbeitsbühnen und die Zusammenarbeit im Team. Einblicke in den Alltag am Baum.";
const cover = findNewsPhoto(newsArticles[0].coverId);

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/neuigkeiten" },
  openGraph: { type: "website", url: "/neuigkeiten", title, description, locale: "de_DE", siteName: "Baumdienst Enbergs", images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }] },
  twitter: { card: "summary_large_image", title, description, images: [cover.src] },
};

export default function NewsPage() {
  const [lead, ...otherArticles] = newsArticles;
  return (
    <div className={`container ${styles.index}`}>
      <header className={styles.indexIntro}>
        <h1>Neuigkeiten <em>aus dem Revier.</em></h1>
        <p>Fotoreportagen aus unserem Arbeitsalltag. Über die Menschen am Baum, ihre Werkzeuge und den Blick für die Krone.</p>
      </header>
      <article className={styles.feature}>
        <Link className={styles.featurePhoto} href={`/neuigkeiten/${lead.slug}`} aria-label={lead.title}>
          <NewsPhoto id={lead.coverId} sizes="(max-width: 760px) 95vw, 47vw" priority />
        </Link>
        <div className={styles.featureCopy}>
          <div className={styles.meta}><span>{lead.category}</span><time dateTime={lead.date}>{formatNewsDate(lead.date)}</time></div>
          <h2><Link href={`/neuigkeiten/${lead.slug}`}>{lead.title}</Link></h2>
          <p>{lead.introduction}</p>
          <Link className={styles.textLink} href={`/neuigkeiten/${lead.slug}`}>Reportage lesen</Link>
        </div>
      </article>
      <div className={styles.storyGrid}>
        {otherArticles.map((article) => (
          <article className={styles.storyCard} key={article.slug}>
            <Link className={styles.cardPhoto} href={`/neuigkeiten/${article.slug}`} aria-label={article.title}>
              <NewsPhoto id={article.coverId} sizes="(max-width: 680px) 92vw, 45vw" />
            </Link>
            <div className={styles.meta}><span>{article.category}</span><time dateTime={article.date}>{formatNewsDate(article.date)}</time></div>
            <h2><Link href={`/neuigkeiten/${article.slug}`}>{article.title}</Link></h2>
            <p>{article.description}</p>
          </article>
        ))}
      </div>
      <div className={styles.archiveFoot}><Link className={styles.textLink} href="/galerie">Alle Einsatzfotos in der Galerie</Link></div>
    </div>
  );
}
