/**
 * Kosmo, der winkende Astronaut. Die Zeichnung stammt aus der Astronauten-Vorlage
 * („02 Vorne · Winken“) und liegt als SVG in `src/assets/chat/kosmo-winkt.svg`.
 *
 * Sie wird inline eingesetzt, damit der Arm sich einzeln bewegen lässt: Die Gruppe
 * `.kosmo-arm` dreht um die Schulter (52 / -108 in den Einheiten der Zeichnung), die ganze
 * Figur schwebt leicht. Bei „weniger Bewegung“ steht alles still.
 *
 * Die Verläufe in der Zeichnung haben feste Kennungen. Mehrere Figuren auf einer Seite teilen
 * sie sich; das geht, weil alle dieselbe Zeichnung sind.
 */
import figur from '@/assets/chat/kosmo-winkt.svg?raw';

const css = `
.kosmo-figur svg{display:block;width:100%;height:auto;overflow:visible}
@media (prefers-reduced-motion:no-preference){
  .kosmo-figur .kosmo-koerper{animation:kosmo-schweben 4.5s ease-in-out infinite}
  .kosmo-figur .kosmo-schatten{transform-origin:0 128px;animation:kosmo-schatten 4.5s ease-in-out infinite}
  .kosmo-figur .kosmo-arm{transform-origin:52px -108px;animation:kosmo-winken 4.5s ease-in-out infinite}
}
@keyframes kosmo-schweben{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes kosmo-schatten{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.88);opacity:.7}}
@keyframes kosmo-winken{0%,46%,100%{transform:rotate(0)}54%{transform:rotate(15deg)}62%{transform:rotate(-5deg)}70%{transform:rotate(15deg)}78%{transform:rotate(-5deg)}88%{transform:rotate(0)}}
`;

export function KosmoFigur({ klasse = 'w-24' }: { klasse?: string }) {
  return (
    <div className={`kosmo-figur shrink-0 ${klasse}`} aria-hidden="true">
      <style>{css}</style>
      <div dangerouslySetInnerHTML={{ __html: figur }} />
    </div>
  );
}
