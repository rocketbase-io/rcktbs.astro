/**
 * Reiter (Tabs) für Wegweiser, Zeitleisten und Vergleiche auf /leistungen/, /discovery-workshop/
 * und /arbeitsweise/.
 *
 * Markup:
 *   <div data-reiter>                        Box, optional data-reiter-start="2"
 *     <button data-reiter-knopf role="tab" aria-controls="t1">…</button>
 *     <div data-reiter-tafel id="t1" role="tabpanel">…</div>
 *
 * Ohne JS stehen alle Tafeln untereinander (alles lesbar). Mit JS bekommt die Box `reiter-an`,
 * dann ist nur die aktive Tafel sichtbar (CSS in styles/reiter.css). Pfeiltasten, Pos1 und Ende
 * wechseln wie bei echten Tabs. Steht im Hash die id einer Tafel (z. B. /leistungen/#zahlen),
 * wird sie gewählt und die Box in den Blick gescrollt.
 *
 * Die Box bekommt `data-reiter-aktiv` und `--reiter-i` (Index der Wahl), damit CSS z. B. eine
 * Fortschrittslinie danach ausrichten kann, und das Ereignis `reiter:wahl` (detail = Index).
 */
export function reiterStarten(root: ParentNode = document): void {
  root
    .querySelectorAll<HTMLElement>('[data-reiter]:not([data-reiter-bereit])')
    .forEach(einrichten);
}

function einrichten(box: HTMLElement) {
  box.dataset.reiterBereit = '1';
  const knoepfe = [...box.querySelectorAll<HTMLButtonElement>('[data-reiter-knopf]')];
  const tafeln = [...box.querySelectorAll<HTMLElement>('[data-reiter-tafel]')];
  if (!knoepfe.length) return;

  const waehle = (i: number, fokus = false) => {
    knoepfe.forEach((k, j) => {
      const an = j === i;
      k.setAttribute('aria-selected', String(an));
      k.tabIndex = an ? 0 : -1;
      if (an && fokus) k.focus();
    });
    tafeln.forEach((t, j) => t.toggleAttribute('data-aktiv', j === i));
    box.dataset.reiterAktiv = String(i);
    box.style.setProperty('--reiter-i', String(i));
    box.dispatchEvent(new CustomEvent('reiter:wahl', { detail: i }));
  };

  knoepfe.forEach((k, i) => {
    k.addEventListener('click', () => waehle(i));
    k.addEventListener('keydown', (e) => {
      const n = knoepfe.length;
      const naechster =
        e.key === 'ArrowRight' || e.key === 'ArrowDown'
          ? (i + 1) % n
          : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
            ? (i - 1 + n) % n
            : e.key === 'Home'
              ? 0
              : e.key === 'End'
                ? n - 1
                : -1;
      if (naechster < 0) return;
      e.preventDefault();
      waehle(naechster, true);
    });
  });

  // Breit stehen Knöpfe und Tafel nebeneinander: zur Box scrollen. Schmal steht die Tafel unter
  // den Knöpfen: direkt zur Tafel, sonst sieht man nach dem Sprung nur die Liste.
  const ziel = (i: number) =>
    window.matchMedia('(min-width: 1024px)').matches ? box : (tafeln[i] ?? box);

  const ausHash = (scrollen: boolean) => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return false;
    const i = tafeln.findIndex((t) => t.id === id);
    if (i < 0) return false;
    waehle(i);
    if (scrollen) ziel(i).scrollIntoView({ block: 'start' });
    return true;
  };

  box.classList.add('reiter-an');
  if (!ausHash(true)) waehle(Number(box.dataset.reiterStart ?? 0));
  window.addEventListener('hashchange', () => ausHash(true));
  // Links wie <a href="#zahlen"> auf derselben Seite: auch beim zweiten Klick auf denselben Hash
  // (dann feuert kein hashchange) wählen und hinscrollen.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
    if (!a) return;
    const id = decodeURIComponent(a.getAttribute('href')!.slice(1));
    const i = tafeln.findIndex((t) => t.id === id);
    if (i < 0) return;
    e.preventDefault();
    history.replaceState(null, '', `#${id}`);
    waehle(i);
    const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ziel(i).scrollIntoView({ block: 'start', behavior: ruhig ? 'auto' : 'smooth' });
  });
}
