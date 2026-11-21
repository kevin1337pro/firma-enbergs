// Geography: Stadt Bottrop (Klimaanalyse), Stadt Castrop-Rauxel (Daten und Fakten)
// and Regionalverband Ruhr (Städte und Kreise). These groups orient incoming enquiries.
export const areaGroups = [
  {
    title: "Bottrop und der Nordwesten",
    towns: ["Bottrop", "Bottrop-Kirchhellen", "Dinslaken", "Dorsten", "Gladbeck", "Hünxe", "Schermbeck"],
  },
  {
    title: "Westliches und mittleres Revier",
    towns: ["Duisburg", "Essen", "Gelsenkirchen", "Herten", "Marl", "Mülheim an der Ruhr", "Oberhausen"],
  },
  {
    title: "Castrop-Rauxel und Umgebung",
    towns: ["Bochum", "Castrop-Rauxel", "Datteln", "Dortmund", "Herne", "Lünen", "Oer-Erkenschwick", "Recklinghausen", "Waltrop", "Witten"],
  },
];

export function regionRequestHref(town: string) {
  return "/anfrage-vorbereiten?ort=" + encodeURIComponent(town);
}

const bottropTreeOffice = {
  label: "Stadt Bottrop · Straßenbäume und Fällgenehmigungen",
  href: "https://www.bottrop.de/vv/produkte/dezernat4/68/Strassenbaeume-Baumschutzsatzung-Baumkataster-Faellgenehmigungen.php",
};

export const regions = [
  {
    slug: "bottrop", name: "Bottrop", officeIndexes: [0], town: "Bottrop",
    intro: "Hinter dem Reihenhaus in Fuhlenbrock, am Gehweg in Eigen oder im Hof einer Wohnanlage in Batenbrock entscheidet der Zugang zum Baum darüber, wie wir arbeiten können.",
    guidanceTitle: "Ein Zugang für Mensch und Maschine",
    guidance: [
      "Liegt der Garten hinter dem Haus, hilft uns die Breite der schmalsten Durchfahrt. Gibt es Stufen, einen Carport oder eine Tiefgarage unter der Hoffläche? Diese Angaben brauchen wir, um den Zugang bis zum Stamm zu beurteilen.",
      "Bei einem Baum am Gehweg ist die Grundstücksgrenze wichtig. Für Fragen zu städtischen Straßenbäumen sowie zu Fällgenehmigungen für private Bäume nennt die Stadt Bottrop die zuständigen Stellen.",
    ],
    resource: bottropTreeOffice,
    serviceSlugs: ["baumpflege", "seilklettertechnik", "gutachten-beratung"],
  },
  {
    slug: "bottrop-kirchhellen", name: "Bottrop-Kirchhellen", officeIndexes: [0], town: "Bottrop-Kirchhellen",
    intro: "An der Adelsbredde sitzt unser Kirchhellener Büro. Für eine Besichtigung in Feldhausen, Grafenwald oder Kirchhellen-Mitte können Sie den Ort direkt bei uns angeben.",
    guidanceTitle: "Die richtige Einfahrt finden",
    guidance: [
      "Auf einem Hof oder einem Grundstück am Feldrand kann die Zufahrt zum Baum an einer anderen Straße liegen als das Wohnhaus. Nennen Sie uns deshalb zusätzlich zur Hausanschrift die Einfahrt oder einen gut sichtbaren Treffpunkt.",
      "Verläuft der Zugang über eine Wiese oder einen Wirtschaftsweg, beschreiben Sie bitte den Untergrund. Bei mehreren Bäumen hilft eine einfache Skizze mit den Baumstandorten. Für das Kirchhellener Stadtgebiet finden Sie die örtliche Baumschutzsatzung bei der Stadt Bottrop.",
    ],
    resource: { label: "Stadt Bottrop · Baumschutzsatzung", href: "https://www.bottrop.de/rathaus/ortsrecht/bauwesen/baumschutzsatzung.php" },
    serviceSlugs: ["baumpflege", "baumfaellung", "wurzelstockfraesen"],
  },
  {
    slug: "castrop-rauxel", name: "Castrop-Rauxel", officeIndexes: [1], town: "Castrop-Rauxel",
    intro: "Von der Klöcknerstraße aus koordiniert unser Castrop-Rauxeler Büro Anfragen aus den Stadtteilen und den Nachbarstädten Dortmund, Bochum, Herne, Recklinghausen, Datteln und Waltrop.",
    guidanceTitle: "Den Baum auf dem Grundstück zuordnen",
    guidance: [
      "Eine Hausnummer allein beschreibt einen Baum auf einem größeren Gelände selten eindeutig. Liegt er etwa hinter dem Garagenhof oder direkt am öffentlichen Gehweg? Eine Markierung im Lageplan hilft bei der ersten Abstimmung.",
      "Für einen geschützten Baum in Castrop-Rauxel stellt der EUV Stadtbetrieb Informationen zu Rückschnitt und Fällung, das Antragsformular und einen Zugang zum Geoportal bereit. Einen vorhandenen Lageplan oder ein Aktenzeichen können Sie zur Besichtigung bereithalten.",
    ],
    resource: { label: "EUV Stadtbetrieb · Baumschutz in Castrop-Rauxel", href: "https://www.euv-stadtbetrieb.de/tiefbau/stadtgruen-friedhofswesen/baumschutz" },
    serviceSlugs: ["gutachten-beratung", "problembaum-gefahrbaum", "faellkran"],
  },
  {
    slug: "ruhrgebiet", name: "Ruhrgebiet", officeIndexes: [0, 1], town: "",
    intro: "Wenn Sie mehrere Grundstücke im Revier betreuen, können Sie die Besichtigungen gemeinsam anfragen. Unsere Büros in Kirchhellen und Castrop-Rauxel stimmen die einzelnen Orte mit Ihnen ab.",
    guidanceTitle: "Mehrere Flächen in einer Anfrage",
    guidance: [
      "Geben Sie je Grundstück Stadt, Straße und eine Kontaktperson für den Zugang an. Markieren Sie, wo zuerst ein Termin gebraucht wird und welche Flächen wir nur zu bestimmten Zeiten betreten können.",
      "Ein vorhandenes Baumkataster erleichtert die Zuordnung. Nutzen Sie die Baumnummern auch auf Fotos und notieren Sie je Nummer das Anliegen. Bei Grundstücken in verschiedenen Städten klären wir für jede Fläche gesondert, welche Unterlagen bereits vorliegen.",
    ],
    resource: { label: "Regionalverband Ruhr · Städte und Kreise der Region", href: "https://www.rvr.ruhr/politik-regionalverband/staedte-kreise/" },
    serviceSlugs: ["gutachten-beratung", "baumpflege", "rodung-baufeldfreimachung"],
  },
];
