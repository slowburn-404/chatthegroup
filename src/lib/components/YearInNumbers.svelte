<script lang="ts">
	const output = [
		{ value: '133,143', unit: 'tonnes of fertilizer' },
		{ value: '108,171', unit: 'tonnes of sugar' },
		{ value: '36,000', unit: 'tonnes of bagasse pulp' },
		{ value: '23.5 million', unit: 'litres of ethanol' }
	];
</script>

<section class="on-dark bg-indigo" aria-labelledby="year-heading">
	<div class="wrap py-20 lg:py-32">
		<h2 id="year-heading" class="text-item">What we made in 2024–25</h2>
		<dl class="mt-8 lg:mt-10">
			{#each output as item (item.unit)}
				<div class="flex flex-wrap items-baseline gap-x-6 py-2 lg:py-1">
					<dt class="order-2 text-lead lg:text-item">{item.unit}</dt>
					<dd class="figure order-1 text-[clamp(min(3rem,14vw),10.5vw,12rem)] leading-[1.02]">
						{item.value}
					</dd>
				</div>
			{/each}
		</dl>
		<div class="mt-12 grid grid-cols-1 gap-8 text-lead lg:mt-16 lg:grid-cols-2 lg:gap-16">
			<p class="max-w-[50ch]">
				These four companies employ 1,215 people. There were no deaths at work, and all the
				electricity came from bagasse.
			</p>
			<p class="lg:justify-self-end">
				<a href="/sustainability" class="button button-light">Read the full figures</a>
			</p>
		</div>
	</div>
</section>
