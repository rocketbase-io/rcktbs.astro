/**
 * Zustand des Chats, geteilt zwischen dem Feld im Hero (`HeroChat`) und dem mitwandernden
 * Fenster (`ChatDock`).
 *
 * Beide sind eigene React-Inseln ohne gemeinsamen Baum, deshalb ein Speicher auf Modulebene
 * statt Context. Der Verlauf liegt in `sessionStorage`: Die Seite lädt bei jedem Klick neu,
 * der Chat soll das im selben Tab überstehen und mit dem Tab enden.
 */
import { useEffect, useSyncExternalStore } from 'react';

/** Name des Assistenten. Steht auch im Systemprompt (`netlify/lib/chat-core.ts`). */
export const CHAT_NAME = 'Kosmo';
export const MAX_FRAGEN = 6;

export interface ChatSeite {
  href: string;
  titel: string;
  text: string;
}

export interface ChatNachricht {
  rolle: 'user' | 'assistant';
  text: string;
  seiten?: ChatSeite[];
  /** Antwort kam nicht zu Ende (Seitenwechsel, Netz). Das Fenster bietet „neu laden“ an. */
  abgebrochen?: boolean;
  fehler?: string;
}

export interface ChatZustand {
  nachrichten: ChatNachricht[];
  laeuft: boolean;
  /** Fenster aufgeklappt? */
  offen: boolean;
  /** Der Hero mit dem großen Feld ist im Bild: Dann bleibt das Fenster weg. */
  heroSichtbar: boolean;
  bereit: boolean;
}

const SCHLUESSEL = 'rb-chat-v1';

// Zu Beginn eingeklappt: Ohne Verlauf zeigt das Fenster nur den Knopf, die erste Frage klappt es auf.
let zustand: ChatZustand = {
  nachrichten: [],
  laeuft: false,
  offen: false,
  heroSichtbar: false,
  bereit: false,
};
const leer = zustand;
const hoerer = new Set<() => void>();
let abbruch: AbortController | undefined;

const setze = (teil: Partial<ChatZustand>) => {
  zustand = { ...zustand, ...teil };
  try {
    sessionStorage.setItem(
      SCHLUESSEL,
      JSON.stringify({
        nachrichten: zustand.nachrichten,
        offen: zustand.offen,
        laeuft: zustand.laeuft,
      })
    );
  } catch {
    // Privater Modus oder voller Speicher: Der Chat läuft weiter, nur ohne Mitwandern.
  }
  hoerer.forEach((h) => h());
};

const ersetzeLetzte = (teil: Partial<ChatNachricht>) => {
  const nachrichten = zustand.nachrichten.slice();
  nachrichten[nachrichten.length - 1] = { ...nachrichten[nachrichten.length - 1], ...teil };
  setze({ nachrichten });
};

/** Einmal nach dem Laden: Verlauf aus dem Tab-Speicher holen. */
const lade = () => {
  if (zustand.bereit) return;
  let teil: Partial<ChatZustand> = {};
  try {
    const roh = sessionStorage.getItem(SCHLUESSEL);
    if (roh) {
      const alt = JSON.parse(roh) as {
        nachrichten?: ChatNachricht[];
        offen?: boolean;
        laeuft?: boolean;
      };
      const nachrichten = Array.isArray(alt.nachrichten) ? alt.nachrichten : [];
      const letzte = nachrichten[nachrichten.length - 1];
      // Lief beim Verlassen der Seite noch eine Antwort, ist sie jetzt abgebrochen.
      if (alt.laeuft && letzte?.rolle === 'assistant') {
        nachrichten[nachrichten.length - 1] = { ...letzte, abgebrochen: true };
      }
      // Jede Seite beginnt mit dem kleinen Knopf, auch wenn schon ein Verlauf besteht.
      teil = { nachrichten, offen: false };
    }
  } catch {
    // Kaputter Eintrag: mit leerem Verlauf starten.
  }
  setze({ ...teil, laeuft: false, bereit: true });
};

const frageServer = async () => {
  abbruch = new AbortController();
  // Die letzte Nachricht ist die leere Antwort, die gerade gefüllt wird.
  const verlauf = zustand.nachrichten
    .slice(0, -1)
    .filter((n) => n.text.trim())
    .slice(-MAX_FRAGEN * 2)
    .map((n) => ({ role: n.rolle, content: n.text.slice(0, 4000) }));

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: verlauf, page: location.pathname }),
      signal: abbruch.signal,
    });
    if (!res.body) throw new Error('keine Antwort');

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let puffer = '';
    let text = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      puffer += decoder.decode(value, { stream: true });
      let umbruch: number;
      while ((umbruch = puffer.indexOf('\n')) >= 0) {
        const zeile = puffer.slice(0, umbruch).trim();
        puffer = puffer.slice(umbruch + 1);
        if (!zeile) continue;
        let ereignis: { t: string; d?: string; seiten?: ChatSeite[]; text?: string };
        try {
          ereignis = JSON.parse(zeile);
        } catch {
          continue;
        }
        if (ereignis.t === 'text' && ereignis.d) {
          text += ereignis.d;
          ersetzeLetzte({ text });
        } else if (ereignis.t === 'seiten' && ereignis.seiten) {
          ersetzeLetzte({ seiten: ereignis.seiten });
        } else if (ereignis.t === 'fehler') {
          ersetzeLetzte({ fehler: ereignis.text ?? 'Das hat nicht geklappt.' });
        }
      }
    }
    if (!text && !zustand.nachrichten[zustand.nachrichten.length - 1]?.fehler) {
      ersetzeLetzte({ fehler: 'Darauf kam keine Antwort. Bitte fragt noch einmal.' });
    }
    ersetzeLetzte({ text: text.trim() });
  } catch (error) {
    if ((error as Error).name !== 'AbortError') {
      ersetzeLetzte({
        fehler: 'Der Chat ist gerade nicht erreichbar. Bitte versucht es gleich noch einmal.',
      });
    }
  } finally {
    setze({ laeuft: false });
  }
};

export const chat = {
  senden(frage: string) {
    const text = frage.trim().slice(0, 500);
    if (!text || zustand.laeuft) return;
    setze({
      nachrichten: [
        ...zustand.nachrichten,
        { rolle: 'user', text },
        { rolle: 'assistant', text: '' },
      ],
      laeuft: true,
    });
    void frageServer();
  },
  /** Letzte Antwort verwerfen und dieselbe Frage noch einmal stellen. */
  neuLaden() {
    if (zustand.laeuft) return;
    const nachrichten = zustand.nachrichten.slice();
    if (nachrichten[nachrichten.length - 1]?.rolle !== 'assistant') return;
    nachrichten[nachrichten.length - 1] = { rolle: 'assistant', text: '' };
    setze({ nachrichten, laeuft: true });
    void frageServer();
  },
  setOffen(offen: boolean) {
    setze({ offen });
  },
  setHeroSichtbar(heroSichtbar: boolean) {
    if (zustand.heroSichtbar !== heroSichtbar) setze({ heroSichtbar });
  },
  neuStarten() {
    abbruch?.abort();
    setze({ nachrichten: [], laeuft: false });
  },
};

export const anzahlFragen = (z: ChatZustand) =>
  z.nachrichten.filter((n) => n.rolle === 'user').length;

const abonniere = (h: () => void) => {
  hoerer.add(h);
  return () => hoerer.delete(h);
};

export function useChat(): ChatZustand {
  const z = useSyncExternalStore(
    abonniere,
    () => zustand,
    () => leer
  );
  useEffect(lade, []);
  return z;
}
