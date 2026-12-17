/**
 * Chat im Hero der Startseite: großes Feld, Beispiel-Fragen, Antwort direkt darunter.
 *
 * Die Beispiele sind echte Links auf das passende Tor. Mit JavaScript stellen sie
 * stattdessen die Frage, ohne JavaScript führen sie einfach hin.
 */
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { anzahlFragen, chat, CHAT_NAME, MAX_FRAGEN, useChat } from './chatStore';
import { Verlauf } from './Verlauf';
import { KosmoFigur } from './KosmoFigur';
import { DatenInfo } from './DatenInfo';
import { Eingabe } from './Eingabe';

// Je Tor eine Schnellfrage, dazu der Workshop. Immer aus Sicht des Betriebs: Wer neu hier ist,
// kennt unsere Angebote noch nicht beim Namen. Mobil bleiben die ersten vier stehen.
const beispiele = [
  { text: 'Wir rechnen Angebote in Excel', href: '/angebote/' },
  { text: 'Unsere Einsatzplanung läuft über Zettel', href: '/einsatzplanung/' },
  { text: 'Unsere Zahlen sehen wir erst am Monatsende', href: '/zahlen/' },
  { text: 'Unsere Branchensoftware passt nicht mehr', href: '/standardsoftware-abloesung/' },
  { text: 'Wir haben Software selbst mit KI gebaut', href: '/software-check/' },
  { text: 'Wir wissen noch nicht genau, was wir brauchen', href: '/discovery-workshop/' },
];

export default function HeroChat() {
  const z = useChat();
  const wurzel = useRef<HTMLDivElement>(null);
  const [zu, setZu] = useState(false);
  const hatVerlauf = z.nachrichten.length > 0;
  const [fokus, setFokus] = useState(false);
  const aktiv = fokus || hatVerlauf;
  // Jede Frage mit ihrer Antwort ist ein Block. Die neueste steht oben, direkt unter dem
  // Eingabefeld, ältere folgen darunter. Die Seite scrollt, der Kasten selbst nicht.
  const bloecke: (typeof z.nachrichten)[] = [];
  for (const n of z.nachrichten) {
    if (n.rolle === 'user' || bloecke.length === 0) bloecke.push([n]);
    else bloecke[bloecke.length - 1].push(n);
  }
  bloecke.reverse();
  const voll = anzahlFragen(z) >= MAX_FRAGEN;

  // Solange das große Feld im Bild ist, bleibt das mitwandernde Fenster weg.
  useEffect(() => {
    const el = wurzel.current;
    if (!el) return;
    const beobachter = new IntersectionObserver(([e]) => chat.setHeroSichtbar(e.isIntersecting), {
      threshold: 0.2,
    });
    beobachter.observe(el);
    return () => {
      beobachter.disconnect();
      chat.setHeroSichtbar(false);
    };
  }, []);

  // Eine neue Frage klappt die Karte wieder auf und holt den Anfang der Antwort ins Bild.
  useEffect(() => {
    if (!z.laeuft) return;
    setZu(false);
    wurzel.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, [z.laeuft]);

  const frageBeispiel = (e: MouseEvent, text: string) => {
    e.preventDefault();
    chat.senden(text);
  };

  return (
    <div ref={wurzel} className="mx-auto w-full max-w-2xl scroll-mt-24">
      {/* Begrüßung: Sobald der Besucher ins Feld geht oder schon gefragt hat, klappt sie weg
          und Kosmo steht klein mit seinem Namen links neben dem Feld. */}
      <div
        aria-hidden={aktiv}
        className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-out motion-reduce:transition-none ${aktiv ? 'mb-0 grid-rows-[0fr] opacity-0' : 'mb-5 grid-rows-[1fr] opacity-100'}`}
      >
        <div className="overflow-hidden">
          <div className="flex items-end justify-center gap-3 pt-2 sm:gap-4">
            <KosmoFigur klasse="w-20 sm:w-28" />
            <div className="border-border bg-card/90 relative mb-6 max-w-sm rounded-2xl rounded-bl-md border px-4 py-3 text-left shadow-sm backdrop-blur-sm sm:mb-9 sm:px-5 sm:py-3.5">
              <p className="text-foreground text-base leading-6 font-semibold sm:text-lg">
                Hallo, ich bin {CHAT_NAME}!
              </p>
              <p className="text-foreground-secondary mt-1 text-sm leading-6 sm:text-base">
                Schön, dass ihr da seid. Erzählt mir, was ihr sucht, und ich bringe euch hin.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className="flex items-start"
        onFocus={() => setFokus(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFokus(false);
        }}
      >
        <div
          aria-hidden={!aktiv}
          className={`shrink-0 text-center transition-[width,margin,opacity,transform] duration-500 ease-out motion-reduce:transition-none ${aktiv ? 'mr-3 w-12 translate-y-0 opacity-100 sm:mr-4 sm:w-16' : 'mr-0 w-0 -translate-y-10 opacity-0'}`}
        >
          <KosmoFigur klasse="w-12 sm:w-16" />
          <p className="text-foreground mt-1 w-12 text-xs leading-4 font-semibold sm:w-16">
            {CHAT_NAME}
          </p>
        </div>
        <div className="min-w-0 flex-1">
          <Eingabe
            id="hero-chat-frage"
            gross
            hoch={fokus}
            gesperrt={z.laeuft || voll}
            platzhalter={hatVerlauf ? 'Weiterfragen …' : 'Wo hakt es bei euch im Betrieb?'}
          />
        </div>
      </div>

      {!hatVerlauf && (
        <ul className="mt-4 flex flex-wrap justify-center gap-1.5 lg:-mx-36">
          {beispiele.map((b, i) => (
            <li key={b.href} className={i > 3 ? 'hidden sm:block' : undefined}>
              <a
                href={b.href}
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => frageBeispiel(e, b.text)}
                className="border-border bg-card/70 text-foreground-secondary hover:border-brand-400 hover:text-foreground inline-flex rounded-full border px-3 py-1 text-[0.8125rem] leading-5 backdrop-blur-sm transition-colors"
              >
                {b.text}
              </a>
            </li>
          ))}
        </ul>
      )}

      {hatVerlauf && (
        <div className="border-border bg-card/85 mt-5 rounded-2xl border shadow-sm backdrop-blur-sm">
          <div className="border-border flex items-center gap-1 border-b py-1.5 pr-1.5 pl-4 sm:pl-5">
            <p className="text-foreground-muted mr-auto text-xs font-semibold tracking-wide">
              {zu
                ? `Antworten von ${CHAT_NAME}`
                : bloecke.length > 1
                  ? 'Eure Fragen, neueste oben'
                  : 'Eure Frage'}
            </p>
            <button
              type="button"
              onClick={() => chat.neuStarten()}
              className="text-foreground-muted hover:bg-secondary hover:text-foreground inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Neu anfangen
            </button>
            <button
              type="button"
              onClick={() => setZu(!zu)}
              aria-expanded={!zu}
              aria-label={zu ? 'Antwort aufklappen' : 'Antwort einklappen'}
              title={zu ? 'Aufklappen' : 'Einklappen'}
              className="text-foreground-muted hover:bg-secondary hover:text-foreground flex h-8 w-8 items-center justify-center rounded-lg"
            >
              {zu ? (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {!zu && (
            <div className="p-4 sm:p-5">
              {voll && !z.laeuft && (
                <p className="text-foreground-secondary border-border mb-5 border-b pb-4 text-left text-sm">
                  Für mehr Fragen ist das Erstgespräch der schnellere Weg.
                </p>
              )}
              {bloecke.map((block, i) => (
                <div
                  key={bloecke.length - i}
                  className={i > 0 ? 'border-border mt-5 border-t pt-5' : undefined}
                >
                  <Verlauf nachrichten={block} laeuft={z.laeuft && i === 0} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <DatenInfo klasse="mt-4 text-center" />
    </div>
  );
}
