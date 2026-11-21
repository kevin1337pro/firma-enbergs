import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro } from "@/components/section-heading";
import { knowledgeArticles, knowledgeCategories } from "@/data/nature-knowledge";
import { ArticleList } from "./article-list";

export const metadata: Metadata = { title: "Naturkunde", description: "Geschichten und Fachwissen über heimische Baumarten, Kronenpflege und das Leben der Bäume in der Stadt." };

export default function NaturePage() {
  return (
    <section className="section">
      <div className="container stack-lg">
        <PageIntro eyebrow="Naturkunde" title="Bäume besser verstehen."
          body="Was verrät die Borke über die Baumart? Wie bleibt unter einer Straßenkrone Platz? Einblicke in die Bäume, mit denen wir täglich arbeiten." />
        <nav aria-label="Themen der Naturkunde" className="chip-row">{knowledgeCategories.map((category) => (
          <Link key={category.slug} className="chip" href={`/naturkunde/${category.slug}`}>Thema {category.title}</Link>
        ))}</nav>
        <ArticleList articles={knowledgeArticles} />
      </div>
    </section>
  );
}
