<script lang="ts">
	import { browser } from '$app/environment';
	import { languages } from '$lib/i18n';
	import { setLocalizedRoute, setTranslations } from '../../stores/translationStore';
	import type { LayoutData } from './$types';

	export let data: LayoutData;

	const translations = setTranslations(data.translations);
	const route = setLocalizedRoute({ lang: data.lang, pathname: data.pathname, search: data.search });
	$: translations.set(data.translations);
	$: route.set({ lang: data.lang, pathname: data.pathname, search: data.search });
	$: if (browser) document.documentElement.lang = data.lang;
	$: pagePath = data.pathname.replace(/^\/(fr|en|es)(?=\/|$)/, '');
</script>

<svelte:head>
	<title>{data.translations.title}</title>
	<meta name="description" content={data.translations.description} />
	{#each languages as language}
		<link rel="alternate" hreflang={language} href={"https://www.sarmates-music.com/" + language + pagePath} />
	{/each}
</svelte:head>

<slot />
