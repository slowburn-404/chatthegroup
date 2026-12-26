<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.png';
	import Footer from '#lib/components/Footer.svelte';
	import Header from '#lib/components/Header.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/png" />
	<meta name="theme-color" content="#ffffff" />
	<link
		rel="preload"
		href="/fonts/anybody-latin.woff2"
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
	<link
		rel="preload"
		href="/fonts/figtree-latin.woff2"
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
</svelte:head>

<a
	href="#content"
	class="sr-only z-20 bg-white p-4 font-semibold focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
>
	Skip to content
</a>
<Header />
<main id="content" tabindex="-1" class="outline-none">
	{@render children()}
</main>
<Footer />
