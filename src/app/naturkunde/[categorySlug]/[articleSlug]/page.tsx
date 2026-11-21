import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageIntro } from "@/components/section-heading";
import { getKnowledgeArticle, getKnowledgeCategory, knowledgeArticles } from "@/data/nature-knowledge";
import { services } from "@/data/site-content";

type Props = { params: Promise<{ categorySlug: string; articleSlug: string }> };

export function generateStaticParams() {
  return knowledgeArticles.map(({ slug, categorySlug }) => ({ categorySlug, articleSlug: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorySlug, articleSlug } = await params;
  const article = getKnowledgeArticle(categorySlug, articleSlug);
  return article ? { title: article.title, description: article.teaser } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { categorySlug, articleSlug } = await params;
  const article = getKnowledgeArticle(categorySlug, articleSlug);
  const category = getKnowledgeCategory(categorySlug);
  if (!article || !category) notFound();
  const related = services.filter(({ slug }) => article.relatedServiceSlugs.includes(slug));

  return (
    <article className="section">
      <div className="container stack-xl">
        <nav aria-label="Brotkrumennavigation" className="breadcrumbs">
          <Link href="/naturkunde">Naturkunde</Link><span aria-hidden="true">/</span>
          <Link href={`/naturkunde/${categorySlug}`}>{category.title}</Link><span aria-hidden="true">/</span><span>{article.title}</span>
        </nav>
        <PageIntro eyebrow={article.subtitle} title={article.title} body={article.teaser}
          photo={{ src: article.coverImage, alt: article.coverAlt }} />
        <div className="split-layout knowledge-layout">
          <div className="knowledge-article__flow">
            {article.sections.map((item) => <section key={item.title} className="stack"><h2>{item.title}</h2><p>{item.text}</p></section>)}
          </div>
          <aside className="card stack"><h2>Auf einen Blick</h2><dl className="fact-grid">
            {article.facts.map((fact) => <div className="fact-item" key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
          </dl></aside>
        </div>
        <div className="split-layout">
          <section className="card stack"><h2>Zum Weiterlesen</h2>
            <a href={article.sourceUrl}>{article.sourceTitle} (PDF)</a><p className="card-note">{article.coverCredit}</p>
          </section>
          <section className="card stack"><h2>Passende Leistungen</h2><div className="footer-links">
            {related.map((item) => <Link key={item.slug} href={`/leistungen/${item.slug}`}>{item.shortTitle}</Link>)}
          </div></section>
        </div>
      </div>
    </article>
  );
}
