/**
 * Ein Eintrag je Blogartikel: Was steht auf dem Teaser?
 *
 * Regel: Der Teaser zeigt den einen Beleg, den nur dieser Artikel hat. Vier Masken:
 *
 * - `zitat`  Fallstudie: Porträt und ein Satz des Kunden. Nur freigegebene Zitate.
 * - `zahl`   eine Zahl aus dem Artikel, darunter in einem Satz, was sie misst. Quelle angeben,
 *            wenn die Zahl nicht von uns stammt.
 * - `bild`   ein echtes Dokument oder ein Screenshot im Anschnitt, daneben eine kurze Zeile.
 * - `namen`  Produktnamen als Schilder, darunter eine Zeile. Für Artikel über Werkzeuge.
 *
 * Auf einer Blogkarte ist der Teaser rund 400 px breit. Lesbar bleibt dort nur das große Element,
 * die Unterzeile ist Beiwerk. Deshalb: kurze Zitate (bis etwa 70 Zeichen), Zahl mit Einheit in
 * höchstens acht Zeichen, höchstens drei Namen.
 *
 * Neuer Artikel: Eintrag hier anlegen, dann `pnpm blog:teaser <slug>`. Das Skript schreibt
 * `teaser.png` und das quadratische `thumb.png` (Blog-Menü der Navigation) neben den Artikel und
 * setzt `image` und `imageAlt` im Frontmatter. Danach `pnpm og:capture blog/<slug>`: Das OG-Bild
 * ist der Screenshot des Artikelkopfs, ein `hero.png` braucht es dafür nicht mehr.
 */
export type Art = 'Fallstudie' | 'Befund' | 'Einordnung' | 'Werkzeug' | 'Muster';

interface Basis {
  slug: string;
  /** Schild oben links. */
  art: Art;
  /** Alt-Text für das Frontmatter. */
  alt: string;
}

export type Spec = Basis &
  (
    | { maske: 'zitat'; zitat: string; name: string; rolle: string; portrait: string; /** Kundenlogo fürs Vorschaubild im Menü. Das Menü steht auf jeder Seite, dort kein Gesicht (Marten, 2026-12-25). Fehlt es, steht dort das Porträt. */ logo?: string }
    | { maske: 'zahl'; zahl: string; text: string; quelle?: string; /** Fürs quadratische Vorschaubild im Menü, höchstens fünf Zeichen. Fehlt es, steht dort `zahl`. */ kurz?: string }
    | { maske: 'bild'; bild: string; zeile: string; unterzeile?: string }
    | { maske: 'namen'; namen: string[]; zeile: string }
  );

/** Bildpfade ab Repo-Wurzel. */
export const specs: Spec[] = [
  {
    slug: 'fkc-standardsoftware-individualloesung',
    art: 'Fallstudie',
    maske: 'zitat',
    zitat: 'Ich weiß, wo ich stehe. Vorher wusste ich nie, wo ich stehe.',
    name: 'Jörg Frankenfeld',
    rolle: 'Geschäftsführer · FKC CONSULT GmbH',
    portrait: 'src/assets/testimonials/frankenfeld.jpeg',
    logo: 'src/assets/client-logos/fkc_logo.svg',
    alt: 'Jörg Frankenfeld, Geschäftsführer der FKC CONSULT GmbH: „Ich weiß, wo ich stehe. Vorher wusste ich nie, wo ich stehe.“',
  },
  {
    slug: 'software-check-ki-gebaute-systeme',
    art: 'Befund',
    maske: 'bild',
    bild: 'src/content/blog/de/software-check-ki-gebaute-systeme/bericht-auszug.png',
    zeile: 'Zwei Systeme, mit KI gebaut.',
    unterzeile: 'Einige Dutzend Befunde, eine Handvoll kritisch.',
    alt: 'Auszug aus dem Prüfbericht zu zwei mit KI gebauten Systemen: einige Dutzend Befunde, eine Handvoll kritisch',
  },
  {
    slug: 'angebotskalkulation-regel-deckungsbeitrag',
    art: 'Einordnung',
    maske: 'zahl',
    zahl: '64 %',
    text: 'der B2B-Einkäufer können den digitalen Auftritt eines Anbieters nicht von dem eines anderen unterscheiden.',
    quelle: 'Gartner, 2021',
    alt: '64 Prozent der B2B-Einkäufer können den digitalen Auftritt eines Anbieters nicht von dem eines anderen unterscheiden (Gartner, 2021)',
  },
  {
    slug: 'angebotsprozess-anfrage-bis-zusage',
    art: 'Werkzeug',
    maske: 'bild',
    bild: 'src/assets/blog/angebot-kalkulation.png',
    zeile: 'Von der Anfrage zur Zusage.',
    unterzeile: 'Das Angebot rechnet nach eurer Regel.',
    alt: 'Angebotskalkulation in der Anwendung: von der Anfrage zur Zusage',
  },
  {
    slug: 'unternehmensnachfolge-kaufpreis-live-zahlen',
    art: 'Einordnung',
    maske: 'zahl',
    zahl: '186.000',
    kurz: '186k',
    text: 'Betriebe stehen 2026 bis 2030 zur Übergabe an.',
    quelle: 'IfM Bonn, 2025',
    alt: '186.000 Betriebe stehen 2026 bis 2030 zur Übergabe an (IfM Bonn, 2025)',
  },
  {
    slug: 'geschaeftszahlen-metabase-individualsoftware',
    art: 'Einordnung',
    maske: 'zahl',
    zahl: '6,4 Tage',
    kurz: '6,4',
    text: 'dauert der Monatsabschluss im Median. Die Auswertung kommt erst danach.',
    quelle: 'APQC, 2018, rund 2.300 Organisationen',
    alt: '6,4 Kalendertage dauert der Monatsabschluss im Median (APQC, 2018, rund 2.300 Organisationen)',
  },
  {
    slug: 'legacy-hosting-hetzner-dsgvo',
    art: 'Einordnung',
    maske: 'zahl',
    zahl: '80 %',
    text: 'der angezeigten Ransomware-Angriffe treffen kleine und mittlere Unternehmen.',
    quelle: 'BSI-Lagebericht 2025',
    alt: 'Rund 80 Prozent der angezeigten Ransomware-Angriffe treffen kleine und mittlere Unternehmen (BSI-Lagebericht 2025)',
  },
  {
    slug: 'scope-creep-softwareprojekte',
    art: 'Muster',
    maske: 'zahl',
    zahl: '3 von 4',
    kurz: '3/4',
    text: 'Mustern von Scope Creep sind Erkenntnisgewinn, kein Fehlverhalten.',
    alt: 'Drei von vier Mustern von Scope Creep sind Erkenntnisgewinn, kein Fehlverhalten',
  },
  {
    slug: 'projektsoftware-ingenieurbuero-beratung-kanzlei',
    art: 'Muster',
    maske: 'zahl',
    zahl: '4 Signale',
    kurz: '4',
    text: 'dass die Projektsoftware im Ingenieurbüro, in der Beratung oder Kanzlei bremst.',
    alt: 'Vier Signale, dass die Projektsoftware im Ingenieurbüro, in der Beratung oder Kanzlei bremst',
  },
  {
    slug: 'standardsoftware-vertec-centric-grenzen',
    art: 'Werkzeug',
    maske: 'namen',
    namen: ['Vertec'],
    zeile: 'Bleiben, ergänzen oder ablösen?',
    alt: 'Vertec: bleiben, ergänzen oder ablösen?',
  },
  {
    slug: 'tool-sprawl-hubspot-pipedrive-lexoffice',
    art: 'Werkzeug',
    maske: 'namen',
    namen: ['HubSpot', 'Pipedrive', 'lexoffice'],
    zeile: 'Jedes Tool ist gut. Die Gesamtsicht fehlt.',
    alt: 'HubSpot, Pipedrive und lexoffice: jedes Tool ist gut, die Gesamtsicht fehlt',
  },
  {
    slug: 'eigene-software-laufende-kosten',
    art: 'Einordnung',
    maske: 'zahl',
    zahl: '3 Posten',
    kurz: '3',
    text: 'laufen nach dem Bau weiter: Pflege, Hosting, Reaktionszeit.',
    alt: 'Drei Posten laufen nach dem Bau weiter: Pflege, Hosting, Reaktionszeit',
  },
  {
    slug: 'software-ohne-updates',
    art: 'Befund',
    maske: 'zahl',
    zahl: '6 Jahre',
    kurz: '6 J.',
    text: 'lief eine Anwendung ohne Updates, weil für Pflege nie Geld da war.',
    alt: 'Sechs Jahre lief eine Anwendung ohne Updates, weil für Pflege nie Geld da war',
  },
  {
    slug: 'ki-im-softwarebau-was-bei-entwicklern-bleibt',
    art: 'Einordnung',
    maske: 'zahl',
    zahl: '11 → 4–6',
    kurz: 'KI',
    text: 'Monate für ein vergleichbares Projekt: was KI verkürzt hat und was nicht.',
    alt: 'Von elf auf vier bis sechs Monate für ein vergleichbares Projekt: was KI verkürzt hat und was nicht',
  },
  {
    slug: 'stundenzettel-zur-rechnung',
    art: 'Fallstudie',
    maske: 'zahl',
    zahl: '5 → 1',
    text: 'Arbeitstage für alle Monatsrechnungen.',
    quelle: 'FKC CONSULT GmbH',
    alt: 'Von fünf Arbeitstagen auf einen für alle Monatsrechnungen (FKC CONSULT GmbH)',
  },
  {
    slug: 'wem-gehoert-eigene-software',
    art: 'Einordnung',
    maske: 'namen',
    namen: ['Nutzungsrecht', 'Quellcode'],
    zeile: 'Wem gehört eigene Software, wenn sie fertig ist?',
    alt: 'Nutzungsrecht und Quellcode: wem gehört eigene Software, wenn sie fertig ist?',
  },
];
