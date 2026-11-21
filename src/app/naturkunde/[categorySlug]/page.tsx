import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageIntro } from "@/components/section-heading";
import { getKnowledgeArticlesByCategory, getKnowledgeCategory, knowledgeCategories } from "@/data/nature-knowledge";
import { ArticleList } from "../article-list";

type Props = { params: Promise<{ categorySlug: string }> };

export function generateStaticParams() {
  return knowledgeCategories.map(({ slug }) => ({ categorySlug: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = getKnowledgeCategory(categorySlug);
  return category ? { title: `${category.title} · Naturkunde`, description: category.summary } : {};
}

export default async function NatureCategoryPage({ params }: Props) {
  const { categorySlug } = await params;
  const category = getKnowledgeCategory(categorySlug);
  if (!category) notFound();
  return (
    <section className="section">
      <div className="container stack-lg">
        <nav aria-label="Brotkrumennavigation" className="breadcrumbs"><Link href="/naturkunde">Naturkunde</Link><span aria-hidden="true">/</span><span>{category.title}</span></nav>
        <PageIntro eyebrow="Naturkunde" title={category.title} body={category.intro} />
        <ArticleList articles={getKnowledgeArticlesByCategory(categorySlug)} />
      </div>
    </section>
  );
}
