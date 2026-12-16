'use client';

import { useCallback, useSyncExternalStore } from 'react';
import type { CatalogTable } from '@/lib/catalog';
import { defaultConfig, normalizeConfig, type TableConfig } from '@/lib/tableConfig';

/**
 * Shape and size chosen for each table, kept in localStorage next to the
 * saved selection, so WhatsApp messages and the comparison can use them.
 */
const STORAGE_KEY = 'mis.config.v1';
const CHANGE_EVENT = 'mis:config';
const EMPTY: Record<string, unknown> = {};

let cachedRaw: string | null = null;
let cachedValue: Record<string, unknown> = EMPTY;

function read(): Record<string, unknown> {
	let raw: string | null = null;
	try {
		raw = localStorage.getItem(STORAGE_KEY);
	} catch {
		return EMPTY;
	}
	if (raw === cachedRaw) return cachedValue;
	cachedRaw = raw;
	try {
		const parsed: unknown = raw ? JSON.parse(raw) : {};
		cachedValue = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : EMPTY;
	} catch {
		cachedValue = EMPTY;
	}
	return cachedValue;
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

export function saveTableConfig(slug: string, config: TableConfig) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...read(), [slug]: config }));
	} catch {
		// Storage full or unavailable (private mode): the choice simply isn't remembered.
	}
	window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Stored choice for a table, or its default when nothing (valid) was stored. */
export function resolveConfig(table: CatalogTable, stored: Record<string, unknown>): TableConfig | null {
	return normalizeConfig(table, stored[table.slug]) ?? defaultConfig(table);
}

/** All stored choices; resolve one with `resolveConfig`. */
export function useStoredConfigs() {
	return useSyncExternalStore(subscribe, read, () => EMPTY);
}

/** Chosen configuration of one table, with a setter that persists it. */
export function useTableConfig(table: CatalogTable) {
	const stored = useStoredConfigs();
	const config = resolveConfig(table, stored);
	const setConfig = useCallback((next: TableConfig) => saveTableConfig(table.slug, next), [table.slug]);
	return [config, setConfig] as const;
}
