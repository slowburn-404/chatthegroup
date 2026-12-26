<script lang="ts">
	import { site } from '#lib/site.ts';

	let { white = false }: { white?: boolean } = $props();
</script>

<a href="/" class="inline-block shrink-0">
	<img
		src="/images/logo.webp"
		alt="{site.name}, home"
		width="640"
		height="332"
		class={['h-[min(3.5rem,15vw)] w-auto lg:h-[4.5rem]', white && 'brightness-0 invert']}
	/>
</a>
