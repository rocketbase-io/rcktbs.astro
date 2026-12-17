/**
 * Die Seiten, auf die der Chat verweisen darf.
 *
 * Das Modell nennt nur Kennungen aus dieser Liste; `chat-core` schlägt sie hier nach. Eine
 * Adresse, die es nicht gibt, kann der Chat deshalb nicht ausgeben. Die Tore kommen aus
 * `src/data/tueren.ts`, damit Titel und Adresse nur an einer Stelle stehen.
 */
import { tueren, tuerIds } from '../../src/data/tueren';

export interface ChatZiel {
	id: string;
	href: string;
	titel: string;
	text: string;
}

const weitere: ChatZiel[] = [
	{
		id: 'leistungen',
		href: '/leistungen/',
		titel: 'Alle Leistungen',
		text: 'Überblick über alles, was wir bauen und betreiben.',
	},
	{
		id: 'arbeitsweise',
		href: '/arbeitsweise/',
		titel: 'So arbeiten wir',
		text: 'Vom Erstgespräch über den Workshop bis in den Betrieb.',
	},
	{
		id: 'referenzen',
		href: '/referenzen/',
		titel: 'Referenzen',
		text: 'Projekte für Mittelstand und Konzern, mit Kundenstimmen.',
	},
	{
		id: 'kontakt',
		href: '/kontakt/',
		titel: 'Kontakt',
		text: 'Schreibt uns oder bucht direkt ein Erstgespräch.',
	},
];

export const chatZiele: ChatZiel[] = [
	...tuerIds.map((id) => ({ id, href: tueren[id].href, titel: tueren[id].titel, text: tueren[id].text })),
	...weitere,
];

const nachId = new Map(chatZiele.map((z) => [z.id, z]));

/** Kennungen aus der Modellantwort in Ziele übersetzen: unbekannte fallen weg, höchstens fünf (Überblick). */
export const zieleAus = (roh: string, aktuelleSeite?: string): ChatZiel[] => {
	const gefunden: ChatZiel[] = [];
	for (const teil of roh.toLowerCase().split(/[^a-z]+/)) {
		const ziel = nachId.get(teil);
		if (!ziel || gefunden.includes(ziel) || ziel.href === aktuelleSeite) continue;
		gefunden.push(ziel);
		if (gefunden.length === 5) break;
	}
	return gefunden;
};
