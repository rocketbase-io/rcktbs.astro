/**
 * Vorschläge für Fragen, passend zur Seite, auf der der Besucher gerade ist.
 *
 * Der längste passende Anfang der Adresse gewinnt, `/` ist der Rückfall für alle übrigen
 * Seiten. Die Fragen sind so geschrieben, wie ein Besucher sie stellen würde.
 */
const fragen: Record<string, string[]> = {
  '/': ['Was bietet Rocketbase?', 'Wie fangen wir am besten an?', 'Was kostet eigene Software?'],
  '/angebote/': [
    'Kann die Software so rechnen wie unsere Excel?',
    'Wie lange dauert es, bis wir damit arbeiten?',
    'Was kostet eine Angebotssoftware?',
  ],
  '/einsatzplanung/': [
    'Sehen unsere Leute den Plan auf dem Handy?',
    'Was passiert, wenn morgens einer krank ist?',
    'Was kostet eine Einsatzplanung?',
  ],
  '/zahlen/': [
    'Welche Zahlen sehen wir dann jeden Tag?',
    'Woher kommen die Daten dafür?',
    'Wie lange dauert der Aufbau?',
  ],
  '/standardsoftware-abloesung/': [
    'Wie kommen unsere alten Daten in die neue Software?',
    'Können wir während des Umstiegs weiterarbeiten?',
    'Wann lohnt sich eigene Software?',
  ],
  '/software-check/': [
    'Was prüft ihr bei einem Software-Check?',
    'Wir haben Software selbst mit KI gebaut. Ist das sicher?',
    'Was bekommen wir am Ende?',
  ],
  '/discovery-workshop/': [
    'Wie läuft der Workshop ab?',
    'Wer von uns muss dabei sein?',
    'Was haben wir danach in der Hand?',
  ],
  '/leistungen/': [
    'Was ist Individualsoftware?',
    'Für wen baut ihr Software?',
    'Betreibt ihr die Software auch?',
  ],
  '/arbeitsweise/': [
    'Wie viel Zeit brauchen wir pro Woche?',
    'Wann steht der feste Preis?',
    'Was passiert nach dem Start?',
  ],
  '/referenzen/': [
    'Habt ihr schon für Handwerksbetriebe gebaut?',
    'Welches Projekt passt zu unserer Branche?',
    'Wie groß sind eure Kunden?',
  ],
  '/blog/': [
    'Wann lohnt sich eigene Software?',
    'Was bietet Rocketbase?',
    'Wie fangen wir am besten an?',
  ],
  '/kontakt/': [
    'Was passiert im Erstgespräch?',
    'Was kostet das Erstgespräch?',
    'Wie schnell meldet ihr euch?',
  ],
};

const anfaenge = Object.keys(fragen).sort((a, b) => b.length - a.length);

export const fragenZurSeite = (pfad: string): string[] => {
  const p = pfad.endsWith('/') ? pfad : `${pfad}/`;
  return fragen[anfaenge.find((a) => p.startsWith(a)) ?? '/'];
};
