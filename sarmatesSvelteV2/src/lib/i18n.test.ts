import { describe, expect, it } from 'vitest';
import { isLanguage, preferredLanguage } from './i18n';

describe('language selection', () => {
	it('accepts only supported route languages', () => {
		expect(['fr', 'en', 'es'].every(isLanguage)).toBe(true);
		expect(isLanguage('de')).toBe(false);
	});

	it('prefers a supported saved language over the browser', () => {
		expect(preferredLanguage('es', 'fr-FR,fr;q=0.9')).toBe('es');
	});

	it('selects the highest-quality supported browser language', () => {
		expect(preferredLanguage('invalid', 'de-DE, es-MX;q=0.7, fr-FR;q=0.9')).toBe('fr');
		expect(preferredLanguage(undefined, 'fr;q=0, es;q=0.5')).toBe('es');
	});

	it('falls back to English when no supported language is acceptable', () => {
		expect(preferredLanguage(undefined, 'de, fr;q=0')).toBe('en');
		expect(preferredLanguage(undefined, null)).toBe('en');
	});
});
