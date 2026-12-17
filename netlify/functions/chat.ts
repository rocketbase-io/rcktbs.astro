import { handleChat } from '../lib/chat-core';

/**
 * `/api/chat` — Chat der Startseite. Die Logik steht in `lib/chat-core.ts`, weil der
 * Dev-Server (`astro.config.mjs`) sie ebenfalls aufruft.
 */
export default (request: Request) => handleChat(request, { get: (name) => Netlify.env.get(name) });

export const config = { path: '/api/chat' };
