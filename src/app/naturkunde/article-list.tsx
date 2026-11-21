import Image from "next/image";
import Link from "next/link";

import { knowledgeArticles } from "@/data/nature-knowledge";

export function ArticleList({ articles }: { articles: typeof knowledgeArticles }) {
  return (
    <div className="card-grid card-grid--compact">
      {articles.map((article) => (
        <article key={article.slug} className="card knowledge-card">
          <div className="knowledge-card__media">
            <Image alt={article.coverAlt} fill sizes="(max-width: 760px) 100vw, 45vw" src={article.coverImage} style={{ objectFit: "cover" }} />
          </div>
          <div className="knowledge-card__content">
            <p className="eyebrow">{article.subtitle}</p>
            <h2><Link href={`/naturkunde/${article.categorySlug}/${article.slug}`}>{article.title}</Link></h2>
            <p>{article.teaser}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
