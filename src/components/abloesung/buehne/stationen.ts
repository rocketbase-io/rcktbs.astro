/**
 * Die sieben Bereiche der Ablöse-Seiten. Überschrift ist das Problem, `text` die Lösung, `gross` und
 * `grund` der Beleg. Das Mockup je Bereich ordnet die Seite selbst zu (über `id`), damit diese Datei
 * reine Daten bleibt. Genutzt von /standardsoftware-abloesung/ (alle) und /f/standardsoftware-abloesung/ (Auswahl).
 */
export type Station = { id: string; icon: string; bereich: string; titel: string; text: string; gross: string; grund: string; quelle?: string; quelleLink?: string; blog?: [string, string] };
export const stationen: Station[] = [
  {
    id: 'angebot', icon: 'edit', bereich: 'Angebote', titel: 'Der Preis entsteht in einer Excel daneben',
    text: 'Eure Regel ist eingebaut. Der Preis stimmt sofort, und ihr seht, was übrig bleibt.',
    gross: '17 %', grund: 'ihrer Zeit beim Einkaufen reden Firmen mit Anbietern. Den Rest muss euer Angebot allein schaffen.', quelle: 'Harvard Business Review, 2022',
    blog: ['angebotskalkulation-regel-deckungsbeitrag', 'Angebote nach eurer Regel rechnen'],
  },
  {
    id: 'vertrieb', icon: 'users', bereich: 'Vertrieb', titel: 'Wen ihr heute anrufen müsst, steht nur im Kopf',
    text: 'Öffnet der Kunde euer Angebot, seht ihr das sofort.',
    gross: '40 %', grund: 'ihrer Arbeitszeit verkaufen Vertriebsleute wirklich. Der Rest geht in Verwaltung und Listen.', quelle: 'Salesforce, State of Sales 2026', quelleLink: '/blog/angebotskalkulation-regel-deckungsbeitrag/',
    blog: ['angebotsprozess-anfrage-bis-zusage', 'Von der Anfrage bis zur Zusage'],
  },
  {
    id: 'planung', icon: 'layout', bereich: 'Einsatzplanung', titel: 'Einer fällt aus, und das Umplanen dauert Tage',
    text: 'Die Software weiß, wer Zeit hat, und schlägt vor, wer einspringt.',
    gross: '1 Klick', grund: 'statt Tagen mit Excel-Listen. So verteilt ein Kunde von uns seine Projekte neu, wenn jemand geht oder dazukommt.', quelle: 'Aus der Fallstudie FKC CONSULT GmbH', quelleLink: '/blog/fkc-standardsoftware-individualloesung/',
    blog: ['projektsoftware-ingenieurbuero-beratung-kanzlei', 'Wenn die Projektsoftware bremst'],
  },
  {
    id: 'projekt', icon: 'box', bereich: 'Projekte', titel: 'Dass ein Auftrag zu teuer wird, merkt ihr zu spät',
    text: 'Ihr seht schon in Woche 3, was sonst erst am Ende auffällt.',
    gross: 'Über 1.000', grund: 'Projekte laufen bei einem unserer Kunden gleichzeitig. Bei jedem steht, was es einbringt.', quelle: 'Aus der Fallstudie FKC CONSULT GmbH', quelleLink: '/blog/fkc-standardsoftware-individualloesung/',
    blog: ['projektsoftware-ingenieurbuero-beratung-kanzlei', 'Vier Warnsignale im Alltag'],
  },
  {
    id: 'rechnung', icon: 'inbox', bereich: 'Rechnungen', titel: 'Die Monatsrechnungen halten das Büro tagelang auf',
    text: 'Aus der eingetragenen Arbeit wird die Rechnung. Ihr prüft und schickt sie los.',
    gross: '1 Tag', grund: 'statt 5 für alle Monatsrechnungen. Früher saßen drei Leute daran, heute ist es eine Person.', quelle: 'Aus der Fallstudie FKC CONSULT GmbH', quelleLink: '/blog/fkc-standardsoftware-individualloesung/',
  },
  {
    id: 'simulation', icon: 'toggle-left', bereich: 'Simulationen', titel: 'Was in sechs Monaten kommt, weiß niemand',
    text: 'Spielt durch, was passiert, wenn Kunden dazukommen oder jemand geht.',
    gross: '12 Monate', grund: 'weit schaut ein Kunde von uns nach vorn. Er sucht neue Leute, bevor ein Team zu voll wird.', quelle: 'Aus der Fallstudie FKC CONSULT GmbH', quelleLink: '/blog/fkc-standardsoftware-individualloesung/',
    blog: ['tool-sprawl-hubspot-pipedrive-lexoffice', 'Den ganzen Überblick behalten'],
  },
  {
    id: 'cockpit', icon: 'trending-up', bereich: 'Cockpits', titel: 'Für eure Zahlen baut jemand jeden Monat eine Excel',
    text: 'Hier hat jeder sein eigenes Cockpit, immer aktuell und ohne Lizenz je Kopf.',
    gross: 'Jede Nacht', grund: 'gleicht die Software bei Stage Entertainment Planung und Buchhaltung ab. Vorher lief das über gewachsene Excel-Tabellen.', quelle: 'Referenz Stage Entertainment', quelleLink: '/referenzen/stage-cml/',
    blog: ['geschaeftszahlen-metabase-individualsoftware', 'Monatszahlen ohne Excel'],
  },
];
