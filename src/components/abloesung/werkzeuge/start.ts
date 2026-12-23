/** Richtet jedes passende Element genau einmal ein, auch nach einem Seitenwechsel ohne Neuladen. */
export function jeElement(sel: string, fn: (el: HTMLElement) => void): void {
  const los = () =>
    document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
      if (el.dataset.bereit) return;
      el.dataset.bereit = '1';
      fn(el);
    });
  los();
  document.addEventListener('astro:page-load', los);
}
export const ruhig = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Regler auf dem Handy: Wer über einen Regler hinweg scrollt, soll ihn nicht verstellen. Beim Tippen
 * gilt der neue Wert erst, wenn der Finger waagerecht wandert oder loslässt. Übernimmt der Browser
 * die Geste zum Scrollen (`pointercancel`), kommt der alte Wert zurück.
 */
export function wischSicher(regler: HTMLInputElement): void {
  let alt = regler.value;
  let wartet = false;
  let x = 0;
  const freigeben = () => {
    if (!wartet) return;
    wartet = false;
    regler.dispatchEvent(new Event('input', { bubbles: true }));
  };
  regler.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch') return;
    alt = regler.value;
    x = e.clientX;
    wartet = true;
  });
  regler.addEventListener('pointermove', (e) => {
    if (wartet && Math.abs(e.clientX - x) > 6) freigeben();
  });
  regler.addEventListener('pointerup', freigeben);
  regler.addEventListener('pointercancel', () => {
    wartet = false;
    regler.value = alt;
    regler.dispatchEvent(new Event('input', { bubbles: true }));
  });
  regler.addEventListener('input', (e) => wartet && e.stopImmediatePropagation(), { capture: true });
}
