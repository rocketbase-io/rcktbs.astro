/** Rechenlogik der Mockups auf /standardsoftware-abloesung/. Beispielwerte, keine Kundendaten. */
export type Betrieb = 'beratung' | 'metall' | 'winter';
export const betriebe: Betrieb[] = ['beratung', 'metall', 'winter'];

type Mass = { name: string; einheit: string; min: number; max: number; schritt: number; wert: number };
export type Regel = { x: Mass; y: Mass; satz: string; posten: [string, string]; kosten: (x: number, y: number) => [number, number] };
const STUNDE = 55;
/** Je Betrieb eine andere Kalkulation: das ist die Aussage des Mockups. */
export const regeln: Record<Betrieb, Regel> = {
  beratung: {
    x: { name: 'Leute beim Kunden', einheit: '', min: 10, max: 200, schritt: 1, wert: 48 },
    y: { name: 'Standorte', einheit: '', min: 1, max: 8, schritt: 1, wert: 2 },
    satz: '1,1 Stunden je Person, dazu 12 Stunden je Standort',
    posten: ['Betreuung im Jahr', 'Begehung der Standorte'],
    kosten: (x, y) => [x * 1.1 * STUNDE, y * 12 * STUNDE],
  },
  metall: {
    x: { name: 'Gewicht', einheit: 'kg', min: 50, max: 2000, schritt: 10, wert: 420 },
    y: { name: 'Schweißen', einheit: 'Std.', min: 5, max: 120, schritt: 1, wert: 38 },
    satz: 'Material nach Gewicht, je Stunde Schweißen 0,6 Stunden Schleifen',
    posten: ['Material', 'Fertigung'],
    kosten: (x, y) => [x * 3.2, y * 1.6 * STUNDE],
  },
  winter: {
    x: { name: 'Fläche', einheit: 'm²', min: 200, max: 10000, schritt: 100, wert: 2400 },
    y: { name: 'Einsätze im Winter', einheit: '', min: 10, max: 60, schritt: 1, wert: 30 },
    satz: '1.500 m² in der Stunde, dazu Streugut je Einsatz',
    posten: ['Räumen', 'Streugut'],
    kosten: (x, y) => [(x / 1500) * y * STUNDE, x * y * 0.02],
  },
};
const AUFSCHLAG = 1.4;
export const ZIEL_GEWINN = 20;
export function kalkulieren(b: Betrieb, x: number, y: number, rabatt: number) {
  const k = regeln[b].kosten(x, y);
  const posten = k.map((v) => Math.round((v * AUFSCHLAG) / 10) * 10) as [number, number];
  const liste = posten[0] + posten[1];
  const nachlass = Math.round((liste * rabatt) / 100);
  const preis = liste - nachlass;
  const kosten = Math.round(k[0] + k[1]);
  return { posten, nachlass, preis, kosten, gewinn: preis - kosten, prozent: Math.round(((preis - kosten) / preis) * 100) };
}

export const monate = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
export const auslastungHeute = [72, 78, 82, 86, 91, 94, 83, 79, 92, 94, 90, 80];
export type Szenario = 'neu' | 'geht' | 'mehr' | 'endet';
const TEAM = 10;
/** Auslastung je Monat in Prozent. Zugänge und Abgänge verschieben die Kapazität eines Zehnerteams. */
export function simulieren(an: Szenario[]): number[] {
  return auslastungHeute.map((v, m) => {
    let arbeit = v;
    let leute = TEAM;
    if (an.includes('neu') && m >= 3) arbeit += 14;
    if (an.includes('endet') && m >= 8) arbeit -= 16;
    if (an.includes('geht') && m >= 6) leute -= 1;
    if (an.includes('mehr') && m >= 3) leute += 1;
    return Math.round((arbeit * TEAM) / leute);
  });
}
export function deuten(werte: number[]): { ton: 'gut' | 'schlecht' | 'blau'; text: string } {
  const voll = werte.flatMap((v, i) => (v > 100 ? [i] : []));
  if (voll.length) {
    const hoch = Math.max(...werte);
    const fehlt = Math.ceil(((hoch - 100) / 100) * TEAM);
    const wann = voll.length === 1 ? `Im ${monate[voll[0]!]}` : `In ${voll.length} von 12 Monaten`;
    return { ton: 'schlecht', text: `${wann} ist zu viel geplant. ${fehlt === 1 ? 'Es fehlt eine Person.' : `Es fehlen ${fehlt} Leute.`}` };
  }
  const leer = werte.filter((v) => v < 75).length;
  if (leer >= 4) return { ton: 'blau', text: `In ${leer} von 12 Monaten ist Luft. Da passt noch Arbeit hinein.` };
  return { ton: 'gut', text: 'Das Team schafft alles, was geplant ist.' };
}

export const planStunden = [5, 13, 24, 37, 51, 65, 78, 90, 100, 109, 116, 120];
export const istStunden = [5, 14, 27, 42, 59, 75, 90, 103, 115, 125, 133, 138];
export function projektStand(woche: number) {
  const ist = istStunden[woche - 1]!;
  const ende = Math.round((ist / planStunden[woche - 1]!) * 120);
  const gewinn = (std: number) => 18000 - std * 110;
  const teile = [36, 60, 24].map((plan, i) => {
    const bedarf = [36, 78, 24];
    const vorher = bedarf.slice(0, i).reduce((a, b) => a + b, 0);
    return { plan, ist: Math.max(0, Math.min(bedarf[i]!, ist - vorher)) };
  });
  return { ist, plan: planStunden[woche - 1]!, ende, mehr: ende - 120, gewinn: gewinn(ende), teile };
}
export const euro = (n: number) => `${Math.round(n).toLocaleString('de-DE')} €`;
