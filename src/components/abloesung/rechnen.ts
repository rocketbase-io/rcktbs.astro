/**
 * Rechnungen hinter den bedienbaren Mockups der Ablöse-Seiten (werkzeuge/*.astro). Reine Funktionen,
 * damit der erste Stand vom Server kommt und der Browser dieselbe Rechnung weiterführt.
 * Alle Namen und Werte sind erfunden. Belegte Zahlen (FKC) stehen in den Texten, nicht hier.
 */

/* --- Umplanen: ein Berater geht, seine Kunden brauchen neue Betreuer --- */
export const berater = [
  { id: 'anna', name: 'Anna Brandt', basis: 70 },
  { id: 'ben', name: 'Ben Adler', basis: 64 },
  { id: 'clara', name: 'Clara Voss', basis: 88 },
  { id: 'deniz', name: 'Deniz Kaya', basis: 58 },
  { id: 'mira', name: 'Mira Lenz', basis: 0, neu: true },
] as const;
export type BeraterId = (typeof berater)[number]['id'];

/** Kunden des ausscheidenden Beraters, `last` in Prozentpunkten Auslastung. */
export const kunden = [
  { id: 'k1', name: 'Nordbau', last: 18 },
  { id: 'k2', name: 'Klinik Süd', last: 14 },
  { id: 'k3', name: 'Holz Maier', last: 12 },
  { id: 'k4', name: 'Stadtwerk', last: 10 },
  { id: 'k5', name: 'Metall Ost', last: 13 },
  { id: 'k6', name: 'Logistik 24', last: 11 },
] as const;
export type KundeId = (typeof kunden)[number]['id'];

export const varianten: { id: string; name: string; zuordnung: Record<KundeId, BeraterId> }[] = [
  { id: 'region', name: 'Nach Region', zuordnung: { k1: 'anna', k2: 'anna', k3: 'ben', k4: 'clara', k5: 'deniz', k6: 'deniz' } },
  { id: 'last', name: 'Aufs Team verteilt', zuordnung: { k1: 'ben', k2: 'deniz', k3: 'anna', k4: 'anna', k5: 'deniz', k6: 'ben' } },
  { id: 'neu', name: 'Mit neuer Kollegin', zuordnung: { k1: 'mira', k2: 'mira', k3: 'mira', k4: 'mira', k5: 'ben', k6: 'deniz' } },
];

export function verteilen(zuordnung: Record<KundeId, BeraterId>) {
  const zeilen = berater.map((b) => {
    const dazu = kunden.filter((k) => zuordnung[k.id] === b.id);
    return { ...b, kunden: dazu, last: b.basis + dazu.reduce((s, k) => s + k.last, 0) };
  });
  return { zeilen, ueberlastet: zeilen.filter((z) => z.last > 100) };
}

/* --- Blick nach vorn: Auslastung des Teams über zwölf Monate --- */
export const monate = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const grundlast = [84, 86, 87, 89, 90, 92, 94, 96, 98, 101, 103, 104];

export function vorausschau(o: { kuendigung: boolean; auslaufend: boolean; suche: number }) {
  const werte = grundlast.map((g, i) => {
    const last = o.auslaufend && i >= 6 ? g - 9 : g;
    // Acht Berater, ab Mai einer weniger.
    return Math.round(o.kuendigung && i >= 4 ? (last * 8) / 7 : last);
  });
  const engpass = werte.findIndex((w) => w > 100);
  return { werte, engpass, start: engpass < 0 ? null : engpass - o.suche };
}

/* --- Angebot: Preis nach Regel, Deckungsbeitrag vor dem Absenden --- */
export const angebotRegel = { stundenJeKopf: 1.5, satz: 115, kostenJeStunde: 72, fahrt: 600, grenze: 28 };

export function angebotRechnen(o: { koepfe: number; nachlass: number }) {
  const r = angebotRegel;
  const stunden = o.koepfe * r.stundenJeKopf;
  const preis = Math.round(stunden * r.satz * (1 - o.nachlass / 100));
  const kosten = Math.round(stunden * r.kostenJeStunde + r.fahrt);
  const db = preis - kosten;
  const quote = (db / preis) * 100;
  return { stunden, preis, kosten, db, quote, ok: quote >= r.grenze };
}

/* --- Selbsttest: Signale aus den Blogartikeln, Gründe zu bleiben aus demselben Artikel --- */
export function einordnen(signale: number, bleiben: number): 'offen' | 'bleiben' | 'pruefen' | 'abloesen' {
  if (signale + bleiben === 0) return 'offen';
  if (bleiben >= 2 || bleiben >= signale) return 'bleiben';
  if (signale >= 3 && bleiben === 0) return 'abloesen';
  return 'pruefen';
}

/** Stand des Zeigers in Prozent, immer im Bereich, den der Text daneben nennt. */
export function zeiger(signale: number, bleiben: number): number {
  const [von, bis] = { offen: [50, 50], bleiben: [6, 40], pruefen: [45, 70], abloesen: [78, 94] }[einordnen(signale, bleiben)] as [number, number];
  return Math.min(bis, Math.max(von, 50 + signale * 11 - bleiben * 20));
}
