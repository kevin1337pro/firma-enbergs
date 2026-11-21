"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { ServiceOption } from "@/data/site-content";

import { FieldIcon } from "./field-icon";
import styles from "./site-header.module.css";

const menuLinks = [
  {
    href: "/leistungen", label: "Leistungen", image: "/einblicke/02.webp",
    caption: "Baumpflege aus dem Arbeitskorb.", position: "51% 45%",
  },
  {
    href: "/maschinenpark", label: "Maschinenpark", image: "/einblicke/08.webp",
    caption: "Mit dem Teleskopausleger bis in die Krone.", position: "63% 50%",
  },
  {
    href: "/ueber-uns", label: "Unternehmen", image: "/assets/back-foto-1.webp",
    caption: "Unser Team bei der Arbeit im Baumbestand.", position: "52% 36%",
  },
  {
    href: "/galerie", label: "Galerie", image: "/einblicke/13.webp",
    caption: "Ein Schnitt aus nächster Nähe.", position: "50% 45%",
  },
  {
    href: "/kontakt", label: "Kontakt", image: "/einblicke/09.webp",
    caption: "Für Sie unterwegs im Ruhrgebiet.", position: "51% 52%",
  },
];
const [serviceLink, ...otherMenuLinks] = menuLinks;
const primaryLinks = [serviceLink, menuLinks[1], menuLinks[3], { href: "/neuigkeiten", label: "Neuigkeiten" }];

const secondaryLinks = [
  { href: "/neuigkeiten", label: "Neuigkeiten" },
  { href: "/projekte", label: "Einsätze" },
  { href: "/", label: "Startseite" },
  { href: "/einsatzgebiete", label: "Einsatzgebiete" },
  { href: "/naturkunde", label: "Naturkunde" },
  { href: "/karriere", label: "Karriere" },
];

function activePage(pathname: string, href: string) {
  if (pathname === href) return "page";
  if (href !== "/" && pathname.startsWith(href + "/")) return "location";
  return undefined;
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className={styles.brand} aria-label="Baumdienst Enbergs – Startseite" onClick={onClick}>
      <span className={styles.tree} aria-hidden="true">
        <Image src="/assets/enbergs-baum.png" width={80} height={83} alt="" />
      </span>
      <span className={styles.wordmark}>
        <span aria-hidden="true">Baumdienst</span>
        <Image src="/assets/logo_enbergs_gmbh_nur_text.png" width={500} height={109} alt="" />
      </span>
    </Link>
  );
}

export function SiteHeader({ services }: { services: ServiceOption[] }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const serviceDetails = useRef<HTMLDetailsElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [preview, setPreview] = useState(serviceLink);

  function closeMenu() {
    dialog.current?.close();
  }

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("popstate", closeMenu);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("popstate", closeMenu);
    };
  }, [isOpen]);

  function openMenu() {
    setPreview(menuLinks.find(({ href }) => activePage(pathname, href)) ?? serviceLink);
    if (serviceDetails.current) {
      serviceDetails.current.open = pathname.startsWith("/leistungen/");
    }
    const menu = dialog.current;
    if (!menu) return;
    menu.showModal();
    menu.scrollTop = 0;
    closeButton.current?.focus();
    setIsOpen(true);
  }

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Brand />
        <nav className={styles.primary} aria-label="Hauptnavigation">
          {primaryLinks.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={activePage(pathname, href)}>{label}</Link>
          ))}
        </nav>
        <button
          className={styles.menuButton}
          type="button"
          aria-haspopup="dialog"
          aria-controls="enbergs-menu"
          aria-expanded={isOpen}
          onClick={openMenu}
        >
          <span>Menü</span>
          <span className={styles.lines} aria-hidden="true"><i /><i /></span>
        </button>
      </div>

      <dialog
        className={styles.dialog}
        ref={dialog}
        id="enbergs-menu"
        aria-label="Menü"
        onClose={() => setIsOpen(false)}
      >
        <div className={styles.dialogBar}>
          <Brand onClick={closeMenu} />
          <button className={styles.menuButton} type="button" ref={closeButton} onClick={closeMenu}>
            <span>Schließen</span>
            <span className={styles.cross} aria-hidden="true"><i /><i /></span>
          </button>
        </div>
        <div className={styles.menuBody}>
          <nav className={styles.menuNavigation} aria-label="Alle Seiten">
            <div className={styles.menuMain}>
              <div className={styles.serviceGroup} onMouseEnter={() => setPreview(serviceLink)} onFocus={() => setPreview(serviceLink)}>
                <Link className={styles.menuLink} href={serviceLink.href} aria-current={activePage(pathname, serviceLink.href)} onClick={closeMenu}>
                  {serviceLink.label}
                </Link>
                <details ref={serviceDetails} className={styles.serviceDetails}>
                  <summary>
                    <span>Einzelleistungen</span>
                    <span className={styles.expander} aria-hidden="true" />
                  </summary>
                  <ul>
                    {services.map(({ slug, label }) => {
                      const href = "/leistungen/" + slug;
                      return (
                        <li key={slug}>
                          <Link href={href} aria-current={activePage(pathname, href)} onClick={closeMenu}><FieldIcon name={slug} size={22} />{label}</Link>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              </div>
              {otherMenuLinks.map((item) => (
                <Link key={item.href} href={item.href} className={styles.menuLink} aria-current={activePage(pathname, item.href)}
                  onMouseEnter={() => setPreview(item)} onFocus={() => setPreview(item)} onClick={closeMenu}>
                  {item.label}
                </Link>
              ))}
            </div>
            <div className={styles.secondary}>
              {secondaryLinks.map(({ href, label }) => (
                <Link key={href} href={href} aria-current={activePage(pathname, href)} onClick={closeMenu}>{label}</Link>
              ))}
            </div>
          </nav>
          <aside className={styles.menuSide}>
            <figure className={styles.menuPhoto}>
              <div className={styles.imageStage}>
                {isOpen && menuLinks.map((item) => (
                  <Image key={item.href} src={item.image} alt="" fill
                    data-active={item.href === preview.href}
                    style={{ objectPosition: item.position }}
                    sizes="(max-width: 760px) 145px, 36vw" />
                ))}
              </div>
              <figcaption>{preview.caption}</figcaption>
            </figure>
            <Link href="/anfrage-vorbereiten" className={styles.request} onClick={closeMenu} aria-current={activePage(pathname, "/anfrage-vorbereiten")}>
              Anfrage vorbereiten
            </Link>
          </aside>
        </div>
      </dialog>
    </header>
  );
}
