'use client';

import React, {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from 'react';
import type { Locale } from './locales';
import en from './dictionaries/en.json';
import it from './dictionaries/it.json';

const DICTS: Record<Locale, Record<string, string>> = { en, it };

export type I18nContextValue = {
	lang: Locale;
	/** Translate a key; returns the key itself when missing. */
	t: (key: string) => string;
	/** Translate a key and replace {placeholders}. */
	tf: (key: string, vars: Record<string, string | number>) => string;
	setLang: (lang: Locale) => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
	children,
	initialLang = 'en',
}: {
	children: React.ReactNode;
	initialLang?: Locale;
}) {
	const [lang, setLangState] = useState<Locale>(initialLang);

	useEffect(() => {
		const stored = localStorage.getItem('lang');
		if ((stored === 'en' || stored === 'it') && stored !== initialLang) {
			setLangState(stored);
		}
	}, [initialLang]);

	useEffect(() => {
		document.documentElement.lang = lang;
	}, [lang]);

	const setLang = useCallback((l: Locale) => {
		setLangState(l);
		document.cookie = `lang=${l}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
		localStorage.setItem('lang', l);
	}, []);

	const value = useMemo<I18nContextValue>(() => {
		const dict = DICTS[lang];
		const t = (key: string) => dict[key] ?? key;
		const tf = (key: string, vars: Record<string, string | number>) =>
			t(key).replace(/\{(\w+)\}/g, (_, name: string) =>
				name in vars ? String(vars[name]) : `{${name}}`
			);
		return { lang, t, tf, setLang };
	}, [lang, setLang]);

	return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
	const ctx = useContext(I18nContext);
	if (!ctx) throw new Error('useI18n must be used within I18nProvider');
	return ctx;
}
