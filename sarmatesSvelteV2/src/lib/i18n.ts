export const languages = ['fr', 'en', 'es'] as const;
export type Language = (typeof languages)[number];

export function isLanguage(value: string | undefined): value is Language {
	return languages.some((language) => language === value);
}

export function preferredLanguage(cookie: string | undefined, acceptLanguage: string | null): Language {
	if (isLanguage(cookie)) return cookie;

	const preferences = (acceptLanguage ?? '')
		.split(',')
		.map((part, index) => {
			const [tag, ...parameters] = part.trim().split(';');
			const qualityParameter = parameters.find((parameter) => parameter.trim().startsWith('q='));
			const quality = qualityParameter ? Number(qualityParameter.trim().slice(2)) : 1;
			return { language: tag.toLowerCase().split('-')[0], quality, index };
		})
		.filter(({ quality }) => Number.isFinite(quality) && quality > 0 && quality <= 1)
		.sort((a, b) => b.quality - a.quality || a.index - b.index);

	for (const { language } of preferences) {
		if (isLanguage(language)) return language;
	}
	return 'en';
}
