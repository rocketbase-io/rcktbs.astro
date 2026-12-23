import { describe, expect, it } from 'vitest';
import { angebotRechnen, einordnen, varianten, verteilen, vorausschau, zeiger } from './rechnen';

describe('verteilen', () => {
  it('verteilt alle Kunden und erkennt Überlast', () => {
    const [region, last, neu] = varianten.map((v) => verteilen(v.zuordnung));
    for (const r of [region, last, neu]) expect(r!.zeilen.flatMap((z) => z.kunden)).toHaveLength(6);
    expect(region!.ueberlastet.map((z) => z.id)).toEqual(['anna']);
    expect(last!.ueberlastet).toHaveLength(0);
    expect(neu!.ueberlastet).toHaveLength(0);
  });
});

describe('vorausschau', () => {
  it('rechnet vom Engpass zurück', () => {
    expect(vorausschau({ kuendigung: false, auslaufend: false, suche: 4 })).toMatchObject({ engpass: 9, start: 5 });
    expect(vorausschau({ kuendigung: true, auslaufend: false, suche: 5 })).toMatchObject({ engpass: 4, start: -1 });
    expect(vorausschau({ kuendigung: false, auslaufend: true, suche: 4 })).toMatchObject({ engpass: -1, start: null });
  });
});

describe('angebotRechnen', () => {
  it('warnt, wenn der Nachlass den Deckungsbeitrag unter die Grenze drückt', () => {
    expect(angebotRechnen({ koepfe: 80, nachlass: 0 })).toMatchObject({ stunden: 120, preis: 13800, kosten: 9240, ok: true });
    expect(angebotRechnen({ koepfe: 80, nachlass: 10 }).ok).toBe(false);
  });
});

describe('einordnen', () => {
  it('rät nur bei klaren Signalen zum Ablösen', () => {
    expect(einordnen(0, 0)).toBe('offen');
    expect(einordnen(1, 1)).toBe('bleiben');
    expect(einordnen(4, 2)).toBe('bleiben');
    expect(einordnen(2, 0)).toBe('pruefen');
    expect(einordnen(3, 0)).toBe('abloesen');
    expect(einordnen(3, 1)).toBe('pruefen');
  });
  it('stellt den Zeiger nie gegen den Text', () => {
    for (let s = 0; s <= 5; s++)
      for (let b = 0; b <= 3; b++) {
        const z = zeiger(s, b);
        const art = einordnen(s, b);
        if (art === 'bleiben') expect(z).toBeLessThan(45);
        if (art === 'abloesen') expect(z).toBeGreaterThan(70);
      }
  });
});
