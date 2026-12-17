/**
 * Das mitwandernde Chatfenster: unten rechts, bleibt beim Scrollen stehen.
 *
 * Auf jeder Seite da, damit man Kosmo überall ansprechen kann: eingeklappt als runder Knopf
 * mit dem Astronauten, aufgeklappt als Fenster mit Verlauf und Eingabefeld. Ohne Verlauf
 * begrüßt Kosmo und bietet Beispiel-Fragen an. Auf der Startseite bleibt es weg, solange das
 * große Feld im Hero im Bild ist.
 */
import { useEffect, useMemo, useRef } from 'react';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { anzahlFragen, chat, CHAT_NAME, MAX_FRAGEN, useChat } from './chatStore';
import { Avatar, Verlauf } from './Verlauf';
import { Eingabe } from './Eingabe';
import { fragenZurSeite } from './seitenFragen';
import { DatenInfo } from './DatenInfo';

const Vorschlaege = ({ fragen }: { fragen: string[] }) => (
  <ul className="mt-2 flex flex-col items-start gap-1.5">
    {fragen.map((f) => (
      <li key={f}>
        <button
          type="button"
          onClick={() => chat.senden(f)}
          className="border-border text-foreground-secondary hover:border-brand-400 hover:text-foreground rounded-full border px-3 py-1.5 text-left text-[0.8125rem] leading-5 transition-colors"
        >
          {f}
        </button>
      </li>
    ))}
  </ul>
);

export default function ChatDock() {
  const z = useChat();
  const liste = useRef<HTMLDivElement>(null);
  const hatVerlauf = z.nachrichten.length > 0;
  const sichtbar = z.bereit && !z.heroSichtbar;
  const voll = anzahlFragen(z) >= MAX_FRAGEN;
  const gefragt = anzahlFragen(z);
  // Vorschläge zum Thema der Seite; was schon gefragt wurde, fällt weg.
  const vorschlaege = useMemo(() => {
    if (!z.bereit) return [];
    const schon = new Set(z.nachrichten.filter((n) => n.rolle === 'user').map((n) => n.text));
    return fragenZurSeite(window.location.pathname).filter((f) => !schon.has(f));
  }, [z.bereit, z.nachrichten]);

  // Immer ans Ende des Verlaufs: beim Öffnen, nach dem Seitenwechsel und während die Antwort wächst.
  useEffect(() => {
    const el = liste.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [z.nachrichten, z.offen, sichtbar]);

  if (!sichtbar) return null;

  if (!z.offen) {
    return (
      <button
        type="button"
        onClick={() => chat.setOffen(true)}
        className="border-border bg-card text-foreground hover:border-brand-400 fixed right-4 bottom-4 z-40 flex items-center gap-2.5 rounded-full border py-1.5 pr-4 pl-1.5 text-sm font-semibold shadow-[0_16px_40px_-16px_rgb(0_0_0/0.45)] transition-colors sm:right-6 sm:bottom-6"
      >
        <span className="relative">
          <Avatar klasse="h-9 w-9" />
          {hatVerlauf && (
            <span className="bg-brand-500 ring-card absolute -top-1 -right-1 flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full px-1 text-[0.6875rem] leading-none font-bold text-white ring-2">
              {gefragt}
            </span>
          )}
        </span>
        {hatVerlauf ? (
          <span className="text-left leading-4">
            Weiter mit {CHAT_NAME}
            <span className="text-foreground-muted block text-xs font-medium">
              {gefragt === 1 ? 'Eine Frage im Verlauf' : `${gefragt} Fragen im Verlauf`}
            </span>
          </span>
        ) : (
          `Fragt ${CHAT_NAME}`
        )}
      </button>
    );
  }

  return (
    <section
      aria-label={`Chat mit ${CHAT_NAME}`}
      className="border-border bg-card fixed inset-x-3 bottom-3 z-40 flex max-h-[min(34rem,72svh)] flex-col overflow-hidden rounded-2xl border shadow-[0_24px_70px_-24px_rgb(0_0_0/0.55)] motion-safe:animate-[rb-chat-auf_.22s_ease-out] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[25rem]"
    >
      <style>{`@keyframes rb-chat-auf{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
      <header className="border-border flex items-center gap-3 border-b px-4 py-3">
        <Avatar klasse="h-9 w-9" />
        <div className="min-w-0 flex-1">
          <p className="text-foreground text-sm leading-5 font-semibold">{CHAT_NAME}</p>
          <p className="text-foreground-muted text-xs leading-4">KI-Lotse von Rocketbase</p>
        </div>
        <button
          type="button"
          onClick={() => chat.neuStarten()}
          hidden={!hatVerlauf}
          aria-label="Chat neu anfangen"
          title="Neu anfangen"
          className="text-foreground-muted hover:bg-secondary hover:text-foreground flex h-8 w-8 items-center justify-center rounded-lg"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => chat.setOffen(false)}
          aria-label="Chat einklappen"
          title="Einklappen"
          className="text-foreground-muted hover:bg-secondary hover:text-foreground flex h-8 w-8 items-center justify-center rounded-lg"
        >
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <div ref={liste} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
        {hatVerlauf ? (
          <Verlauf nachrichten={z.nachrichten} laeuft={z.laeuft} kompakt />
        ) : (
          <div className="text-left">
            <p className="text-foreground text-[0.95rem] leading-6 font-semibold">
              Hallo, ich bin {CHAT_NAME}!
            </p>
            <p className="text-foreground-secondary mt-1 text-sm leading-6">
              Erzählt mir, was ihr sucht, und ich bringe euch hin.
            </p>
          </div>
        )}
        {!z.laeuft && !voll && vorschlaege.length > 0 && (
          <div className={hatVerlauf ? 'border-border mt-4 border-t pt-3' : 'mt-3'}>
            <p className="text-foreground-muted text-xs font-medium">Fragen zu dieser Seite</p>
            <Vorschlaege fragen={vorschlaege} />
          </div>
        )}
      </div>

      <div className="border-border border-t p-3">
        {voll ? (
          <p className="text-foreground-secondary px-1 py-1.5 text-sm">
            Für mehr Fragen ist das Erstgespräch der schnellere Weg.
          </p>
        ) : (
          <Eingabe
            id="dock-chat-frage"
            gesperrt={z.laeuft}
            platzhalter={hatVerlauf ? 'Weiterfragen …' : 'Wo hakt es bei euch?'}
          />
        )}
        <DatenInfo klasse="mt-2 px-1" />
      </div>
    </section>
  );
}
