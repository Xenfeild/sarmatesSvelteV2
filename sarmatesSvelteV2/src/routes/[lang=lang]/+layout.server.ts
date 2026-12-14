import { error } from '@sveltejs/kit';
import { isLanguage } from '$lib/i18n';
import type { LayoutServerLoad } from './$types';
import fr from '../../../static/locales/fr.json';
import en from '../../../static/locales/en.json';
import es from '../../../static/locales/es.json';

const translations = { fr, en, es };

export const load: LayoutServerLoad = ({ params, url }) => {
	if (!isLanguage(params.lang)) error(404, 'Unsupported language');
	return {
		lang: params.lang,
		translations: translations[params.lang],
		pathname: url.pathname,
		search: url.search
	};
};
