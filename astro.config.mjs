import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

/**
 * `/api/chat` im Dev-Server. Functions laufen unter `astro dev` nicht, der Chat soll sich
 * aber mit `pnpm dev` testen lassen. Das Plugin reicht die Anfrage an dieselbe Logik weiter,
 * die auf Netlify hinter `netlify/functions/chat.ts` steht. Gilt nur für `serve`, der Build
 * kennt es nicht. Die `.env` wird je Anfrage gelesen, ein neuer Schlüssel wirkt sofort.
 */
const chatImDevServer = () => ({
  name: 'rb-chat-dev',
  apply: 'serve',
  enforce: 'post',
  configureServer(server) {
    const handle = async (req, res) => {
      try {
        let env = {};
        try {
          env = parseEnv(readFileSync(new URL('./.env', import.meta.url), 'utf8'));
        } catch {
          // Keine .env: Der Chat meldet dann selbst, dass der Schlüssel fehlt.
        }
        const { handleChat } = await server.ssrLoadModule('/netlify/lib/chat-core.ts');
        const teile = [];
        for await (const teil of req) teile.push(teil);
        const request = new Request(`http://${req.headers.host}/api/chat`, {
          method: req.method,
          headers: { 'content-type': req.headers['content-type'] ?? 'application/json' },
          body: req.method === 'GET' || req.method === 'HEAD' ? undefined : Buffer.concat(teile),
        });
        const response = await handleChat(request, { get: (name) => env[name] ?? process.env[name] });
        res.statusCode = response.status;
        response.headers.forEach((wert, name) => res.setHeader(name, wert));
        if (response.body) {
          for await (const stueck of response.body) res.write(stueck);
        }
        res.end();
      } catch (error) {
        console.error('[chat:dev]', error);
        if (!res.headersSent) res.statusCode = 500;
        res.end(`${JSON.stringify({ t: 'fehler', text: 'Der Chat ist gerade nicht erreichbar.' })}\n`);
      }
    };
    // Vorn in die Kette und erst im Nachlauf: Astro stellt seine eigene Middleware dort
    // ebenfalls nach vorn und beantwortet `/api/chat` sonst mit 404, weil die Adresse
    // keinen Schrägstrich am Ende hat.
    return () => {
      server.middlewares.stack.unshift({ route: '/api/chat', handle });
    };
  },
});

export default defineConfig({
  output: 'static',

  site: process.env.SITE_URL || 'https://rocketbase.io',

  // Kanonische URL-Form ist MIT Trailing Slash (so werden Canonicals und Sitemap
  // erzeugt). Ohne diese Einstellung indexiert Google beide Varianten getrennt –
  // in der Search Console tauchten /standardsoftware-abloesung und
  // /standardsoftware-abloesung/ als zwei Seiten mit geteilten Signalen auf.
  trailingSlash: 'always',

  // i18n configuration
  i18n: {
    defaultLocale: 'de',
    locales: ['de'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    react(),
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'de',
        locales: {
          de: 'de',
        },
      },
      // /f/ (Anzeigen), /b/ (Brief) und /instagram/ (Bio-Link) sind jeweils nur
      // über ihren eigenen Kanal erreichbar und stehen auf noindex — sie gehören
      // nicht in die Sitemap.
      filter: (page) =>
        !/\/(impressum|datenschutz)\/?$/.test(page) &&
        !/\/f\//.test(page) &&
        !/\/b\//.test(page) &&
        !/\/instagram\/?$/.test(page),
    }),
  ],

  vite: {
    plugins: [tailwindcss(), chatImDevServer()],
  },

  security: {
    checkOrigin: true,
  },

  experimental: {
    contentIntellisense: true,
  },

  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },

  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
