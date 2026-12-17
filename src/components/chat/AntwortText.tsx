/**
 * Setzt Kosmos Antwort: Absätze, kurze Listen und Fettes.
 *
 * Das Modell darf nur drei Dinge (siehe Prompt in `netlify/lib/chat-core.ts`): Leerzeile für
 * einen neuen Absatz, `- ` für einen Listenpunkt, `**…**` für Fettes. Bewusst kein
 * Markdown-Paket: Der Text kommt Stück für Stück an, und alles andere soll als reiner Text
 * stehen bleiben statt halb fertig zu flackern.
 */
import type { ReactNode } from 'react';

type Block = { art: 'absatz'; text: string } | { art: 'liste'; punkte: string[] };

const PUNKT = /^\s*(?:[-*•]|\d+[.)])\s+/;

const inBloecke = (text: string): Block[] => {
  const bloecke: Block[] = [];
  let neuerAbsatz = true;
  for (const roh of text.split('\n')) {
    const zeile = roh.trim();
    if (!zeile) {
      neuerAbsatz = true;
      continue;
    }
    const letzter = bloecke[bloecke.length - 1];
    if (PUNKT.test(zeile)) {
      const punkt = zeile.replace(PUNKT, '');
      if (letzter?.art === 'liste') letzter.punkte.push(punkt);
      else bloecke.push({ art: 'liste', punkte: [punkt] });
      neuerAbsatz = true;
    } else if (letzter?.art === 'absatz' && !neuerAbsatz) {
      letzter.text += ` ${zeile}`;
    } else {
      bloecke.push({ art: 'absatz', text: zeile });
      neuerAbsatz = false;
    }
  }
  return bloecke;
};

/** `**fett**` wird fett. Ein offenes `**` mitten im Stream verschwindet, bis das Ende da ist. */
const mitFett = (text: string): ReactNode[] =>
  text.split(/\*\*(.+?)\*\*/g).map((teil, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold">
        {teil}
      </strong>
    ) : (
      teil.replace(/\*\*?/g, '')
    )
  );

export function AntwortText({ text, kompakt = false }: { text: string; kompakt?: boolean }) {
  return (
    <div
      className={`text-foreground mt-1 flex flex-col gap-2.5 leading-7 ${kompakt ? 'text-[0.95rem]' : 'text-base sm:text-[1.0625rem]'}`}
    >
      {inBloecke(text).map((b, i) =>
        b.art === 'absatz' ? (
          <p key={i}>{mitFett(b.text)}</p>
        ) : (
          <ul key={i} className="flex flex-col gap-1.5">
            {b.punkte.map((p, j) => (
              <li key={j} className="flex gap-2.5">
                <span
                  className="bg-brand-500 mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full"
                  aria-hidden="true"
                />
                <span className="min-w-0">{mitFett(p)}</span>
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}
