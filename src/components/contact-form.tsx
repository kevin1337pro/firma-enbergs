"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";

import type { ServiceOption } from "@/data/site-content";

type ContactFormProps = {
  options: ServiceOption[];
  sourcePage: string;
  detailed?: boolean;
  selected?: string;
  location?: string;
  draftRecipient?: string;
};

type Choice = { name: string; label: string; values: string[] };

const projectFields: Choice[] = [
  { name: "requesterType", label: "Auftraggeber", values: ["Privatperson", "Hausverwaltung", "Kommune", "Gewerbe", "Bauträger"] },
  { name: "urgency", label: "Dringlichkeit", values: ["Flexibel", "Zeitnah", "Dringend"] },
  { name: "propertyType", label: "Grundstück", values: ["Privatgrundstück", "Wohnanlage", "Gewerbefläche", "Öffentliche Fläche", "Baustelle oder Baufeld"] },
  { name: "treeScope", label: "Umfang", values: ["Einzelbaum", "2 bis 5 Bäume", "Größerer Bestand"] },
  { name: "accessType", label: "Zufahrt", values: ["Direkte Zufahrt", "Enger Zugang", "Hinterhof oder Garten", "Unbekannt"] },
  { name: "goal", label: "Ziel der Arbeiten", values: ["Baum erhalten", "Baum entfernen", "Schaden einschätzen", "Befall beseitigen", "Fläche räumen", "Wurzelstock entfernen"] },
];

function ChoiceField({ field }: { field: Choice }) {
  return (
    <label>{field.label}
      <select defaultValue="" name={field.name}>
        <option value="">Keine Angabe</option>
        {field.values.map((value) => <option key={value}>{value}</option>)}
      </select>
    </label>
  );
}

function createDraft(formData: FormData, detailed: boolean) {
  const detailFields = [
    { name: "service", label: "Gewünschte Leistung" },
    { name: "location", label: "Einsatzort" },
    ...projectFields,
    { name: "urgent", label: "Dringendes Anliegen" },
    { name: "name", label: "Name" },
    { name: "email", label: "E-Mail" },
    { name: "phone", label: "Telefon" },
    { name: "company", label: "Unternehmen" },
    { name: "callbackWindow", label: "Gewünschte Rückrufzeit" },
  ];
  const details = detailFields.flatMap(({ name, label }) => {
    const value = formData.get(name)?.toString().trim();
    return value ? [`${label}: ${value}`] : [];
  });
  const subject = detailed ? "Bitte um Besichtigung" : "Anfrage an Baumdienst Enbergs";
  const message = formData.get("message")?.toString().trim() ?? "";
  const body = ["Guten Tag,", "", message, "", ...details].join("\n").replace(/\r?\n/g, "\r\n");
  return { subject, body };
}

export function ContactForm({ options, sourcePage, detailed = false, selected, location, draftRecipient }: ContactFormProps) {
  const sending = useRef(false);
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error" | "copied">("idle");
  const [manualCopy, setManualCopy] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    if (draftRecipient) {
      const { subject, body } = createDraft(formData, detailed);
      setManualCopy("");
      setStatus("idle");
      const submitter = (event.nativeEvent as SubmitEvent).submitter;
      if (submitter instanceof HTMLButtonElement && submitter.value === "copy") {
        const text = `An: ${draftRecipient}\r\nBetreff: ${subject}\r\n\r\n${body}`;
        try {
          await navigator.clipboard.writeText(text);
          setStatus("copied");
        } catch {
          setManualCopy(text);
        }
      } else {
        window.location.href = `mailto:${draftRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }
      return;
    }
    sending.current = true;
    setStatus("pending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return (
    <form className="contact-form" method="post" onSubmit={submit}>
      <input type="hidden" name="sourcePage" value={sourcePage} />
      <p className="form-note">Felder mit * sind erforderlich.</p>
      <section className="request-section">
        {detailed && <h2>Der Einsatz</h2>}
        <div className="form-grid">
          <label>Leistung *
            <select name="service" required defaultValue={options.find((item) => item.slug === selected)?.label ?? ""}>
              <option value="" disabled>Bitte wählen</option>
              {options.map((item) => <option key={item.slug}>{item.label}</option>)}
              <option>Ich wünsche eine Einschätzung</option>
            </select>
          </label>
          <label>Einsatzort *<input name="location" defaultValue={location} placeholder="Ort oder Stadtteil" required /></label>
        </div>
        {detailed && (
          <details className="request-options">
            <summary>Weitere Angaben zum Grundstück (optional)</summary>
            <div className="form-grid">{projectFields.map((field) => <ChoiceField key={field.name} field={field} />)}</div>
          </details>
        )}
        <label>Was ist vor Ort zu tun? *
          <textarea name="message" placeholder="Zum Beispiel Baumart, sichtbare Schäden oder Zugang zum Grundstück" required rows={4} />
        </label>
        {!detailed && <label className="checkbox"><input name="urgent" type="checkbox" value="ja" /><span>Mein Anliegen ist dringend.</span></label>}
      </section>
      <section className="request-section">
        {detailed && <h2>Ihre Kontaktdaten</h2>}
        <div className="form-grid">
          <label>Name *<input autoComplete="name" name="name" required /></label>
          <label>E-Mail *<input autoComplete="email" name="email" required type="email" /></label>
          <label>Telefon<input autoComplete="tel" type="tel" name="phone" /></label>
          <label>Unternehmen<input autoComplete="organization" name="company" /></label>
          {detailed && <ChoiceField field={{ name: "callbackWindow", label: "Gewünschte Rückrufzeit", values: ["Vormittags", "Mittags", "Nachmittags", "Flexibel"] }} />}
        </div>
      </section>
      <div className="contact-form__footer">
        <p className="form-note">{draftRecipient ? `Sie prüfen und versenden den Entwurf an ${draftRecipient} in Ihrem E-Mail-Programm. Für Webmail können Sie den Text kopieren.` : "Wir speichern Ihre Angaben zur Bearbeitung Ihrer Anfrage."} <Link href="/datenschutz">Datenschutzhinweise</Link></p>
        {draftRecipient ? (
          <div className="button-row">
            <button className="button" type="submit">E-Mail-Entwurf öffnen</button>
            <button className="button button--secondary" type="submit" value="copy">Anfrage kopieren</button>
          </div>
        ) : (
          <button className="button" disabled={status === "pending"} type="submit">{status === "pending" ? "Wird gesendet …" : "Anfrage senden"}</button>
        )}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {status === "success" && <p className="form-status form-status--success">Vielen Dank. Ihre Anfrage wurde gespeichert.</p>}
        {status === "error" && <p className="form-status form-status--error">Ihre Anfrage konnte nicht gespeichert werden. Prüfen Sie die Pflichtfelder oder kontaktieren Sie uns telefonisch.</p>}
        {status === "copied" && <p className="form-status form-status--success">Die Anfrage wurde kopiert. Sie können den Text jetzt in eine E-Mail einfügen.</p>}
        {manualCopy && <label>Markieren und kopieren Sie den Entwurf für Ihr E-Mail-Programm.
          <textarea readOnly value={manualCopy} rows={8} onFocus={(event) => event.target.select()} />
        </label>}
      </div>
    </form>
  );
}
