const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ||
  (productionHost ? `https://${productionHost}` : "https://firma-enbergs.vercel.app");

export const locations = [
  {
    title: "Bottrop-Kirchhellen",
    company: "Baumdienst Enbergs GmbH",
    address: "Adelsbredde 13",
    city: "46244 Bottrop-Kirchhellen",
    phone: "02045 963 97 00",
    tel: "+4920459639700",
    email: "buero@baumdienst-enbergs.de",
    note: "Zentrale in Kirchhellen",
  },
  {
    title: "Castrop-Rauxel",
    company: "Baumdienst Enbergs Castrop GmbH",
    address: "Klöcknerstraße 97",
    city: "44579 Castrop-Rauxel",
    phone: "02305 929 86 66",
    tel: "+4923059298666",
    email: "info@baumdienst.de",
    note: "Standort im östlichen Ruhrgebiet",
  },
];

export type ServiceSlug =
  | "baumpflege"
  | "baumfaellung"
  | "problembaum-gefahrbaum"
  | "seilklettertechnik"
  | "faellkran"
  | "faellbagger"
  | "wurzelstockfraesen"
  | "rodung-baufeldfreimachung"
  | "eichenprozessionsspinner"
  | "gutachten-beratung";

export type Service = {
  slug: ServiceSlug;
  shortTitle: string;
  title: string;
  summary: string;
  intro: string;
  scope: string[];
  question: string;
  answer: string;
};

export const services: Service[] = [
  {
    slug: "baumpflege",
    shortTitle: "Baumpflege",
    title: "Gesunde Kronen, freie Wege.",
    summary: "Kronen pflegen, Totholz entfernen und Bäume an ihrem Standort erhalten.",
    intro: "Ein Ast reicht über den Gehweg, in der Krone hängen trockene Äste oder eine Baustelle rückt an den Stamm heran. Wir begutachten den Baum und besprechen, welche Pflege er braucht.",
    scope: ["Kronenpflege und Totholzentnahme nach ZTV-Baumpflege", "Lichtraum über Gehwegen und Fahrbahnen herstellen", "Wurzeln und Stamm bei Bauarbeiten schützen"],
    question: "Braucht jeder Baum regelmäßig einen Schnitt?",
    answer: "Baumart, Alter und Standort entscheiden. Häufig genügt eine Kontrolle. Junge Straßenbäume brauchen andere Pflege als ausgewachsene Bäume in einem Garten.",
  },
  {
    slug: "baumfaellung",
    shortTitle: "Baumfällung",
    title: "Wenn ein Baum weichen muss.",
    summary: "Geplante Fällungen mit Arbeitsbühne, Seilklettertechnik oder Kran.",
    intro: "Für eine Fällung prüfen wir Standfestigkeit, Zufahrt und den Platz am Boden. In bebauten Gärten oder an Straßen tragen wir den Baum bei Bedarf in einzelnen Stücken ab.",
    scope: ["Baum, Fallraum und benachbarte Gebäude vor Ort beurteilen", "Methode und Absicherung auf den Standort abstimmen", "Restholz aufarbeiten, häckseln oder abtransportieren"],
    question: "Was passiert mit dem Holz?",
    answer: "Wir vereinbaren vorab, welches Holz bei Ihnen bleibt und welches Material wir abfahren. Auch das Ausfräsen des Wurzelstocks können Sie mit anfragen.",
  },
  {
    slug: "problembaum-gefahrbaum",
    shortTitle: "Gefahrbäume",
    title: "Schäden am Baum einschätzen.",
    summary: "Risse, Schräglage und Sturmschäden vor Ort beurteilen lassen.",
    intro: "Ein frisch eingerissener Ast oder ein angehobener Wurzelteller braucht Aufmerksamkeit. Wir nehmen den Schaden auf und klären mit Ihnen, ob Pflege, Sicherung oder eine Fällung sinnvoll ist.",
    scope: ["Schäden an Krone, Stamm und Wurzelbereich beurteilen", "Umfeld und betroffene Verkehrsflächen einbeziehen", "Sicherungsmaßnahmen und weitere Untersuchungen abstimmen"],
    question: "Welche Angaben helfen bei einem Anruf?",
    answer: "Nennen Sie den genauen Standort, die sichtbare Veränderung und ob Straßen, Wege oder Gebäude betroffen sind. Halten Sie bei einem instabilen Baum Abstand.",
  },
  {
    slug: "seilklettertechnik",
    shortTitle: "Seilklettertechnik",
    title: "Baumarbeiten ohne breite Zufahrt.",
    summary: "Pflege und abschnittsweises Abtragen direkt aus der Krone.",
    intro: "In Hinterhöfen, dicht bepflanzten Gärten und an schwer erreichbaren Bäumen kann unser Kletterteam die Krone über Seile erschließen. Dafür beurteilen wir vorab den Zustand des Baums.",
    scope: ["Kronenpflege und Kronensicherung", "Abschnittsweiser Rückbau bei beengtem Fallraum", "Kontrolliertes Ablassen von Ästen und Stammteilen"],
    question: "Kommt Klettertechnik für meinen Garten infrage?",
    answer: "Das hängt von den Anschlagpunkten, der Stabilität des Baums und den Flächen unter der Krone ab. Wir prüfen die Bedingungen bei der Besichtigung.",
  },
  {
    slug: "faellkran",
    shortTitle: "Fällkran",
    title: "Große Kronen kontrolliert abtragen.",
    summary: "Spezialfällungen mit Greifsäge und dem Doll Tree Trimmer Z 930.",
    intro: "Wo Kronenteile nicht frei fallen dürfen, greift der Fällkran einzelne Abschnitte, trennt sie und legt sie gezielt ab. Das ist besonders an Straßen, Gebäuden und schwer zugänglichen Baumstandorten wichtig.",
    scope: ["Stellfläche, Reichweite und Ablageplatz prüfen", "Kronen- und Stammteile kontrolliert abnehmen", "Abtransport der Abschnitte koordinieren"],
    question: "Wie viel Platz braucht der Kran?",
    answer: "Neben der Zufahrt zählen die Tragfähigkeit des Bodens und der Platz zum Abstützen. Ob der Kran die Krone erreicht, lässt sich bei einem Termin vor Ort klären.",
  },
  {
    slug: "faellbagger",
    shortTitle: "Fällbagger",
    title: "Fällarbeiten auf großen Flächen.",
    summary: "Maschinelle Entnahme und geordnete Ablage von Gehölzen.",
    intro: "Bei der Räumung größerer Bestände kann ein Fällbagger Bäume greifen, abtragen und Holz für den Abtransport bündeln. Wir stimmen Bewegungsraum und Baustellenzufahrt mit Ihnen ab.",
    scope: ["Zugang und Bodenverhältnisse aufnehmen", "Gehölze maschinell entnehmen", "Holz sammeln und für die Abfuhr sortieren"],
    question: "Lassen sich weitere Arbeiten anschließen?",
    answer: "Ja. Je nach Ziel können Rodung, Mulchen oder Wurzelbeseitigung folgen. Wir planen die Arbeitsschritte gemeinsam mit Ihnen.",
  },
  {
    slug: "wurzelstockfraesen",
    shortTitle: "Wurzelstockfräsen",
    title: "Platz schaffen nach der Fällung.",
    summary: "Baumstubben entfernen, auch hinter Zäunen und in schmalen Gärten.",
    intro: "Ein zurückgebliebener Stubben kann Wege, Pflanzarbeiten oder den Rasenmäher behindern. Unsere Fräsen zerkleinern den Wurzelstock im Boden. Für schmale Zugänge stehen handgeführte Maschinen bereit.",
    scope: ["Zugangsbreite und Lage möglicher Leitungen klären", "Wurzelstock entsprechend der geplanten Nutzung fräsen", "Fräsgut abfahren und auf Wunsch Mutterboden liefern"],
    question: "Kann der Garten anschließend bepflanzt werden?",
    answer: "Sagen Sie uns, was auf der Fläche entstehen soll. Danach richten wir Frästiefe, Räumung und Bodenauftrag aus.",
  },
  {
    slug: "rodung-baufeldfreimachung",
    shortTitle: "Rodung",
    title: "Freie Flächen für den nächsten Schritt.",
    summary: "Gehölzbestände räumen und Flächen für Bau oder Neupflanzung vorbereiten.",
    intro: "Vom verwachsenen Grundstück bis zum Baufeld planen wir Rodung und Abfuhr passend zu Bewuchs, Boden und Folgenutzung. Erhaltenswerte Bäume und sensible Nachbarflächen stimmen wir vorab mit Ihnen ab.",
    scope: ["Gehölze aufnehmen und Räumungsgrenzen festlegen", "Forstmulcher, Bagger oder Roderechen einsetzen", "Holz, Wurzeln und Häckselgut nach Vereinbarung abfahren"],
    question: "Welche Angaben helfen bei der Planung?",
    answer: "Nützlich sind Flächengröße, Bewuchs, Zufahrt und der geplante Baubeginn. Auch Lagepläne und bekannte Leitungsverläufe helfen uns bei der Besichtigung.",
  },
  {
    slug: "eichenprozessionsspinner",
    shortTitle: "Eichenprozessionsspinner",
    title: "Befall an Eichen beurteilen.",
    summary: "Nester erkennen lassen und eine fachgerechte Beseitigung abstimmen.",
    intro: "An Eichen nahe Wegen, Spielplätzen und Gärten können Nester des Eichenprozessionsspinners ein Problem sein. Wir prüfen den Befall und besprechen mit Ihnen das geeignete Vorgehen.",
    scope: ["Befall und betroffene Bereiche vor Ort aufnehmen", "Zugang zur Krone mit Bühne oder Klettertechnik planen", "Beseitigung oder vorbeugende Maßnahmen abstimmen"],
    question: "Was sollte ich bei einem verdächtigen Nest tun?",
    answer: "Halten Sie Abstand und vermeiden Sie Kontakt mit Raupen und Nestern. Nennen Sie uns beim Anruf den Standort und die ungefähre Höhe des Nests.",
  },
  {
    slug: "gutachten-beratung",
    shortTitle: "Gutachten und Beratung",
    title: "Klarheit über den Zustand Ihres Baums.",
    summary: "Beratung, Schadensdiagnose und Wertermittlung vor Ort.",
    intro: "Soll ein alter Baum erhalten werden? Ist nach dem Sturm eine Untersuchung nötig? Wir sehen uns den Baum und sein Umfeld an, besprechen die Befunde und erläutern mögliche nächste Schritte.",
    scope: ["Zustand und sichtbare Veränderungen aufnehmen", "Pflegebedarf oder weitere Untersuchungen einordnen", "Umfang eines Gutachtens oder einer Wertermittlung vereinbaren"],
    question: "Was kann ich für die Besichtigung vorbereiten?",
    answer: "Hilfreich sind Standort, Anlass und frühere Schäden oder Arbeiten am Baum. Sagen Sie uns auch, wenn Sie eine schriftliche Stellungnahme benötigen.",
  },
];

export type ServiceOption = { slug: ServiceSlug; label: string };

export const serviceOptions: ServiceOption[] = services.map(({ slug, shortTitle }) => ({ slug, label: shortTitle }));

export const machines = [
  { name: "Doll Tree Trimmer Z 930", icon: "faellkran" as const, purpose: "Fällkran", benefit: "Die Greifsäge hält Stamm- und Kronenteile während des Schnitts und legt sie kontrolliert ab.", href: "/leistungen/faellkran" },
  { name: "Arbeitsbühnen und Raupenlifte", icon: "arbeitsbuehne" as const, purpose: "Zugang zur Krone", benefit: "Vom Arbeitskorb erreichen wir Äste über Zäunen und entlang von Straßen. Ein Raupenfahrwerk erleichtert die Zufahrt auf engem Raum.", href: "/leistungen/baumpflege" },
  { name: "Wurzelstockfräsen", icon: "wurzelstockfraesen" as const, purpose: "Arbeit am Boden", benefit: "Je nach Zugangsbreite wählen wir eine handgeführte oder eine größere Fräse, um den Stubben für die geplante Nutzung zu entfernen.", href: "/leistungen/wurzelstockfraesen" },
  { name: "Forstmulcher und Roderechen", icon: "rodung-baufeldfreimachung" as const, purpose: "Räumung und Rodung", benefit: "Mulcher zerkleinern Aufwuchs auf der Fläche. Mit Bagger und Roderechen nehmen wir Wurzelwerk dort auf, wo es die Folgenutzung behindert.", href: "/leistungen/rodung-baufeldfreimachung" },
];

export { regions } from "./regions";
