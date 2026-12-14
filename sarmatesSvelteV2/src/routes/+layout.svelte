<script>
    import CookieBanner from '../components/CookieBanner.svelte';
    export let data;
</script>

<svelte:head>
    {#if !data.routeLang}
        <title>Sarmates Music</title>
        <meta name="description" content="Sarmates site officiel" />
    {/if}
</svelte:head>

<main>
    <CookieBanner />
    <slot />
</main>

<style>
    /* Ajoutez ici vos styles globaux */
</style>