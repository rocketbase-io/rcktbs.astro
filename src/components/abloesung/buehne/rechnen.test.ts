import { describe, expect, it } from 'vitest';
import { betriebe, deuten, kalkulieren, projektStand, regeln, simulieren } from './rechnen';

describe('Mockups der Ablöse-Seite', () => {
  it('rechnet je Betrieb mit Gewinn über dem Ziel und fällt mit Rabatt darunter', () => {
    for (const b of betriebe) {
      const { x, y } = regeln[b];
      const ohne = kalkulieren(b, x.wert, y.wert, 0);
      expect(ohne.posten[0] + ohne.posten[1]).toBe(ohne.preis);
      expect(ohne.prozent).toBeGreaterThanOrEqual(20);
      expect(kalkulieren(b, x.wert, y.wert, 25).prozent).toBeLessThan(20);
    }
  });
  it('zeigt Überlast durch neue Kunden und löst sie mit einer Person mehr', () => {
    expect(deuten(simulieren([])).ton).toBe('gut');
    expect(deuten(simulieren(['neu'])).ton).toBe('schlecht');
    expect(deuten(simulieren(['neu', 'mehr'])).ton).toBe('gut');
  });
  it('erkennt Mehrarbeit im Projekt früh und verteilt alle Stunden auf die Teile', () => {
    expect(projektStand(1).mehr).toBe(0);
    expect(projektStand(4).mehr).toBeGreaterThan(10);
    const ende = projektStand(12);
    expect(ende.teile.reduce((a, t) => a + t.ist, 0)).toBe(ende.ist);
  });
});
