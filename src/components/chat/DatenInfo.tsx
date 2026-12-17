/**
 * Der Hinweis unter dem Chat, mit einer aufklappbaren Erklärung, was mit den Fragen geschieht.
 *
 * Jeder Satz hier muss zum Code passen: Verlauf nur in `sessionStorage` (`chatStore`),
 * Anbieter auf EU-Rechenzentren festgelegt und Log ohne IP-Adresse (`chat-core`).
 * Wer dort etwas ändert, ändert auch diesen Text.
 */
import { CHAT_NAME } from './chatStore';

export function DatenInfo({ klasse = '' }: { klasse?: string }) {
  return (
    <details className={`text-foreground-muted group text-xs leading-5 ${klasse}`}>
      <summary className="hover:text-foreground cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        {CHAT_NAME} ist eine KI und kann sich irren.{' '}
        <span className="underline decoration-dotted underline-offset-2">
          Was passiert mit euren Fragen?
        </span>
      </summary>
      <ul className="border-border bg-card/80 text-foreground-secondary mx-auto mt-2 max-w-md space-y-1.5 rounded-xl border px-4 py-3 text-left">
        <li>Der Verlauf liegt nur in diesem Tab. Schließt ihr ihn, ist er weg.</li>
        <li>Die Antwort rechnet ein KI-Modell auf Servern in der EU.</li>
        <li>
          Wir sehen eure Fragen ohne Namen und ohne IP-Adresse, um die Seite besser zu machen.
        </li>
        <li>Kein Cookie, keine Werbung. Bitte gebt trotzdem keine persönlichen Daten ein.</li>
      </ul>
    </details>
  );
}
