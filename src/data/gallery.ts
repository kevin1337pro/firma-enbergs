export const fotoThemen = ["Kronenarbeit", "Zugangstechnik", "Baumansichten", "Ausrüstung"] as const;
export type FotoThema = (typeof fotoThemen)[number];

export type EinsatzFoto = {
  id: number;
  src: string;
  title: string;
  alt: string;
  width: number;
  height: number;
  thema: FotoThema;
};

export const fotos: EinsatzFoto[] = [
  { id: 1, src: "/einblicke/01.webp", title: "Der Blick nach oben", thema: "Kronenarbeit", width: 664, height: 1182,
    alt: "Blick an zwei dunklen Stämmen vorbei zu einer Fachkraft im Arbeitskorb vor dem hellen Himmel." },
  { id: 2, src: "/einblicke/02.webp", title: "Zwischen den Stämmen", thema: "Kronenarbeit", width: 664, height: 1182,
    alt: "Ein Arbeitskorb mit einer Person in roter Arbeitskleidung steht zwischen schmalen Baumstämmen im grünen Bestand." },
  { id: 3, src: "/einblicke/03.webp", title: "Vom Ausleger aus", thema: "Zugangstechnik", width: 664, height: 1182,
    alt: "Blick entlang des gelben Teleskopauslegers auf den Arbeitskorb unter weit verzweigten Ästen." },
  { id: 4, src: "/einblicke/04.webp", title: "Am Kronenansatz", thema: "Zugangstechnik", width: 664, height: 1182,
    alt: "Seitlich reicht eine Arbeitsbühne zu den ersten starken Ästen eines hohen Laubbaums hinter einer Hecke." },
  { id: 5, src: "/einblicke/05.webp", title: "Hoch aufragend", thema: "Baumansichten", width: 664, height: 1182,
    alt: "Ein hochgewachsener Nadelbaum mit geradem, gefurchtem Stamm ragt über die blühenden Sträucher." },
  { id: 6, src: "/einblicke/06.webp", title: "Die Struktur der Borke", thema: "Baumansichten", width: 664, height: 1182,
    alt: "Die Nahaufnahme füllt den Bildausschnitt mit graubrauner Borke, tiefen Furchen und abstehenden Schuppen." },
  { id: 7, src: "/einblicke/07.webp", title: "Reichweite im Bestand", thema: "Zugangstechnik", width: 627, height: 1254,
    alt: "Hinter einer Hecke reicht der gelb-weiße Ausleger einer Bühne schräg hinauf in eine große grüne Baumkrone." },
  { id: 8, src: "/einblicke/08.webp", title: "Mitten im Blätterdach", thema: "Zugangstechnik", width: 627, height: 1254,
    alt: "Der ausgefahrene gelbe Teleskoparm trägt einen besetzten Arbeitskorb unter dicht belaubte Baumkronen." },
  { id: 9, src: "/einblicke/09.webp", title: "Am Einsatzfahrzeug", thema: "Ausrüstung", width: 664, height: 1182,
    alt: "Zwei gelbe Betriebsfahrzeuge stehen hintereinander auf einem schmalen Weg, auf dem vorderen steht ENBERGS." },
  { id: 10, src: "/einblicke/10.webp", title: "Blüten über dem Weg", thema: "Baumansichten", width: 664, height: 1182,
    alt: "Rosafarbene Blütenstände zwischen grünen Blättern vor blauem Himmel, seitlich fällt Sonnenlicht durch die Krone." },
  { id: 11, src: "/einblicke/11.webp", title: "Über dem Waldboden", thema: "Kronenarbeit", width: 666, height: 1182,
    alt: "Ein Arbeitskorb mit einer Fachkraft zeichnet sich zwischen dunklen Ästen und sonnenbeschienenen Blättern ab." },
  { id: 12, src: "/einblicke/12.webp", title: "Gegen das Licht", thema: "Zugangstechnik", width: 664, height: 1182,
    alt: "Aus der Froschperspektive führt ein langer Ausleger durch das Gegenlicht bis zu einem Arbeitskorb in der Krone." },
  { id: 13, src: "/einblicke/13.webp", title: "Schnitt am Stamm", thema: "Kronenarbeit", width: 664, height: 1182,
    alt: "Eine Fachkraft sägt vom Arbeitskorb aus an einem dicken Stamm. Neben dem frischen Anschnitt fliegen Sägespäne." },
  { id: 14, src: "/einblicke/14.webp", title: "Am Rand der Krone", thema: "Kronenarbeit", width: 664, height: 1182,
    alt: "Ein Arbeitskorb mit einer Person in orangefarbener Kleidung steht oben am äußeren Rand einer Laubkrone." },
  { id: 15, src: "/einblicke/15.webp", title: "Im Herbstlaub", thema: "Ausrüstung", width: 664, height: 1182,
    alt: "Eine abgestellte Motorsäge im braunen Herbstlaub, dahinter eine Reihe von Bäumen im warmen Sonnenlicht." },
  { id: 16, src: "/einblicke/16.webp", title: "Zahn für Zahn", thema: "Ausrüstung", width: 664, height: 1182,
    alt: "Nahansicht der Sägekette auf der Führungsschiene einer Motorsäge über trockenem Laub." },
];
