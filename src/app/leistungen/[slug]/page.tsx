import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FieldIcon } from "@/components/field-icon";
import { PageIntro, SectionHeading } from "@/components/section-heading";
import { services } from "@/data/site-content";

const photos: Record<string, { src: string; alt: string; position?: string }> = {
  baumpflege: { src: "/einblicke/02.webp", alt: "Eine Fachkraft erreicht vom Arbeitskorb aus einen Ast im belaubten Bestand.", position: "50% 46%" },
  "gutachten-beratung": { src: "/einblicke/06.webp", alt: "Detailaufnahme einer stark gefurchten Borke" },
  baumfaellung: { src: "/assets/arbeitsbuehne-am-industriebau.webp", alt: "Enbergs-Fahrzeug mit ausgefahrenem Arm neben einem Industriegebäude" },
  faellkran: { src: "/assets/greifsaege-am-stamm.webp", alt: "Greifsäge am Stamm während des Schnitts" },
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: service.shortTitle, description: service.summary } : {};
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <section className="section">
      <div className="container stack-xl">
        <nav aria-label="Brotkrumennavigation" className="breadcrumbs">
          <Link href="/leistungen">Leistungen</Link><span aria-hidden="true">/</span><span>{service.shortTitle}</span>
        </nav>
        <PageIntro eyebrow={service.shortTitle} title={service.title} body={service.intro} photo={photos[slug]} />
        <div className="split-layout">
          <article className="card stack">
            <FieldIcon name={service.slug} size={42} className="service-symbol" />
            <SectionHeading title="Unsere Arbeiten vor Ort" />
            <ul className="list">{service.scope.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article className="card stack">
            <SectionHeading title={service.question} />
            <p>{service.answer}</p>
          </article>
        </div>
        <div className="cta-banner">
          <div><p className="eyebrow">Besichtigung</p><h2>Besprechen wir Ihren Baum.</h2>
            <p>Nennen Sie uns den Ort und was Ihnen aufgefallen ist. Gemeinsam klären wir den nächsten Schritt.</p>
          </div>
          <Link className="button" href={`/anfrage-vorbereiten?leistung=${service.slug}`}>Besichtigung anfragen</Link>
        </div>
      </div>
    </section>
  );
}
