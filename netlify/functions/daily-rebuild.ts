import type { Config } from '@netlify/functions';

/**
 * Baut die Website jeden Morgen neu.
 *
 * Die Seite ist statisch, kennt das Datum also nur vom letzten Build. /instagram/ zeigt
 * geplante Posts aber erst ab ihrem Tag (`datum` in src/data/instagram.ts): Ohne diesen
 * Lauf erschiene ein vorab angelegter Eintrag erst mit dem nächsten Deploy von Hand.
 *
 * `DAILY_BUILD_HOOK` ist die Adresse eines Build-Hooks aus Netlify (Site configuration →
 * Build & deploy → Build hooks). Ohne sie tut die Funktion nichts.
 */
export default async () => {
  const hook = process.env.DAILY_BUILD_HOOK;
  if (!hook) {
    console.log('daily-rebuild: DAILY_BUILD_HOOK ist nicht gesetzt, kein Build.');
    return;
  }
  const response = await fetch(hook, { method: 'POST' });
  console.log(`daily-rebuild: Build angestoßen, HTTP ${response.status}`);
};

// 04:30 UTC: 05:30 im Winter, 06:30 im Sommer, in beiden Fällen vor dem ersten Post des Tages.
export const config: Config = {
  schedule: '30 4 * * *',
};
