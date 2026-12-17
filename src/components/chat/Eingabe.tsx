/**
 * Eingabefeld mit Senden-Knopf, groß im Hero und klein im Fenster.
 */
import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { chat } from './chatStore';

interface Props {
  gross?: boolean;
  /** Nur mit `gross`: Platz für mehrere Zeilen, solange der Besucher im Feld ist. */
  hoch?: boolean;
  platzhalter: string;
  gesperrt?: boolean;
  id: string;
}

export function Eingabe({ gross = false, hoch = false, platzhalter, gesperrt = false, id }: Props) {
  const [wert, setWert] = useState('');

  const feld =
    'border-border bg-card text-foreground placeholder:text-foreground-muted w-full border shadow-sm transition-[height,box-shadow] duration-300 outline-none motion-reduce:transition-none focus:border-brand-400 focus:ring-brand-400/25 focus:ring-4';

  const absenden = (e: { preventDefault(): void }) => {
    e.preventDefault();
    if (!wert.trim() || gesperrt) return;
    chat.senden(wert);
    setWert('');
  };

  return (
    // Ohne JavaScript führt das Formular zu den Leistungen, statt ins Leere zu laufen.
    <form action="/leistungen/" method="get" onSubmit={absenden} className="relative">
      <label htmlFor={id} className="sr-only">
        Eure Frage
      </label>
      {gross ? (
        // Im Hero ein mehrzeiliges Feld: eine Zeile in Ruhe, Platz für mehrere, sobald der
        // Besucher schreibt. Enter sendet, Umschalt+Enter macht eine neue Zeile.
        <textarea
          id={id}
          value={wert}
          onChange={(e) => setWert(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) absenden(e);
          }}
          rows={1}
          maxLength={500}
          autoComplete="off"
          enterKeyHint="send"
          placeholder={platzhalter}
          className={[
            feld,
            'block resize-none rounded-2xl py-[1.125rem] pr-16 pl-5 text-lg leading-7 shadow-[0_18px_50px_-24px_rgb(0_0_0/0.35)] sm:py-[1.375rem] sm:pl-6 sm:text-xl',
            hoch || wert ? 'h-32 sm:h-36' : 'h-16 overflow-hidden sm:h-[4.5rem]',
          ].join(' ')}
        />
      ) : (
        <input
          id={id}
          type="text"
          value={wert}
          onChange={(e) => setWert(e.target.value)}
          maxLength={500}
          autoComplete="off"
          enterKeyHint="send"
          placeholder={platzhalter}
          className={`${feld} h-12 rounded-xl pr-12 pl-4 text-[0.95rem]`}
        />
      )}
      <button
        type="submit"
        disabled={gesperrt || !wert.trim()}
        aria-label="Frage senden"
        className={[
          'bg-brand-500 hover:bg-brand-600 absolute flex items-center justify-center text-white transition-all',
          'focus-visible:ring-brand-400/40 focus-visible:ring-4 focus-visible:outline-none disabled:opacity-40',
          gross
            ? 'right-2.5 bottom-2.5 h-11 w-11 rounded-xl sm:right-3 sm:bottom-3 sm:h-12 sm:w-12'
            : 'top-1/2 right-1.5 h-9 w-9 -translate-y-1/2 rounded-lg',
        ].join(' ')}
      >
        <ArrowUp className={gross ? 'h-5 w-5' : 'h-4 w-4'} aria-hidden="true" />
      </button>
    </form>
  );
}
