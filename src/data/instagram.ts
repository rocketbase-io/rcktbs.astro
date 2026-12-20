/**
 * Posts für die Bio-Seite (/instagram/).
 *
 * Instagram erlaubt genau einen Link im Profil. Statt ihn bei jedem Post zu
 * tauschen, zeigt er dauerhaft auf /instagram/ — und diese Liste bestimmt, was
 * dort steht. Ein neuer Post ist ein neuer Eintrag hier, sonst nichts.
 *
 * Die **vier neuesten** Einträge erscheinen als große Kachel (quadratisches
 * Bild, Text daneben, auf dem Desktop zwei nebeneinander), alle älteren als
 * schlichte Linkzeile darunter. Die Seite wird fast nur für den jeweils
 * aktuellen Post benutzt; die Liste hält die älteren erreichbar, ohne die
 * Seite lang zu machen.
 *
 * Kein Instagram-Datum: Das Veröffentlichungsdatum ist über die öffentliche
 * Post-URL nicht abrufbar (die Seite rendert clientseitig, der Embed liefert
 * keins). `datum` wird deshalb von Hand gepflegt und dient nur der Sortierung.
 */

interface InstagramPostBasis {
  /**
   * Shortcode aus der Post-URL: instagram.com/p/<code>/
   *
   * Zugleich der Schlüssel für das Kachelbild in
   * `src/features/instagram/coverImages.ts`. Steht dort keins, zeigt die
   * Kachel das Hero-Bild des Blogbeitrags — und bei freien Zielen (siehe
   * unten) gar keins.
   */
  code: string;
  /**
   * Aufhänger der Kachel — die Frage aus der Caption, nicht der Artikeltitel.
   * Wer aus dem Post kommt, sucht die Zeile wieder, die ihn hergebracht hat.
   */
  hook: string;
  /**
   * Erscheinungsdatum (ISO). Sortiert die Liste (neueste zuerst) und ist zugleich
   * "sichtbar ab": Ein Eintrag mit Datum in der Zukunft erscheint erst ab diesem Tag
   * (Berliner Zeit). Geplante Posts lassen sich so vorab anlegen. Das prüft der Browser
   * beim Aufruf, ein neuer Build ist dafür nicht nötig; der Eintrag steht bis dahin
   * ausgeblendet im Quelltext. Zwei Posts am selben Tag bekommen eine Uhrzeit
   * (`2026-11-12T12:00`).
   */
  datum: string;
  /**
   * Feste Rubrik über der chronologischen Liste, nur für freie Ziele (eine
   * Funnel-Seite), die kein eigener Post sind. Echte Posts tragen keine
   * Kategorie: Sie gehören in die Chronologie, auch wenn ihr Thema zur Rubrik
   * passt. Welche Blogbeiträge die Rubrik nennt, steht an der Kategorie
   * (`instagramKategorien[…].beitraege`).
   */
  kategorie?: InstagramKategorie;
}

export type InstagramKategorie = 'angebote';

export const instagramKategorien: Record<
  InstagramKategorie,
  {
    titel: string;
    text: string;
    /** Ordnernamen unter src/content/blog/de/, als Linkzeilen unter der Rubrik-Kachel. */
    beitraege: string[];
  }
> = {
  angebote: {
    titel: 'Angebotsbaustein',
    text: 'Was sieht euer Kunde, wenn euer Angebot ankommt? Die Seite dazu und die Beiträge dahinter.',
    beitraege: ['angebotskalkulation-regel-deckungsbeitrag', 'angebotsprozess-anfrage-bis-zusage'],
  },
};

/**
 * Der Regelfall: Der Post verweist auf einen Blogbeitrag. Titel, Beschreibung
 * und Hero-Bild holt die Seite zur Buildzeit aus der Collection — so driftet
 * nichts, wenn jemand später eine Überschrift schärft.
 */
interface InstagramPostMitBeitrag extends InstagramPostBasis {
  /** Ordnername des Blogposts unter src/content/blog/de/ */
  postSlug: string;
  url?: never;
  titel?: never;
  text?: never;
}

/**
 * Freies Ziel: Leistungsseite, Workshop, externe Seite. Hier gibt es keine
 * Collection, aus der sich Text nachladen ließe — `titel` ist deshalb Pflicht
 * und wird von Hand gepflegt.
 */
interface InstagramPostMitUrl extends InstagramPostBasis {
  postSlug?: never;
  /** Ziel-URL. Intern bitte mit Schrägstrich am Ende (trailingSlash: 'always'). */
  url: string;
  /** Linktext bzw. Kachel-Überschrift. */
  titel: string;
  /** Optionaler Beschreibungstext für die große Kachel. */
  text?: string;
}

export type InstagramPost = InstagramPostMitBeitrag | InstagramPostMitUrl;

export const instagramPosts: InstagramPost[] = [
  {
    // Reel T3-A „Zahlen kennen, durchschlafen“, geplant für den 21.12. Vorläufiger Schlüssel.
    code: 'reel-zahlen-licht-aus',
    url: '/f/zahlen/',
    titel: 'Wer seine Zahlen kennt, schläft durch.',
    text: 'Umsatz, Aufträge und Liquidität mit dem Stand von heute Morgen, in einer Software. Nicht erst, wenn die Auswertung kommt.',
    hook: 'Wer seine Zahlen kennt, schläft durch.',
    datum: '2026-12-21',
  },
  {
    // Reel T4-A „Größe Standard“, geplant für den 16.12. Vorläufiger Schlüssel.
    code: 'reel-groesse-standard',
    url: '/f/eigene-software/',
    titel: 'Von der Stange?',
    text: 'Standardsoftware passt jedem ein bisschen und keinem richtig. Wie Software aussieht, die nach eurem Ablauf gebaut ist.',
    hook: 'Von der Stange?',
    datum: '2026-12-16',
  },
  {
    // Reel T5-A „Erst prüfen, dann abheben“, geplant für den 14.12. Vorläufiger Schlüssel.
    code: 'reel-erst-pruefen-dann-abheben',
    url: '/f/software-check-ki/',
    titel: 'Erst prüfen, dann abheben.',
    text: 'Wer darf was, gibt es ein Backup, was passiert beim nächsten Update? Wir prüfen eure selbst gebaute Software für euch.',
    hook: 'Erst prüfen, dann abheben.',
    datum: '2026-12-14',
  },
  {
    // Reel T1-A „Excel sagt das eine“ (2026-12-09). Vorläufiger Schlüssel.
    code: 'reel-excel-sagt-das-eine',
    url: '/angebote/',
    titel: 'Welche Zahl stimmt?',
    text: 'Excel sagt das eine, das Angebot das andere. Mit dem Angebotsbaustein rechnet das Angebot selbst, und es gibt nur noch eine Zahl.',
    hook: 'Excel sagt das eine. Das Angebot das andere.',
    datum: '2026-12-09',
  },
  {
    // Reel mit Marten zum Software-Check (2026-12-07). Vorläufiger Schlüssel.
    code: 'reel-software-check-marten',
    url: '/software-check/',
    titel: 'Hält eure Software, wenn jemand draufschaut?',
    text: 'Marten zeigt zwei Stellen, die wir bei jedem Software-Check prüfen: Wer sieht welche Daten, und was passiert, wenn etwas ausfällt?',
    hook: 'Hält eure Software, wenn jemand draufschaut?',
    datum: '2026-12-07',
  },
  {
    // Reel T2-B „7 Uhr. Einer krank.“ Vorläufiger Schlüssel, bis der echte Shortcode eingetragen ist.
    code: 'reel-7-uhr-einer-krank',
    url: '/einsatzplanung/',
    titel: '7 Uhr. Einer krank.',
    text: 'Fällt jemand aus, seht ihr sofort, wer einspringen kann. Was erledigt ist, wird zur Rechnung. Eigene Software nach eurem Ablauf, statt Excel und Stundenzettel.',
    hook: '7 Uhr. Einer krank.',
    datum: '2026-12-03',
  },
  {
    // Karussell „Die KI sagt: alles sicher.“ Vorläufiger Schlüssel, bis der echte Shortcode eingetragen ist.
    code: 'karussell-ki-sagt-alles-sicher',
    url: '/software-check/',
    titel: 'Die KI sagt: alles sicher.',
    text: 'Die KI prüft, was sie selbst geschrieben hat. Was keiner fragt, prüft sie nicht. Erfahrene Entwickler prüfen eure Software, mit Prüfbericht für Kunden und Auditoren.',
    hook: 'Die KI sagt: alles sicher.',
    datum: '2026-11-29',
  },
  {
    // Reel „Läuft. Und die Datenbank ist weg.“ (2026-11-12). Vorläufiger
    // Schlüssel, bis der echte Shortcode eingetragen ist.
    code: 'reel-software-check-darunter',
    postSlug: 'software-check-ki-gebaute-systeme',
    hook: 'Datenbank weg. Meldung: ok.',
    datum: '2026-11-12T12:00',
  },
  {
    // Karussell „4 Fragen, die eure KI nie stellt“ (2026-11-12). Vorläufiger
    // Schlüssel, bis der echte Shortcode eingetragen ist.
    code: 'karussell-4-fragen-die-eure-ki-nie-stellt',
    postSlug: 'software-check-ki-gebaute-systeme',
    hook: '4 Fragen, die eure KI nie stellt.',
    datum: '2026-11-12T10:00',
  },
  {
    code: 'DfP5hmmE03W',
    postSlug: 'geschaeftszahlen-metabase-individualsoftware',
    hook: 'Die Zahlen gibt es. Nur nicht dann, wenn ihr sie braucht.',
    datum: '2026-11-02',
  },
  {
    // Kein Blogbeitrag zum Thema, der Post verweist auf die Startseite.
    code: 'De9tkoGDmeA',
    url: '/',
    titel: 'Euer Betrieb läuft. Die Software kommt nicht mehr mit.',
    text: 'Fast immer hakt es an einer von drei Stellen: Angebot und Kalkulation, Einsatzplanung, Zahlen. Wie wir das lösen, steht auf der Startseite.',
    hook: 'Euer Betrieb läuft. Die Software kommt nicht mehr mit.',
    datum: '2026-10-26',
  },
  {
    code: 'DeZmaVVkcys',
    url: '/f/angebote/',
    titel: 'Ein Angebot, das Kunden wirklich abholt',
    text: 'Ein Angebot, das sich selbst erklärt: Es rechnet eurem Kunden vor, wie der Leistungsumfang zustande kommt, und er sagt per Klick zu.',
    hook: 'Ein Angebot, das Kunden wirklich abholt.',
    datum: '2026-10-12',
  },
  {
    code: 'DePRIrgEn07',
    postSlug: 'angebotsprozess-anfrage-bis-zusage',
    hook: 'Angebot raus. Dann: Funkstille.',
    datum: '2026-10-08',
  },
  {
    code: 'DeL4TpPjK8_',
    postSlug: 'legacy-hosting-hetzner-dsgvo',
    hook: 'Schrank oder Rechenzentrum: Was ist günstiger?',
    datum: '2026-10-07',
  },
  {
    code: 'DeJhS4FiDWX',
    postSlug: 'tool-sprawl-hubspot-pipedrive-lexoffice',
    hook: 'Welche Kunden tragen bei dir das erste Drittel des Umsatzes?',
    datum: '2026-10-06',
  },
  {
    code: 'DeHmBMTCsC4',
    postSlug: 'tool-sprawl-hubspot-pipedrive-lexoffice',
    hook: 'Wie viele Tools habt ihr offen, bis ihr eine Frage zu einem einzigen Kunden beantworten könnt?',
    datum: '2026-10-05',
  },
  {
    code: 'DeAjstnCqns',
    postSlug: 'standardsoftware-vertec-centric-grenzen',
    hook: 'Wie lange dauert euer Quartalsbericht?',
    datum: '2026-10-02',
  },
  {
    code: 'DdJekmNFtUk',
    postSlug: 'angebotsprozess-anfrage-bis-zusage',
    hook: 'Wurde dein letztes Angebot überhaupt geöffnet?',
    datum: '2026-09-10',
  },
];
