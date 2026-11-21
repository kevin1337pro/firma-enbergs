import type { Metadata } from "next";

import { PageIntro, SectionHeading } from "@/components/section-heading";
import { locations } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Karriere",
  description: "Arbeiten bei Baumdienst Enbergs in Baumpflege, Seilklettertechnik und Bodenmannschaft. Kontakt für Ihre Bewerbung.",
};

const jobs = [
  { title: "Forstwirte und Baumpfleger", text: "Sie beurteilen Bäume, führen Pflege- und Fällarbeiten durch und stimmen die Arbeit mit den Kollegen am Boden ab." },
  { title: "Baumkletterer", text: "Sie erschließen schwer erreichbare Kronen, führen Schnitte am Seil aus und kennen die Anforderungen der Seilklettertechnik." },
  { title: "Baumpflegeassistenz", text: "Sie unterstützen das Team am Boden, bereiten Material vor und sorgen für einen geordneten Arbeitsplatz. Auch ein Quereinstieg ist möglich." },
];

export default function CareersPage() {
  const office = locations[0];
  return (
    <section className="section">
      <div className="container stack-xl">
        <PageIntro eyebrow="Karriere" title="Draußen ist Ihr Arbeitsplatz."
          body="Gute Baumarbeiten sind Teamarbeit. Bei Enbergs arbeiten Bodenmannschaft, Kletterer und Maschinenführer Hand in Hand. Wir freuen uns über Menschen, die mit anpacken und ihr Handwerk weiterentwickeln wollen."
          photo={{ src: "/assets/back-foto-1.webp", alt: "Mitarbeiter mit Enbergs-Jacke im Arbeitskorb zwischen Bäumen", position: "center 45%" }} />
        <section className="stack-lg">
          <SectionHeading title="Einstiegsmöglichkeiten" />
          <div className="card-grid">{jobs.map((job) => (
            <article className="card" key={job.title}><h3>{job.title}</h3><p>{job.text}</p></article>
          ))}</div>
        </section>
        <div className="split-layout">
          <article className="card stack"><SectionHeading title="Was Sie mitbringen" />
            <p>Für den Einstieg zählen ein Führerschein der Klasse B, Zuverlässigkeit und Freude an der Arbeit im Freien. Für die Arbeit am Seil sprechen wir mit Ihnen über Ihre Erfahrung und Qualifikationen.</p></article>
          <article className="card stack"><SectionHeading title="Was Sie erwartet" />
            <p>Regionale Einsätze, moderne Ausrüstung und Kolleginnen und Kollegen, auf die Sie sich verlassen können. Wir legen Wert auf Weiterbildung und leistungsgerechte Bezahlung.</p></article>
        </div>
        <div className="cta-banner">
          <div><h2>Lernen wir uns kennen.</h2><p>Schreiben Sie uns, in welchem Bereich Sie arbeiten möchten, oder rufen Sie unter <a href={`tel:${office.tel}`}>{office.phone}</a> an.</p></div>
          <a className="button" href={`mailto:${office.email}?subject=Bewerbung%20bei%20Enbergs`}>Per E-Mail bewerben</a>
        </div>
      </div>
    </section>
  );
}
