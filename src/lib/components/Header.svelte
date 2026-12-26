<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Logo from '#lib/components/Logo.svelte';
	import { navLinks } from '#lib/site.ts';

	let open = $state(false);
	let summary: HTMLElement | undefined = $state();
	/** The home page opens with a photo, so there the menu floats on top of it. */
	const floating = $derived(page.route.id === '/' && !page.error);

	afterNavigate(() => {
		open = false;
	});

	function closeOnEscape(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !open) return;
		open = false;
		summary?.focus();
	}
</script>

<svelte:window onkeydown={closeOnEscape} />

{#snippet links(style: string)}
	{#each navLinks as link (link.href)}
		<li>
			<a
				href={link.href}
				aria-current={page.url.pathname === link.href ? 'page' : undefined}
				class={['decoration-leaf decoration-3 underline-offset-8 hover:underline', style]}
			>
				{link.label}
			</a>
		</li>
	{/each}
{/snippet}

<header class={['z-10', floating ? 'on-dark absolute inset-x-0 top-0' : 'relative bg-white']}>
	<div class="wrap flex items-center justify-between gap-6 py-3 lg:py-4">
		<Logo white={floating} />

		<nav aria-label="Primary" class="hidden md:block">
			<ul class="flex flex-wrap justify-end gap-x-7 lg:gap-x-10">
				{@render links('inline-block py-2.5 text-[1.0625rem] font-medium aria-[current]:underline')}
			</ul>
		</nav>

		<details bind:open class="md:hidden">
			<summary
				bind:this={summary}
				class="flex min-h-12 cursor-pointer list-none items-center px-1 text-lg font-semibold [&::-webkit-details-marker]:hidden"
			>
				{open ? 'Close' : 'Menu'}
			</summary>
			<nav
				aria-label="Primary"
				class="on-dark absolute inset-x-0 top-full bg-indigo pt-4 pb-8 shadow-xl"
			>
				<ul class="wrap">
					{@render links('figure block py-2.5 text-3xl aria-[current]:underline')}
				</ul>
			</nav>
		</details>
	</div>
</header>
