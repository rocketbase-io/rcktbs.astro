/**
 * Kürzere Texte für die indexierten Lösungsseiten (/angebote/, /einsatzplanung/, /zahlen/,
 * /standardsoftware-abloesung/, /software-check/). Darstellung: `components/loesung/LoesungPage.astro`.
 *
 * Alles Übrige (H1, Vergleich, Ablauf, Fragen, Schluss) kommt weiter aus `funnelSchlank.ts`, damit
 * Anzeigen-Landing und Seite dieselben Fakten nennen. Hier stehen nur Kürzungen und die Reiter der
 * Grafik „So funktioniert es“. Nichts Neues erfinden: jede Aussage steht schon in funnelSchlank.ts,
 * in den FAQ oder in der Grafik selbst.
 */

export interface LoesungTab {
  /** Kurzes Wort im Reiter. */
  label: string;
  titel: string;
  text: string;
  /** Kleingedrucktes unter der Grafik, z. B. „Beispielzahlen“. */
  hinweis?: string;
}

export interface LoesungInhalt {
  /** Plakette über der H1. */
  eyebrow: string;
  /** Höchstens zwei Sätze. */
  lead: string;
  /** Kopf von „So funktioniert es“. `|` färbt den zweiten Teil. */
  soTitel: string;
  soText: string;
  tabs: LoesungTab[];
}

export const angeboteInhalt: LoesungInhalt = {
  eyebrow: 'Angebot & Kalkulation',
  lead: 'Software, die eure Preise rechnet wie eure Excel. Der Kunde sagt online per Klick zu, nachgehakt wird automatisch.',
  soTitel: 'Rechnen, verschicken, nachhaken.|In einem Ablauf.',
  soText: 'Wir bauen sie für jeden Betrieb einzeln, egal ob ihr nach Fläche, Stückzahl, Stunden oder Vorschrift rechnet.',
  tabs: [
    {
      label: 'Ausrechnen',
      titel: 'Eine Zahl, einmal eingegeben',
      text: 'Jede Position rechnet, wie ihr rechnet, und der Gewinn steht dran. Ändert die Anlagen und seht, wie die Zahl bis zum Kunden wandert.',
      hinweis: 'Beispielzahlen. Bei euch rechnet die Software mit euren Preisen.',
    },
    {
      label: 'Verschicken',
      titel: 'Online statt PDF',
      text: 'Der Kunde sieht das Angebot in eurem Design und sagt mit einem Klick zu. Das PDF gibt es weiter auf Knopfdruck.',
    },
    {
      label: 'Nachhaken',
      titel: 'Erinnern, ohne daran zu denken',
      text: 'Meldet sich der Kunde nicht, erinnert ihn die Software automatisch.',
    },
  ],
};

export const einsatzInhalt: LoesungInhalt = {
  eyebrow: 'Einsatz & Abrechnung',
  lead: 'Planung, Stundenzettel und Rechnung in einer Software, nach eurem Ablauf. Was erledigt ist, wird zur Rechnung.',
  soTitel: 'Planen, erfassen, abrechnen.|Auf einem Plan.',
  soText: 'Alle sehen denselben Plan, und niemand tippt Stundenzettel ab. Klickt euch durch die Stationen.',
  tabs: [
    {
      label: 'Planen',
      titel: 'Fällt jemand aus, zeigt die Tafel, wer kann',
      text: 'Wer wann wo ist, auf einen Blick. Urlaub und Berufsschule kommen aus der Abwesenheitsplanung. Probiert die Krankmeldung aus.',
      hinweis: 'Nachbau aus einer laufenden Kundenlösung, mit Beispieldaten.',
    },
    {
      label: 'Ablauf',
      titel: 'Verzug sehen, bevor der Termin platzt',
      text: 'Jeder Auftrag hat seinen Ablauf. Verzögert sich ein Schritt, rutschen die Folgeschritte mit, und ihr seht, ob der Montagetermin hält.',
      hinweis: 'Nachbau aus einer laufenden Kundenlösung, mit Beispieldaten.',
    },
    {
      label: 'Abrechnen',
      titel: 'Aus erledigter Arbeit wird die Rechnung',
      text: 'Eure Leute tragen Stunden und Material am Handy ein. Was abrechenbar ist, landet im Rechnungsentwurf.',
      hinweis: 'Beispieldaten.',
    },
    {
      label: 'Mahnen',
      titel: 'Mahnwesen mit euren Vorlagen',
      text: 'Zahlungserinnerung und Mahnungen füllt das System mit den Daten der Rechnung.',
      hinweis: 'Beispieldaten.',
    },
  ],
};

export const zahlenInhalt: LoesungInhalt = {
  eyebrow: 'Zahlen & Steuerung',
  lead: 'Umsatz, Auslastung und Verträge auf einer Seite, aus den Zahlen, die ihr schon habt. BWA und Steuerberater bleiben.',
  soTitel: 'Eine Übersicht aus den Zahlen,|die ihr schon habt.',
  soText: 'Wir holen sie aus euren Programmen. Niemand muss dafür eine Excel bauen.',
  tabs: [
    {
      label: 'Umsatz',
      titel: 'Wo ihr in drei Monaten landet',
      text: 'Abgerechneter Umsatz und Prognose, jeden Tag aktuell. Die BWA bleibt, ihr seht den Stand nur früher.',
      hinweis: 'Nachbau aus einer laufenden Kundenlösung, mit Beispieldaten.',
    },
    {
      label: 'Auslastung',
      titel: 'Wer voll ist und wer Luft hat',
      text: 'Stunden gegen Kapazität je Team. Schaltet um, dann zählen auch eingeplante Termine mit.',
      hinweis: 'Nachbau aus einer laufenden Kundenlösung, mit Beispieldaten.',
    },
    {
      label: 'Verträge',
      titel: 'Was nächstes Jahr fehlt',
      text: 'Ihr seht, welcher Vertragswert ins Folgejahr wegfällt und wo ihr gegen eure Ziele steht.',
      hinweis: 'Nachbau aus einer laufenden Kundenlösung, mit Beispieldaten.',
    },
  ],
};

export const abloesungInhalt: LoesungInhalt = {
  eyebrow: 'Standardsoftware ablösen',
  lead: 'Wir bauen nur, was bei euch anders ist. Euer altes Programm läuft weiter, bis das Neue trägt, und alle Daten ziehen mit.',
  soTitel: 'Anfangen, umziehen, abschalten.|In dieser Reihenfolge.',
  soText: 'Angebote, Planung, Rechnungen und Auswertungen laufen schon bei anderen Betrieben. Wir programmieren, was bei euch anders ist.',
  tabs: [
    {
      label: 'Anfangen',
      titel: 'Mit dem Abschnitt, der am meisten Zeit kostet',
      text: 'Der erste Abschnitt läuft 4 bis 6 Wochen nach dem Workshop, jeder weitere Bereich dauert ein bis drei Monate. Klickt auf die Meilensteine.',
      hinweis: 'Beispiel für einen Betrieb mit drei Bereichen.',
    },
    {
      label: 'Umziehen',
      titel: 'Alle Daten ziehen mit',
      text: 'Erst der Abschnitt, dann die Historie, geprüft gegen das Alte.',
      hinweis: 'Beispieldaten.',
    },
    {
      label: 'Abschalten',
      titel: 'Aus vielen Programmen wird eins',
      text: 'Das alte Programm geht erst aus, wenn alles läuft. Buchhaltung und Lohn bleiben und werden angebunden.',
    },
  ],
};

export const checkInhalt: LoesungInhalt = {
  eyebrow: 'Software-Check',
  lead: 'Erfahrene Entwickler prüfen eure Software nach OWASP ASVS und darüber hinaus. Ihr bekommt einen Prüfbericht für Kunden und Auditoren.',
  soTitel: 'Ein Prüfbericht von Leuten,|die selbst Software bauen.',
  soText: 'Jeder Fund ist eingestuft und hat einen Vorschlag, mit dem eure KI direkt weiterarbeiten kann.',
  tabs: [
    {
      label: 'Prüfen',
      titel: 'Von innen und von außen',
      text: 'Automatisch und von Hand: Rechte, Anmeldung, Geschäftslogik und was passiert, wenn etwas ausfällt.',
      hinweis: 'Illustration, kein Bericht eines Kunden.',
    },
    {
      label: 'Aufschreiben',
      titel: 'Ein Bericht, den ihr zeigen könnt',
      text: 'Management-Summary und Bericht mit Fundstellen, jeder Befund eingestuft. Schaut euch den Musterbericht an.',
    },
    {
      label: 'Besprechen',
      titel: 'Was kritisch ist, was warten kann',
      text: 'In 1,5 Stunden gehen wir den Bericht durch. Die wichtigsten Befunde führen wir live vor.',
      hinweis: 'Illustration, kein Bericht eines Kunden.',
    },
  ],
};
