'use client';

import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
	useSyncExternalStore,
} from 'react';
import { getTable, type CatalogTable } from '@/lib/catalog';

/**
 * The visitor's saved tables, persisted in localStorage so they survive
 * reloads and stay in sync across tabs.
 */
const STORAGE_KEY = 'mis.selection.v1';
const CHANGE_EVENT = 'mis:selection';
const EMPTY: string[] = [];

let cachedRaw: string | null = null;
let cachedValue: string[] = EMPTY;

function read(): string[] {
	let raw: string | null = null;
	try {
		raw = localStorage.getItem(STORAGE_KEY);
	} catch {
		return EMPTY;
	}
	if (raw === cachedRaw) return cachedValue;
	cachedRaw = raw;
	try {
		const parsed: unknown = raw ? JSON.parse(raw) : [];
		cachedValue = Array.isArray(parsed)
			? parsed.filter((s): s is string => typeof s === 'string' && Boolean(getTable(s)))
			: EMPTY;
	} catch {
		cachedValue = EMPTY;
	}
	return cachedValue;
}

function write(next: string[]) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
	} catch {
		// Storage full or unavailable (private mode): ignore silently.
	}
	window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(callback: () => void) {
	const onStorage = (e: StorageEvent) => {
		if (e.key === STORAGE_KEY) callback();
	};
	window.addEventListener('storage', onStorage);
	window.addEventListener(CHANGE_EVENT, callback);
	return () => {
		window.removeEventListener('storage', onStorage);
		window.removeEventListener(CHANGE_EVENT, callback);
	};
}

type SelectionContextValue = {
	slugs: string[];
	tables: CatalogTable[];
	count: number;
	/** False during server rendering and hydration, true once storage has been read. */
	ready: boolean;
	has: (slug: string) => boolean;
	toggle: (slug: string) => boolean;
	remove: (slug: string) => void;
	clear: () => void;
};

const SelectionContext = createContext<SelectionContextValue | null>(null);

export function SelectionProvider({ children }: { children: React.ReactNode }) {
	const slugs = useSyncExternalStore(subscribe, read, () => EMPTY);
	const [ready, setReady] = useState(false);
	useEffect(() => setReady(true), []);

	const toggle = useCallback((slug: string) => {
		const current = read();
		const saved = current.includes(slug);
		write(saved ? current.filter((s) => s !== slug) : [...current, slug]);
		return !saved;
	}, []);

	const remove = useCallback((slug: string) => {
		write(read().filter((s) => s !== slug));
	}, []);

	const clear = useCallback(() => write([]), []);

	const value = useMemo<SelectionContextValue>(() => {
		const set = new Set(slugs);
		return {
			slugs,
			tables: slugs.map((s) => getTable(s)).filter((t): t is CatalogTable => Boolean(t)),
			count: slugs.length,
			ready,
			has: (slug) => set.has(slug),
			toggle,
			remove,
			clear,
		};
	}, [slugs, ready, toggle, remove, clear]);

	return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
}

export function useSelection() {
	const ctx = useContext(SelectionContext);
	if (!ctx) throw new Error('useSelection must be used within SelectionProvider');
	return ctx;
}
