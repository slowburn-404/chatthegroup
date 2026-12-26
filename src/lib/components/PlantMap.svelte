<script lang="ts">
	import { companies } from '#lib/companies.ts';

	let selected = $state<string | null>(null);
	const company = $derived(companies.find((item) => item.id === selected));

	const zoom = 2;
	/** Shifts the enlarged photo so the plant is centred, without showing an edge. */
	const shift = (at: number) => Math.min(0, Math.max(100 - 100 * zoom, 50 - at * zoom));
	const transform = $derived(
		company
			? `translate(${shift(company.spot.x)}%, ${shift(company.spot.y)}%) scale(${zoom})`
			: 'none'
	);
</script>

<section class="wrap py-20 lg:py-32" aria-labelledby="plants-heading">
	<h2 id="plants-heading" class="max-w-[16ch] text-title">Five plants stand side by side</h2>

	<div class="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:gap-14">
		<div class="overflow-hidden lg:order-2 lg:self-start">
			<img
				src="/images/aerial-1280.webp"
				srcset="/images/aerial-720.webp 720w, /images/aerial-1280.webp 1280w"
				sizes="(min-width: 1024px) 120vw, 200vw"
				alt="The Kibos site from the air, with a name board above each plant"
				width="1280"
				height="795"
				loading="lazy"
				class="w-full origin-top-left"
				style:transform
			/>
		</div>

		<div class="flex flex-col">
			<ul class="-mx-4 grid gap-1">
				{#each companies as item (item.id)}
					<li>
						<button
							type="button"
							aria-pressed={selected === item.id}
							class="plant"
							onclick={() => (selected = selected === item.id ? null : item.id)}
						>
							<span class="figure block text-item">{item.name}</span>
							<span class="mt-1 block">{item.makes}</span>
						</button>
					</li>
				{/each}
			</ul>
			<div class="mt-6 flex min-h-11 flex-wrap items-center gap-x-8 gap-y-2 text-lead">
				<a
					href={company ? `/companies#${company.id}` : '/companies'}
					class="link py-1 font-semibold"
				>
					{company ? `More about ${company.name}` : 'All five companies'}
				</a>
				{#if company}
					<button type="button" class="link cursor-pointer py-1" onclick={() => (selected = null)}>
						Show the whole site
					</button>
				{/if}
			</div>
		</div>
	</div>
</section>

<style>
	img {
		transition: transform 900ms cubic-bezier(0.3, 0.7, 0.2, 1);
	}

	.plant {
		width: 100%;
		padding: 0.8rem 1rem;
		text-align: left;
		cursor: pointer;
	}

	.plant:hover {
		background: var(--color-cane-pale);
	}

	.plant[aria-pressed='true'] {
		background: var(--color-cane);
	}
</style>
