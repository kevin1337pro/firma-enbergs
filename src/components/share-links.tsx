"use client";

import { useState, type SyntheticEvent } from "react";
import { FieldIcon } from "./field-icon";
import styles from "./share-links.module.css";

export function ShareLinks({ label }: { label: string }) {
  const [url, setUrl] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");

  function prepare(event: SyntheticEvent<HTMLDetailsElement>) {
    if (event.currentTarget.open) {
      setUrl(window.location.origin + window.location.pathname);
      setCopyState("idle");
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopyState("copied");
    } catch {
      setCopyState("manual");
    }
  }

  const encoded = encodeURIComponent(url);
  return (
    <details className={styles.share} onToggle={prepare}>
      <summary><FieldIcon name="teilen" size={19} />{label}</summary>
      {url && (
        <div className={styles.options}>
          <a href={`https://wa.me/?text=${encoded}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encoded}`} target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <button type="button" onClick={copyLink}><FieldIcon name="link" size={17} />Link kopieren</button>
          <span className={styles.feedback} role="status">{copyState === "copied" ? "Link kopiert." : ""}</span>
          {copyState === "manual" && <label className={styles.manual}>Link zum Kopieren<input readOnly value={url} onFocus={event => event.currentTarget.select()} /></label>}
        </div>
      )}
    </details>
  );
}
