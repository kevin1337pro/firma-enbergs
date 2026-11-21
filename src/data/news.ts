type NewsFigure = { id: number; caption: string };

type NewsSection = {
  heading: string;
  paragraphs: string[];
  figures: NewsFigure[];
};

export type NewsArticle = {
  slug: string;
  category: string;
  title: string;
  description: string;
  date: string;
  coverId: number;
  coverCaption: string;
  introduction: string;
  sections: NewsSection[];
  service: { href: string; label: string };
  region: { href: string; label: string };
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "baumpflege-besichtigung-von-der-rinde-zur-krone",
    category: "Baumpflege",
    title: "Was ein Baum beim ersten Rundgang erzählt",
    description: "Von der Borke bis zur äußeren Krone: Eine Bildreportage zeigt, worauf Enbergs bei der Besichtigung zur Baumpflege im Ruhrgebiet achtet.",
    date: "2026-11-21",
    coverId: 1,
    coverCaption: "Der Blick am Stamm entlang zeigt die Verzweigung aus einer Perspektive, die auf einem Gartenfoto schnell fehlt.",
    introduction: "Manchmal beginnt eine Anfrage mit einem einzigen Detail: „An der Rinde ist mir etwas aufgefallen.“ Für die Besichtigung treten wir erst einmal ein paar Schritte zurück. Ein Baum erzählt im Zusammenhang mit seiner Krone, seinen Nachbarn und dem Platz, auf dem er steht, deutlich mehr.",
    sections: [
      {
        heading: "Zuerst das ganze Bild",
        paragraphs: [
          "Ein gerader Stamm kann oben in eine weit ausladende Krone übergehen. Bei Bäumen, die eng zusammenstehen, reicht dagegen schon ein kleiner Ortswechsel, um einen verdeckten Ast zu erkennen. Deshalb betrachten wir den Baum beim Rundgang von mehreren Seiten. Wir schauen auch, ob unter der Krone ein Gartenweg, eine Sitzbank oder das Dach des Nachbarn liegt.",
          "Die beiden Ansichten zeigen, wie verschieden dieser erste Eindruck ausfallen kann. Im einen Bild ist der Stamm bis weit nach oben zu verfolgen. Im anderen teilen sich mehrere Kronen den Himmel. Aus einer Aufnahme allein lässt sich der Pflegebedarf nicht zuverlässig ableiten.",
        ],
        figures: [
          { id: 4, caption: "Zwischen Bodendeckern und Nachbarbäumen wird die ganze Höhe des Stamms sichtbar." },
          { id: 5, caption: "Die Nadelkrone steht über einem dicht bepflanzten Garten. Am Boden blüht der Rhododendron." },
        ],
      },
      {
        heading: "Dann lohnt der nähere Blick",
        paragraphs: [
          "Beim nächsten Schritt kommen Stammfuß, Borke und Astansätze ins Blickfeld. Hat sich eine Stelle verändert? Wann ist sie zum ersten Mal aufgefallen? Solche Beobachtungen der Eigentümer ergänzen, was wir vor Ort sehen. Ein Foto hilft beim Wiederfinden, gerade wenn sich mehrere ähnlich aussehende Bäume auf dem Grundstück befinden.",
          "Für eine Besichtigung in Bottrop-Kirchhellen oder anderswo im Ruhrgebiet genügen zunächst der Standort und eine kurze Beschreibung. Hilfreich sind je eine Aufnahme des ganzen Baums und des auffälligen Bereichs, vom Boden aus fotografiert. Ob ein Pflegeschnitt, eine weitere Untersuchung oder zunächst Beobachtung sinnvoll ist, klären wir beim Termin.",
        ],
        figures: [
          { id: 6, caption: "Die Nahaufnahme hält eine Vertiefung in der Borke fest. Für die Einordnung gehören Stamm und Krone dazu." },
          { id: 10, caption: "Durch das Gegenlicht treten Blätter und Fruchtstände am Kronenrand hervor." },
        ],
      },
    ],
    service: { href: "/leistungen/baumpflege", label: "Baumpflege und Kronenschnitt" },
    region: { href: "/einsatzgebiete/bottrop-kirchhellen", label: "Baumdienst in Bottrop-Kirchhellen" },
  },
  {
    slug: "arbeitsbuehne-baumpflege-zufahrt-und-standplatz",
    category: "Maschinenpark",
    title: "Wie die Arbeitsbühne in die Krone kommt",
    description: "Baumpflege mit der Arbeitsbühne beginnt am Boden. Einsatzfotos zeigen, welche Rolle Zufahrt, Standplatz und seitliche Reichweite spielen.",
    date: "2026-11-21",
    coverId: 7,
    coverCaption: "Die Krone füllt fast das ganze Bild. Erst der schräg aufsteigende Ausleger macht die Entfernung zum Standplatz sichtbar.",
    introduction: "Vom Gartenweg aus scheint ein Ast manchmal ganz nah. Für den Arbeitskorb kann er trotzdem schwer erreichbar sein. Zwischen dem Ast und dem Platz für die Maschine liegen eine Hecke, eine Baumreihe oder schlicht ein paar Meter mehr als gedacht. Die Planung beginnt dort, wo die Räder den Boden berühren.",
    sections: [
      {
        heading: "Der Weg zur Arbeitsstelle",
        paragraphs: [
          "Passt das Fahrzeug durch das Tor und um die nächste Kurve? Gibt der Untergrund genug Halt? Kann die Bühne am vorgesehenen Platz abgestützt werden? Diese Fragen gehören zur Besichtigung. Eine schmale Durchfahrt ist nur ein Teil davon. Auch der Weg hinter dem Tor und der Platz für Holz und Schnittgut spielen eine Rolle.",
          "Eine Aufnahme der Einfahrt ist für die Vorbereitung besonders hilfreich, wenn sie auch den anschließenden Weg zeigt. Bei Einsätzen in Wohnanlagen besprechen wir zudem, welche Zugänge während der Arbeiten nutzbar bleiben müssen.",
        ],
        figures: [
          { id: 9, caption: "Zwischen Hecke und Fahrzeug bleibt ein schmaler Korridor. Die Zufahrt gehört deshalb mit auf den Plan." },
          { id: 2, caption: "Der Korb erreicht den Stamm zwischen dicht stehenden Bäumen. Der Ausleger kommt seitlich aus dem Bestand." },
        ],
      },
      {
        heading: "Höhe allein genügt selten",
        paragraphs: [
          "Wenn der Korb aufsteigt, zählt die seitliche Entfernung zum Baum genauso wie die Arbeitshöhe. Die kürzeste Linie von unten führt nicht unbedingt zwischen den Ästen hindurch. Wir betrachten deshalb die Krone vom möglichen Standplatz aus und stimmen die Zugangstechnik darauf ab.",
          "Die Bilder wechseln von der Außenansicht zum Blick direkt am Ausleger entlang. Sie zeigen auch, warum zwei ähnlich hohe Bäume ganz unterschiedliche Anforderungen an den Maschinenpark stellen können.",
        ],
        figures: [
          { id: 3, caption: "Aus dieser Perspektive endet der gelbe Ausleger unmittelbar am Korb unter dem Blätterdach." },
          { id: 8, caption: "In der Seitenansicht wird sichtbar, wie weit der Korb zwischen benachbarte Kronen reicht." },
          { id: 12, caption: "Im Gegenlicht lässt sich der Verlauf des Auslegers vom Boden bis in die Krone verfolgen." },
        ],
      },
    ],
    service: { href: "/maschinenpark", label: "Arbeitsbühnen und Spezialtechnik" },
    region: { href: "/einsatzgebiete/castrop-rauxel", label: "Baumdienst in Castrop-Rauxel" },
  },
  {
    slug: "baumarbeiten-arbeitskorb-und-bodenmannschaft",
    category: "Team im Einsatz",
    title: "Ein Schnitt, zwei Perspektiven",
    description: "Blick in den Arbeitskorb und auf den Boden: Diese Bildreportage zeigt, wie das Team bei Baumarbeiten im Ruhrgebiet seine Aufgaben abstimmt.",
    date: "2026-11-21",
    coverId: 13,
    coverCaption: "Am Stamm sind frische Schnittflächen zu sehen. Der Arbeitskorb ermöglicht den seitlichen Zugang.",
    introduction: "Aus der Nähe sieht man die frische Schnittfläche und die Späne. Ein paar Schritte weiter zurück erkennt man erst, wo der Arbeitskorb in der Krone steht. Beide Blickwinkel gehören zu unserem Alltag. Die Abstimmung zwischen dem Team am Baum und den Kollegen am Boden begleitet den ganzen Einsatz.",
    sections: [
      {
        heading: "Oben zählt der einzelne Ast",
        paragraphs: [
          "Im Korb verändert sich die Perspektive auf das Astgerüst. Verzweigungen, die sich vom Boden aus überlagern, liegen plötzlich in verschiedenen Ebenen. Vor der Arbeit stimmen wir ab, welche Kronenbereiche bearbeitet werden und welche Flächen darunter frei bleiben müssen.",
          "Bodenmannschaft und Kollegen im Korb halten Kontakt. So lässt sich die Arbeit unterbrechen, wenn sich am Weg, an einer Zufahrt oder im Arbeitsbereich etwas ändert. Für Anwohner ist deshalb wichtig, vor Beginn zu wissen, welche Bereiche während des Einsatzes gesperrt sind.",
        ],
        figures: [
          { id: 11, caption: "Der Blick durch die Blätter zeigt die Unterseite des Arbeitskorbs und die Äste darüber." },
          { id: 14, caption: "Vor dem hellen Himmel ist der Korb am äußeren Rand der Krone gut zu erkennen." },
        ],
      },
      {
        heading: "Unten geht die Arbeit weiter",
        paragraphs: [
          "Am Boden treffen Holz, Astwerk und Werkzeug wieder zusammen. Was mit dem Holz geschieht, vereinbaren wir mit dem Auftraggeber: Ein Teil kann auf dem Grundstück bleiben, anderes Material wird aufgearbeitet oder abgefahren. Bei engem Zugang beeinflusst dieser Weg schon die Planung der Baumarbeiten.",
          "Auch das Werkzeug gehört zum Abschluss. Die beiden Detailaufnahmen holen die Motorsäge aus der großen Baumansicht ins Bild. Vor dem nächsten Einsatz kontrolliert das Team den Zustand der Ausrüstung. Erst wenn Arbeitsfläche, Material und Werkzeug wieder geordnet sind, ist der Auftrag vor Ort abgeschlossen.",
        ],
        figures: [
          { id: 15, caption: "Am Boden liegt die Motorsäge im Herbstlaub. Dahinter öffnet sich der Blick auf den Arbeitsbereich." },
          { id: 16, caption: "Aus der Nähe sind die einzelnen Glieder und Schneidezähne der Sägekette erkennbar." },
        ],
      },
    ],
    service: { href: "/leistungen/baumfaellung", label: "Baumfällung und Holzaufarbeitung" },
    region: { href: "/einsatzgebiete/ruhrgebiet", label: "Unsere Einsatzgebiete im Ruhrgebiet" },
  },
];

export function formatNewsDate(isoDate: string) {
  return new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(isoDate));
}
