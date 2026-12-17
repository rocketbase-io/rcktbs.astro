/**
 * Fragen, Antworten und empfohlene Seiten. Vom Hero-Feld und vom Fenster genutzt.
 */
import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import avatar from '@/assets/chat/kosmo.webp';
import { AntwortText } from './AntwortText';
import { chat, CHAT_NAME, type ChatNachricht } from './chatStore';

const CAL = 'https://cal.com/rocketbase-marten/erstgespraech';

export function Avatar({ klasse = 'h-8 w-8' }: { klasse?: string }) {
  return (
    <img
      src={avatar.src}
      alt=""
      width={64}
      height={64}
      className={`ring-brand-300/70 dark:ring-brand-600 shrink-0 rounded-full object-cover ring-2 ${klasse}`}
    />
  );
}

function Punkte() {
  return (
    <span
      className="inline-flex items-center gap-1 py-1.5"
      role="status"
      aria-label={`${CHAT_NAME} schreibt`}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="bg-brand-500 h-1.5 w-1.5 rounded-full motion-safe:animate-bounce"
          style={{ animationDelay: `${i * 140}ms` }}
        />
      ))}
    </span>
  );
}

interface Props {
  nachrichten: ChatNachricht[];
  laeuft: boolean;
  /** Im Fenster schmaler gesetzt: Karten untereinander. */
  kompakt?: boolean;
}

export function Verlauf({ nachrichten, laeuft, kompakt = false }: Props) {
  const letzter = nachrichten.length - 1;
  return (
    <ol className="flex flex-col gap-4 text-left" aria-live="polite">
      {nachrichten.map((n, i) => {
        if (n.rolle === 'user') {
          return (
            <li key={i} className="flex justify-end">
              <p className="bg-foreground text-background max-w-[85%] rounded-2xl rounded-br-md px-4 py-2.5 text-[0.95rem] leading-6">
                {n.text}
              </p>
            </li>
          );
        }
        const schreibt = laeuft && i === letzter;
        const fertig = !schreibt && !n.abgebrochen && !n.fehler;
        return (
          <li key={i} className="flex items-start gap-3">
            <Avatar />
            <div className="min-w-0 flex-1">
              <p className="text-foreground-muted text-xs font-semibold tracking-wide">
                {CHAT_NAME}
              </p>
              {n.text ? <AntwortText text={n.text} kompakt={kompakt} /> : schreibt && <Punkte />}
              {n.fehler && (
                <p className="text-foreground-secondary mt-1 text-[0.95rem] leading-7">
                  {n.fehler}
                </p>
              )}
              {(n.abgebrochen || n.fehler) && i === letzter && !laeuft && (
                <button
                  type="button"
                  onClick={() => chat.neuLaden()}
                  className="text-brand-600 dark:text-brand-300 mt-2 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Antwort neu laden
                </button>
              )}
              {/* Kleine Wegweiser: Die Antwort ist das Wichtige, die Links zeigen nur, wo es weitergeht. */}
              {fertig && n.seiten && n.seiten.length > 0 && (
                <div className="mt-3">
                  <p className="text-foreground-muted text-xs font-medium">Hier geht es weiter</p>
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {n.seiten.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          title={s.text}
                          className="group border-brand-300/70 text-brand-700 hover:border-brand-500 hover:bg-brand-500 dark:border-brand-700 dark:text-brand-200 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.8125rem] leading-5 font-semibold transition-colors hover:text-white"
                        >
                          {s.titel}
                          <ArrowRight
                            className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {/* Im Hero steht der Weg zu Marten schon direkt unter dem Chat. */}
              {kompakt && fertig && i === letzter && (
                <a
                  href={CAL}
                  target="_blank"
                  rel="noopener"
                  className="text-foreground-secondary hover:text-foreground mt-3 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
                >
                  Lieber direkt mit Marten sprechen
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
