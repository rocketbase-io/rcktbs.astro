/**
 * Geometrie der Fluss-Grafik (Korsett.astro). Sechs Stränge laufen durch eine Software. `t` = 1: Der
 * Standard ist so klein, dass nur die mittleren zwei hineinpassen, die anderen laufen außen herum.
 * `t` = 0: Die eigene Software ist so groß wie der Betrieb, alles läuft gerade durch.
 */
export interface Mass { w: number; h: number; start: number; eng: number; links: number; rechts: number; zurueck: number; ende: number; rund: number; druck: number }
export const breit: Mass = { w: 1100, h: 600, start: 90, eng: 318, links: 400, rechts: 700, zurueck: 792, ende: 1030, rund: 34, druck: 1 };
export const schmal: Mass = { w: 342, h: 600, start: 88, eng: 120, links: 144, rechts: 268, zurueck: 286, ende: 322, rund: 14, druck: 0.45 };

/** Mitte jedes Strangs: am Start und in der eigenen Software, vor dem Standard, am Standard vorbei. */
export const reihe = [120, 200, 280, 360, 440, 520];
const vorDerEnge = [212, 248, 286, 324, 362, 398];
export const umweg = [38, 116, 296, 356, 484, 562];
export const kasten = { fest: [178, 422], eigen: [24, 576] } as const;
export const knoten = 320;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function strang(m: Mass, k: number, t: number): string {
  const y = reihe[k] ?? 0;
  const vor = mix(y, vorDerEnge[k] ?? 0, t * m.druck);
  const mitte = mix(y, umweg[k] ?? 0, t);
  const punkte: [number, number][] = [
    [m.start, y], [m.eng, vor], [m.links + m.rund, mitte], [m.rechts - m.rund, mitte],
    [m.zurueck, vor], [m.ende, knoten + (k - 2.5) * 7],
  ];
  return punkte.map(([x, py], i) => {
    if (i === 0) return `M${x} ${py}`;
    const [vx, vy] = punkte[i - 1] ?? [0, 0];
    const h = ((x - vx) * 0.55).toFixed(1);
    return `C${(vx + Number(h)).toFixed(1)} ${vy.toFixed(1)} ${(x - Number(h)).toFixed(1)} ${py.toFixed(1)} ${x.toFixed(1)} ${py.toFixed(1)}`;
  }).join('');
}
