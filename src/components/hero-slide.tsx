"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./hero-slide.module.css";

const photos = [
  {
    src: "/assets/back-foto-1.webp", position: "54% 13%", title: "Im Arbeitskorb",
    detail: "Baumpflege", alt: "Ein Enbergs-Mitarbeiter im orangefarbenen Arbeitsanzug blickt vom Arbeitskorb in die Baumkrone.",
  },
  {
    src: "/einblicke/13.webp", position: "50% 44%", title: "Am Stamm",
    detail: "Arbeiten am Baum", alt: "Beim Sägeschnitt aus dem Arbeitskorb fliegen Späne am Stamm.",
  },
  {
    src: "/einblicke/07.webp", position: "52% 53%", title: "Unter dem Blätterdach",
    detail: "Einsatztechnik", alt: "Ein gelb-weißer Ausleger reicht über einer Hecke in die grüne Krone.",
  },
];

function Chevron({ previous = false }: { previous?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={previous ? "m14.5 5-7 7 7 7" : "m9.5 5 7 7-7 7"} /></svg>;
}

export function HeroSlide() {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const move = (step: number) => setIndex(current => (current + step + photos.length) % photos.length);

  return (
    <figure className={styles.frame} aria-label="Einsatzfotos">
      <Image key={photo.src} className={styles.photo} src={photo.src} alt={photo.alt} fill priority={index === 0} sizes="(max-width: 700px) 100vw, 51vw" style={{ objectPosition: photo.position }} />
      <figcaption className={styles.caption}>
        <div aria-live="polite" aria-atomic="true">
          <span className={styles.captionLine}>{photo.detail} <span aria-hidden="true">/</span> {String(index + 1).padStart(2, "0")} von 03</span>
          <span className={styles.captionTitle}>{photo.title}</span>
        </div>
        <div className={styles.controls}>
          <button type="button" onClick={() => move(-1)} aria-label="Vorheriges Einsatzfoto"><Chevron previous /></button>
          <button type="button" onClick={() => move(1)} aria-label="Nächstes Einsatzfoto"><Chevron /></button>
        </div>
      </figcaption>
    </figure>
  );
}
