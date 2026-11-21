"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";

import { fotos, fotoThemen, type FotoThema } from "@/data/gallery";
import { ShareLinks } from "@/components/share-links";
import styles from "./gallery.module.css";

function FrameIcon({ kind }: { kind: "expand" | "close" | "prev" | "next" }) {
  const paths = {
    expand: "M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7",
    close: "m5 5 14 14M19 5 5 19",
    prev: "m14.5 5-7 7 7 7",
    next: "m9.5 5 7 7-7 7",
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[kind]} /></svg>;
}

export function Gallery() {
  const [filter, setFilter] = useState<FotoThema | "Alle">("Alle");
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const visible = filter === "Alle" ? fotos : fotos.filter((foto) => foto.thema === filter);
  const selected = index === null ? null : visible[index];
  const open = selected != null;

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  function show(event: MouseEvent<HTMLAnchorElement>, at: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setIndex(at);
    dialog.current.showModal();
  }

  function step(direction: number) {
    setIndex((current) => current === null ? null : (current + direction + visible.length) % visible.length);
  }

  function finishSwipe(event: TouchEvent) {
    const from = touch.current;
    touch.current = null;
    if (!from || event.touches.length || event.changedTouches.length !== 1) return;
    const deltaX = event.changedTouches[0].clientX - from.x;
    const deltaY = event.changedTouches[0].clientY - from.y;
    if (Math.abs(deltaX) > 55 && Math.abs(deltaX) > Math.abs(deltaY) * 1.6) step(deltaX < 0 ? 1 : -1);
  }

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label="Aufnahmen nach Thema filtern">
          {(["Alle", ...fotoThemen] as const).map((thema) => (
            <button key={thema} type="button" aria-pressed={filter === thema} aria-controls="fotoreihe" onClick={() => setFilter(thema)}>{thema}</button>
          ))}
        </div>
        <p className={styles.count} aria-live="polite" aria-atomic="true">{visible.length} Aufnahmen</p>
      </div>

      <ul className={styles.sheet} id="fotoreihe" aria-label="Einsatzfotos">
        {visible.map((foto, position) => (
          <li key={foto.id}>
            <a className={styles.tile} href={foto.src} onClick={(event) => show(event, position)} aria-label={foto.title + " – Großansicht öffnen"} aria-haspopup="dialog">
              <span className={styles.window}>
                <Image src={foto.src} alt={foto.alt} width={foto.width} height={foto.height}
                  sizes="(max-width: 600px) 46vw, (max-width: 940px) 45vw, 36vw" priority={position === 0} />
                <span className={styles.expand}><FrameIcon kind="expand" /></span>
              </span>
              <span className={styles.caption}>{foto.title}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className={styles.share}><ShareLinks label="Galerie teilen" /></div>

      <dialog ref={dialog} className={styles.lightbox} aria-label="Großansicht der Einsatzfotos"
        onClose={() => {
          setIndex(null);
          touch.current = null;
          opener.current?.focus({ preventScroll: true });
        }}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            step(event.key === "ArrowRight" ? 1 : -1);
          }
        }}>
        <div className={styles.viewer}>
          <div className={styles.viewerTop}>
            <span>Einsatzgalerie</span>
            <button type="button" className={styles.close} onClick={() => dialog.current?.close()} aria-label="Großansicht schließen">
              <span>Schließen</span><FrameIcon kind="close" />
            </button>
          </div>
          {selected && index !== null && (
            <>
              <div className={styles.stage}
                onTouchStart={(event) => { touch.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null; }}
                onTouchCancel={() => { touch.current = null; }} onTouchEnd={finishSwipe}>
                <Image key={selected.id} src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} unoptimized />
              </div>
              <div className={styles.viewerBottom}>
                <div aria-live="polite" aria-atomic="true">
                  <p className={styles.imageCount}>{index + 1} von {visible.length} · {selected.thema}</p>
                  <p className={styles.imageTitle}>{selected.title}</p>
                </div>
                <div className={styles.controls}>
                  <button type="button" aria-label="Vorheriges Foto" onClick={() => step(-1)}><FrameIcon kind="prev" /></button>
                  <button type="button" aria-label="Nächstes Foto" onClick={() => step(1)}><FrameIcon kind="next" /></button>
                </div>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
