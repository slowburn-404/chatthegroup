<script lang="ts">
	import { farmers } from '#lib/people.ts';

	const [first, ...others] = farmers;
</script>

<section class="bg-cane" aria-labelledby="farmers-heading">
	<div class="wrap py-20 lg:py-32">
		<h2 id="farmers-heading" class="text-item">What farmers say about supplying the mill</h2>

		<figure class="mt-10 lg:mt-14">
			<blockquote class="figure max-w-[27ch] text-title text-balance">“{first.quote}”</blockquote>
			<figcaption>{@render person(first)}</figcaption>
		</figure>

		<div class="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:mt-24 lg:gap-20">
			{#each others as farmer (farmer.name)}
				<figure class="max-w-[34rem]">
					<blockquote class="text-lead">“{farmer.quote}”</blockquote>
					<figcaption>{@render person(farmer)}</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>

{#snippet person(farmer: (typeof farmers)[number])}
	<div class="mt-7 flex flex-wrap items-center gap-4">
		<img
			src={farmer.photo}
			alt=""
			width="239"
			height="239"
			loading="lazy"
			class="size-20 shrink-0 object-cover"
		/>
		<span>
			<span class="block text-lg font-semibold">{farmer.name}</span>
			<span class="block">{farmer.role}</span>
		</span>
	</div>
{/snippet}
