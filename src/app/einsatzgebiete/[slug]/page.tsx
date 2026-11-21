import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageIntro, SectionHeading } from "@/components/section-heading";
import { regions, regionRequestHref } from "@/data/regions";
import { locations, services } from "@/data/site-content";
import styles from "../regions.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return regions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const region = regions.find((item) => item.slug === slug);
  return region ? {
    title: "Baumdienst " + region.name,
    description: region.intro,
    alternates: { canonical: "/einsatzgebiete/" + region.slug },
  } : {};
}

export default async function RegionDetailPage({ params }: Props) {
  const { slug } = await params;
  const region = regions.find((item) => item.slug === slug);
  if (!region) notFound();
  const localServices = services.filter((service) => region.serviceSlugs.includes(service.slug));

  return (
    <section className="section">
      <div className="container stack-xl">
        <nav aria-label="Brotkrumennavigation" className="breadcrumbs">
          <Link href="/einsatzgebiete">Einsatzgebiete</Link><span aria-hidden="true">/</span><span>{region.name}</span>
        </nav>
        <PageIntro eyebrow="Einsatzgebiet" title={region.name} body={region.intro} />
        <div className={styles.detail}>
          <section className="stack">
            <SectionHeading title={region.guidanceTitle} />
            {region.guidance.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className={styles.resource} href={region.resource.href}>{region.resource.label} <span aria-hidden="true">↗</span></a>
          </section>
          <aside className={styles.contact}>
            <h2>{region.officeIndexes.length === 1 ? "Ihr Kontakt vor Ort" : "Ihre Kontakte im Revier"}</h2>
            {region.officeIndexes.map((index) => {
              const office = locations[index];
              return (
                <div key={office.title}>
                  <strong>{office.company}</strong>
                  <address>{office.address}<br />{office.city}</address>
                  <a href={"tel:" + office.tel}>{office.phone}</a>
                  <a href={"mailto:" + office.email}>{office.email}</a>
                </div>
              );
            })}
            <Link className={styles.booking} href={region.town ? regionRequestHref(region.town) : "/einsatzgebiete#orte"}>
              {region.town ? "Besichtigung anfragen" : "Einsatzort wählen"} <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
        <section className="stack-lg">
          <SectionHeading title="Passende Leistungen" />
          <div className="card-grid card-grid--compact">
            {localServices.map((service) => (
              <article className="card" key={service.slug}>
                <h3><Link href={"/leistungen/" + service.slug}>{service.shortTitle}</Link></h3>
                <p>{service.summary}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
