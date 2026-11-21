export const knowledgeCategories = [
  {
    slug: "baeume",
    title: "Bäume",
    summary: "Baumarten erkennen, Standorte verstehen und Stadtbäume pflegen.",
    intro: "Vom Ahornblatt am Wegesrand bis zur Krone über der Fahrbahn: Unsere Beiträge zeigen, wie Bäume wachsen und was das für ihre Pflege bedeutet.",
  },
];

export const knowledgeArticles = [
  {
    slug: "bergahorn",
    categorySlug: "baeume",
    title: "Der Bergahorn",
    subtitle: "Acer pseudoplatanus",
    teaser: "Seine Früchte drehen sich wie Propeller. Im Alter löst sich die Borke in Schuppen. Daran lässt sich der Bergahorn auch außerhalb der Blattzeit erkennen.",
    coverImage: "/assets/bergahorn-cover-excerpt.png",
    coverAlt: "Breite grüne Krone eines ausgewachsenen Bergahorns",
    coverCredit: "Titelmotiv aus dem Faltblatt „Der Bergahorn“, Schutzgemeinschaft Deutscher Wald.",
    sourceTitle: "Der Bergahorn · Schutzgemeinschaft Deutscher Wald",
    sourceUrl: "https://www.sdw.de/fileadmin/Bundesverband/01_Dateien/Infobl%C3%A4tter/Faltblatt_Bergahorn.pdf",
    sections: [
      { title: "Ein Baum der kühlen Lagen", text: "Der Bergahorn wächst besonders gut auf frischen, nährstoffreichen Böden. Im Mittelgebirge steht er oft zusammen mit Eschen, Bergulmen und Linden in feuchten Schluchten. In Parks und Alleen kann sich seine Krone weit ausbreiten." },
      { title: "Fünf Lappen, zwei Flügel", text: "Die Blätter stehen sich paarweise am Zweig gegenüber. Jedes Blatt hat fünf Lappen und einen gesägten Rand. Im Mai hängen die Blüten in länglichen Trauben. Später reifen die paarigen Flügelfrüchte, die der Wind vom Baum trägt." },
      { title: "Vom jungen Trieb zur alten Krone", text: "In jungen Jahren wächst die Art zügig. Ein alter Bergahorn kann höher als 30 Meter werden. Seine glatte Rinde verändert sich mit den Jahrzehnten zu einer schuppigen, fleckigen Borke." },
      { title: "Holz für den Instrumentenbau", text: "Das helle, fein strukturierte Holz eignet sich für Möbel, Parkett und Instrumente. Bei Streichinstrumenten wird es unter anderem für Böden und Zargen verwendet." },
    ],
    facts: [
      { label: "Baumart", value: "Sommergrüner Laubbaum" },
      { label: "Blüte", value: "Mai" },
      { label: "Früchte", value: "Paarige Flügelfrüchte" },
      { label: "Standort", value: "Frisch bis feucht" },
    ],
    relatedServiceSlugs: ["baumpflege", "gutachten-beratung"],
  },
  {
    slug: "lichtraumkegel-und-baumschnitt",
    categorySlug: "baeume",
    title: "Freier Raum unter der Krone",
    subtitle: "Lichtraumprofil und Jungbaumpflege",
    teaser: "Über Wegen und Straßen teilen sich Bäume den Platz mit Menschen und Fahrzeugen. Wer die junge Krone früh begleitet, kann spätere große Eingriffe oft vermeiden.",
    coverImage: "/assets/leistungen-5.webp",
    coverAlt: "Blick von unten auf einen Arbeitskorb zwischen Ästen",
    coverCredit: "Einsatzaufnahme von Baumdienst Enbergs.",
    sourceTitle: "Jürgen Rohrbach · FLL-Regelwerke zu urbanen Pflanztechnologien",
    sourceUrl: "https://wissen.julius-kuehn.de/mediaPublic/UrbanesGruen/FS/SG/08/FS_8__Stadtgruen_13_Rohrbach_.pdf",
    sections: [
      { title: "Was ist das Lichtraumprofil?", text: "Das Lichtraumprofil ist der Raum, der für die jeweilige Nutzung frei bleiben muss. Ein Baum am Gehweg steht vor anderen Anforderungen als einer an einer befahrenen Straße. Bereits bei der Pflanzung zählen deshalb Abstand, Wuchsform und die erwartete Kronengröße." },
      { title: "Die junge Krone begleiten", text: "Bei regelmäßigen Kontrollen lässt sich erkennen, welche Äste später in den Verkehrsraum ragen werden. Kleine, frühzeitige Schnitte können den Aufbau der Krone lenken. Die Fachkraft berücksichtigt dabei Leittrieb, Verzweigung und den Zustand des gesamten Baumes." },
      { title: "Bestand und Standort gemeinsam betrachten", text: "Bei älteren Straßenbäumen spielen auch Bodenverdichtung, knapper Wurzelraum und Schäden am Stamm eine Rolle. Welche Pflege vertretbar ist, ergibt sich aus dem Zusammenspiel von Baumzustand, verfügbarem Raum und Nutzung des Weges." },
    ],
    facts: [
      { label: "Thema", value: "Lichtraumprofil" },
      { label: "Einsatzort", value: "Straßen und Wege" },
      { label: "Pflege", value: "Erziehungs- und Aufbauschnitt" },
      { label: "Planung", value: "Baumart, Standort und Verkehrsraum" },
    ],
    relatedServiceSlugs: ["baumpflege", "gutachten-beratung", "problembaum-gefahrbaum"],
  },
];

export function getKnowledgeCategory(slug: string) {
  return knowledgeCategories.find((category) => category.slug === slug);
}

export function getKnowledgeArticlesByCategory(categorySlug: string) {
  return knowledgeArticles.filter((article) => article.categorySlug === categorySlug);
}

export function getKnowledgeArticle(categorySlug: string, articleSlug: string) {
  return knowledgeArticles.find((article) => article.categorySlug === categorySlug && article.slug === articleSlug);
}
