<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/site.ts';

	const missing = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{missing ? 'Page not found' : 'Something went wrong'} | {site.name}</title>
</svelte:head>

<section class="wrap py-24 lg:py-40">
	<h1 class="max-w-[16ch] text-display">
		{missing ? 'We cannot find that page' : 'Something went wrong'}
	</h1>
	<p class="mt-7 max-w-[48ch] text-lead">
		{missing
			? 'It may have moved when we rebuilt the site.'
			: `Please try again. If it keeps happening, write to ${site.email}.`}
	</p>
	<a href="/" class="button mt-9">Go to the home page</a>
</section>
