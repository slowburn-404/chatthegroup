<script lang="ts">
	import Logo from '#lib/components/Logo.svelte';
	import { companies } from '#lib/companies.ts';
	import { navLinks, site } from '#lib/site.ts';

	const year = new Date().getFullYear();
</script>

<footer class="wrap py-14 lg:py-20">
	<div
		class="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))]"
	>
		<div><Logo /></div>

		<address class="grid content-start justify-items-start not-italic">
			<a href="mailto:{site.email}" class="link py-1 wrap-anywhere">{site.email}</a>
			<a href={site.phoneHref} class="link py-1">{site.phone}</a>
			{#each site.postal as line (line)}
				<span class="py-1">{line}</span>
			{/each}
		</address>

		<ul class="grid content-start" aria-label="Companies">
			{#each companies as company (company.id)}
				<li>
					<a href="/companies#{company.id}" class="inline-block py-1 hover:underline">
						{company.name}
					</a>
				</li>
			{/each}
		</ul>

		<nav aria-label="Footer">
			<ul class="grid">
				{#each navLinks as link (link.href)}
					<li>
						<a href={link.href} class="inline-block py-1 hover:underline">{link.label}</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
	<p class="mt-14 text-ink-soft">© {year} {site.name}. All rights reserved.</p>
</footer>
