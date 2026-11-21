import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ShareLinks } from "@/components/share-links";
import { formatNewsDate, newsArticles } from "@/data/news";
import { siteUrl } from "@/data/site-content";
import { findNewsPhoto, NewsPhoto } from "../news-photo";
import styles from "../news.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return newsArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);
  if (!article) return {};
  const cover = findNewsPhoto(article.coverId);
  const url = `/neuigkeiten/${article.slug}`;
  return {
    title: article.title, description: article.description,
    authors: [{ name: "Redaktion Baumdienst Enbergs", url: "/ueber-uns" }],
    alternates: { canonical: url },
    openGraph: {
      type: "article", url, locale: "de_DE", siteName: "Baumdienst Enbergs",
      title: article.title, description: article.description,
      publishedTime: article.date, section: article.category,
      images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: [cover.src] },
  };
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  const canonical = new URL(`/neuigkeiten/${slug}`, siteUrl).href;
  const photoIds = [article.coverId, ...article.sections.flatMap((section) => section.figures.map(({ id }) => id))];
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${canonical}#beitrag`,
    mainEntityOfPage: canonical, url: canonical, headline: article.title,
    description: article.description, datePublished: article.date, inLanguage: "de",
    articleSection: article.category,
    image: photoIds.map((id) => new URL(findNewsPhoto(id).src, siteUrl).href),
    author: { "@type": "Organization", name: "Redaktion Baumdienst Enbergs", url: new URL("/ueber-uns", siteUrl).href },
    publisher: { "@type": "Organization", name: "Baumdienst Enbergs GmbH", url: siteUrl },
  };

  return (
    <article className={`container ${styles.article}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <header className={styles.articleHero}>
        <div className={styles.headCopy}>
          <nav aria-label="Brotkrumennavigation" className={styles.breadcrumb}><Link href="/neuigkeiten">Neuigkeiten</Link><span aria-hidden="true">/</span>{article.category}</nav>
          <h1>{article.title}</h1>
          <p className={styles.lede}>{article.introduction}</p>
          <div className={styles.byline}><Link href="/ueber-uns">Redaktion Baumdienst Enbergs</Link><time dateTime={article.date}>{formatNewsDate(article.date)}</time></div>
        </div>
        <div className={styles.cover}>
          <NewsPhoto id={article.coverId} caption={article.coverCaption} sizes="(max-width: 760px) 92vw, 42vw" priority />
        </div>
      </header>
      {article.sections.map((section) => (
        <section key={section.heading} className={styles.chapter}>
          <div className={styles.chapterCopy}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className={styles.strip}>
            {section.figures.map((figure) => <NewsPhoto key={figure.id} id={figure.id} caption={figure.caption} sizes="(max-width: 760px) 46vw, 28vw" />)}
          </div>
        </section>
      ))}
      <aside className={styles.articleLinks}>
        <div><h2>Rund um diesen Einsatz</h2>
          <ul><li><Link href={article.service.href}>{article.service.label}</Link></li>
            <li><Link href={article.region.href}>{article.region.label}</Link></li>
            <li><Link href="/galerie">Fotogalerie der Einsätze</Link></li>
            <li><Link href="/kontakt">Kontakt zum Team</Link></li></ul>
        </div>
        <ShareLinks label="Beitrag teilen" />
      </aside>
      <nav aria-label="Weitere Reportagen" className={styles.more}>
        <h2>Weiterlesen</h2>
        {newsArticles.filter((item) => item.slug !== slug).map((related) => (
          <Link href={`/neuigkeiten/${related.slug}`} key={related.slug}>
            <span>{related.category}</span>{related.title}
          </Link>
        ))}
      </nav>
    </article>
  );
}
