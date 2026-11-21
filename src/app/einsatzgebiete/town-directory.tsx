"use client";

import Link from "next/link";
import { useState } from "react";

import { areaGroups, regionRequestHref } from "@/data/regions";
import styles from "./regions.module.css";

function searchable(value: string) {
  return value.toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ae/g, "a").replace(/oe/g, "o").replace(/ue/g, "u").replace(/ß/g, "ss");
}

export function TownDirectory() {
  const [query, setQuery] = useState("");
  const town = query.trim();
  const search = searchable(town);
  const groups = areaGroups.map((group) => ({
    ...group,
    towns: group.towns.filter((name) => searchable(name).includes(search)),
  })).filter((group) => group.towns.length);
  const count = groups.reduce((total, group) => total + group.towns.length, 0);

  return (
    <section id="orte" aria-labelledby="orte-heading" className={styles.directory}>
      <div className={styles.directoryHeading}>
        <div>
          <h2 id="orte-heading">Wo steht Ihr Baum?</h2>
          <p>Wählen Sie den Einsatzort für Ihre Besichtigungsanfrage.</p>
        </div>
        <div className={styles.finder}>
          <label htmlFor="ortsuche">Ortsliste durchsuchen</label>
          <input id="ortsuche" type="search" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="z. B. Dortmund" maxLength={100} aria-controls="ortsliste" />
        </div>
      </div>
      <div role="status" className={styles.results}>
        {town && (count ? count === 1 ? "Ein passender Einsatzort" : count + " passende Einsatzorte" : "Dieser Ort ist nicht in der Liste.")}
      </div>
      <div className={styles.groups} id="ortsliste">
        {groups.map((group) => (
          <div className={styles.group} key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.towns.map((name) => (
                <li key={name}>
                  <Link href={regionRequestHref(name)} aria-label={"Besichtigung in " + name + " anfragen"}>
                    {name}<span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link className={styles.other} href={town && !count ? regionRequestHref(town) : "/anfrage-vorbereiten"}>
        {town && !count ? "Besichtigung für „" + town + "“ anfragen" : "Einen anderen Einsatzort anfragen"} <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
