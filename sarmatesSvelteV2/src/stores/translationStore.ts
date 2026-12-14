import { getContext, setContext } from 'svelte';
import { writable, type Writable } from 'svelte/store';
import type { Language } from '$lib/i18n';

export interface Translations {
    [key: string]: string;
}

const key = Symbol('translations');
const routeKey = Symbol('localized route');

export interface LocalizedRoute {
    lang: Language;
    pathname: string;
    search: string;
}

export function setTranslations(initial: Translations): Writable<Translations> {
    const translations = writable(initial);
    setContext(key, translations);
    return translations;
}

export function getTranslations(): Writable<Translations> {
    return getContext<Writable<Translations>>(key);
}

export function setLocalizedRoute(initial: LocalizedRoute): Writable<LocalizedRoute> {
    const route = writable(initial);
    setContext(routeKey, route);
    return route;
}

export function getLocalizedRoute(): Writable<LocalizedRoute> {
    return getContext<Writable<LocalizedRoute>>(routeKey);
}