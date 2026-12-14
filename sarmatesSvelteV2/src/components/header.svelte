<script lang="ts">
    import sarmatesLogo from "/src/lib/img/logo/logo_sarmates_modified.svg";
    import frenchFlag from "/src/lib/img/icons8-france-circulaire-48.webp";
    import englishFlag from "/src/lib/img/icons8-anglais-48.webp";
    import spanishFlag from "/src/lib/img/icons8-espagne2-circulaire-48.webp";
    // import { createEventDispatcher } from "svelte";
    import type { Language } from '$lib/i18n';
    import { getLocalizedRoute, getTranslations, type LocalizedRoute } from "../stores/translationStore";

  
    // navbar fonctions
    let isNavVisible = false;
  
    function toggleNav() {
      isNavVisible = !isNavVisible;
    }
  
    const translations = getTranslations();
    const route = getLocalizedRoute();
    const flags: Record<Language, string> = { fr: frenchFlag, en: englishFlag, es: spanishFlag };
    $: selectedFlag = flags[$route.lang];
    $: isHome = $route.pathname.replace(/\/$/, '') === `/${$route.lang}`;

    function setLangCookie(lang: Language) {
      document.cookie = `lang=${lang}; path=/; max-age=31536000; SameSite=Lax`;
    }

    function languageUrl(lang: Language, route: LocalizedRoute) {
      return route.pathname.replace(/^\/(fr|en|es)(?=\/|$)/, `/${lang}`) + route.search;
    }
  
  </script>
  
  <style lang="scss">
    @import "../style/header.scss";

    .logo-heading {
      margin: 0;
      padding: 0;
      font-size: inherit;
      line-height: inherit;
    }
  </style>
  
  <header>
    <a href="/{$route.lang}">
      {#if isHome}
        <h1 class="logo-heading"><img src={sarmatesLogo} alt="Sarmates"></h1>
      {:else}
        <img src={sarmatesLogo} alt="Sarmates">
      {/if}
    </a>
    <!-- button nav -->
    <button class="burger-menu" on:click={toggleNav}>
      <svg class="hb" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" stroke="#eee" stroke-width=".6" fill="rgba(0,0,0,0)" stroke-linecap="round" style="cursor: pointer">
        <path d="M2,3L5,3L8,3M2,5L8,5M2,7L5,7L8,7">
          <animate dur="0.2s" attributeName="d" values="M2,3L5,3L8,3M2,5L8,5M2,7L5,7L8,7;M3,3L5,5L7,3M5,5L5,5M3,7L5,5L7,7" fill="freeze" begin="start.begin" />
          <animate dur="0.2s" attributeName="d" values="M3,3L5,5L7,3M5,5L5,5M3,7L5,5L7,7;M2,3L5,3L8,3M2,5L8,5M2,7L5,7L8,7" fill="freeze" begin="reverse.begin" />
        </path>
        <rect width="10" height="10" stroke="#fff">
          <animate dur="2s" id="reverse" attributeName="width" begin="click" />
        </rect>
        <rect width="10" height="10" stroke="#fff">
          <animate dur="0.001s" id="start" attributeName="width" values="10;0" fill="freeze" begin="click" />
          <animate dur="0.001s" attributeName="width" values="0;10" fill="freeze" begin="reverse.begin" />
        </rect>
      </svg>
    </button>
    <nav class="{isNavVisible ? 'navVisible' : ''}">
      <ul>
        <li><a href="/{$route.lang}#news">{$translations.news}</a></li>
        <li><a href="/{$route.lang}#live">{$translations.live}</a></li>
        <li><a href="/{$route.lang}#press">{$translations.press}</a></li>
        <li><a href="/{$route.lang}#biography">{$translations.biography}</a></li>
        <li><a href="/{$route.lang}#discography">{$translations.discography}</a></li>
        <li><a href="/{$route.lang}#galleries">{$translations.galleries}</a></li>
        <li class="legal-mention">{$translations.legalMentions}</li>
        <div class="language-selector">
          <img src={selectedFlag} alt="Selected Language" class="selected">
          <div class="dropdown-content">
            <a class="flag-btn" href={languageUrl('fr', $route)} hreflang="fr" on:click={() => setLangCookie('fr')}>
              <img src={frenchFlag} alt="Français" class="flag">
            </a>
            <a class="flag-btn" href={languageUrl('en', $route)} hreflang="en" on:click={() => setLangCookie('en')}>
              <img src={englishFlag} alt="English" class="flag">
            </a>
            <a class="flag-btn" href={languageUrl('es', $route)} hreflang="es" on:click={() => setLangCookie('es')}>
              <img src={spanishFlag} alt="Español" class="flag">
            </a>
          </div>
        </div>
      </ul>
    </nav> 
  </header>