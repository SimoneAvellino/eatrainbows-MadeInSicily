import { cookies } from 'next/headers';
import type { Locale } from './locales';
import en from './dictionaries/en.json';
import it from './dictionaries/it.json';

const DICTS: Record<Locale, Record<string, string>> = { en, it };

/** Current language, from the cookie set by the middleware or the language switch. */
export async function getLang(): Promise<Locale> {
	const store = await cookies();
	return store.get('lang')?.value === 'it' ? 'it' : 'en';
}

/** Read a dictionary entry on the server, replacing {placeholders}. */
export function translate(
	lang: Locale,
	key: string,
	vars: Record<string, string | number> = {}
) {
	const raw = DICTS[lang][key] ?? key;
	return raw.replace(/\{(\w+)\}/g, (_, name: string) =>
		name in vars ? String(vars[name]) : `{${name}}`
	);
}
