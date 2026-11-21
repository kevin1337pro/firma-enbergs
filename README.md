# Baumdienst Enbergs

Website für Baumdienst Enbergs im Ruhrgebiet. Das Projekt nutzt Next.js mit App Router, TypeScript, lokal eingebundenen Schriften und Einsatzbildern des Unternehmens.

## Lokal starten

Mit Node.js 20 und npm im Projektverzeichnis ausführen.

```sh
npm ci
npm run dev
```

Die Website läuft standardmäßig unter http://localhost:3000. Der Standardwert für die Sitemap-Basis lässt sich mit `NEXT_PUBLIC_SITE_URL` in `.env.local` überschreiben.

## Prüfen und bauen

```sh
npm run lint
npm run build
npm start
```

Entwicklung und Produktionsbuild verwenden getrennte Ausgabeverzeichnisse (`.next-dev` und `.next`). Die npm-Skripte synchronisieren die vom Projekt benötigten Server-Chunks.

## Inhalte

- `src/app` enthält die Seiten und den Kontakt-Endpunkt.
- `src/components` enthält die Navigation, die Bildstrecke und das gemeinsame Anfrageformular.
- `src/data` enthält Leistungen, Einsatzgebiete, Standortkontakte und Naturkunde.
- `public/assets` enthält das Bild- und Videomaterial. Briefing, Fachquellen und die ursprüngliche Roadmap liegen unter `docs/grundlagen`.

## Kontaktanfragen

Auf Vercel (`VERCEL=1`) erstellen beide Formulare im Browser einen vollständigen E-Mail-Entwurf an das Büro. Besucher prüfen und versenden die Nachricht im eigenen E-Mail-Programm. Für Webmail können sie Empfänger, Betreff und Nachricht kopieren.

Im lokalen Betrieb und auf eigenen Servern schreiben beide Formulare die Anfragen über `/api/contact` in `storage/contact-requests.ndjson`. Der Server benötigt Schreibzugriff auf dieses Verzeichnis und für den dauerhaften Betrieb ein persistentes Volume. Das Büro muss den Eingang dort abrufen. Das Verzeichnis ist von Git ausgeschlossen.
