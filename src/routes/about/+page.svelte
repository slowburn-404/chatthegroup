<script lang="ts">
	import Generations from '#lib/components/Generations.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { site } from '#lib/site.ts';

	const history = [
		{
			when: '1999',
			what: 'Kibos Sugar and Allied Industries is founded on 1 September.'
		},
		{
			when: '2007',
			what: 'The mill opens. It can crush 1,650 tonnes of cane a day and has a 3 MW power plant.'
		},
		{ when: '2014', what: 'Capacity grows to 3,500 tonnes a day, with 18 MW of power.' },
		{ when: '2016', what: 'The distillery opens and starts turning molasses into ethanol.' },
		{ when: '2017', what: 'The paper and packaging plant opens.' }
	];

	const leaders = [
		{ name: 'Sukhwinder Singh Chatthe', role: 'Executive Director and Chairman' },
		{ name: 'Raghbir Singh Chatthe', role: 'Managing Director' },
		{ name: 'Jaspreet Singh Chatthe', role: 'Technical Director' }
	];

	const values = [
		{
			word: 'Sugar',
			items: ['Sustainability', 'Unity', 'Growth', 'Accountability', 'Resourcefulness']
		},
		{
			word: 'Green',
			items: ['Governance', 'Responsibility', 'Excellence', 'Empowerment', 'New solutions']
		}
	];
</script>

<Seo
	title="About | {site.name}"
	description="The Chatthe family has grown cane in Kisumu County for over a century. Read how one mill became five companies."
/>

<section class="on-dark bg-indigo">
	<div class="wrap py-14 lg:pt-20 lg:pb-24">
		<h1 class="max-w-[18ch] text-display">A family of cane growers built a mill</h1>
		<p class="mt-7 max-w-[60ch] text-lead">
			The Chatthe family has farmed cane in Kibos and Miwani, Kisumu County, for over a century. We
			also moved cane for our neighbours. A mill of our own was the next step.
		</p>
	</div>
</section>

<section class="wrap py-20 lg:py-28" aria-labelledby="family-heading">
	<h2 id="family-heading" class="mb-10 text-title lg:mb-14">Our grandparents and parents</h2>
	<Generations />
</section>

<section aria-labelledby="history-heading">
	<img
		src="/images/mill-2000.webp"
		srcset="/images/mill-1000.webp 1000w, /images/mill-2000.webp 2000w"
		sizes="100vw"
		alt="The mill from the air, with cane stacked in the yard and trucks waiting at the gate"
		width="2000"
		height="1125"
		loading="lazy"
		class="aspect-[4/3] w-full object-cover object-[35%_100%] lg:aspect-[21/10]"
	/>
	<div
		class="wrap grid grid-cols-1 gap-10 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16 lg:py-28"
	>
		<h2 id="history-heading" class="text-title">From one mill to five companies</h2>
		<div>
			<ol class="grid grid-cols-1 gap-8">
				{#each history as event (event.when)}
					<li
						class="grid grid-cols-1 gap-x-8 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:items-baseline"
					>
						<span class="figure text-title text-indigo">{event.when}</span>
						<p class="text-lead">{event.what}</p>
					</li>
				{/each}
			</ol>
			<p class="mt-12 max-w-[58ch] text-lead">
				Since then we have modernised the mill, with cleaner boiler exhaust, bagasse dryers and
				automatic control. The aim is to cut steam use from 45% to 32% and save more bagasse for
				paper.
			</p>
		</div>
	</div>
</section>

<section class="bg-cane" aria-labelledby="land-heading">
	<div class="wrap py-20 lg:py-28">
		<h2 id="land-heading" class="max-w-[24ch] text-title">
			Cane comes from our estate and from farmers in four counties
		</h2>
		<div class="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:mt-14 lg:gap-16">
			<p class="text-lead">
				<span class="figure block text-display">4,000 acres</span>
				and more on our own estate.
			</p>
			<p class="text-lead">
				<span class="figure block text-display">57,451 ha</span>
				under cane in December 2022, across Kisumu, Kakamega, Kericho and Nandi.
			</p>
		</div>
	</div>
</section>

<section class="wrap py-20 lg:py-28" aria-labelledby="aim-heading">
	<h2 id="aim-heading" class="text-title">What we work towards</h2>
	<div class="mt-10 grid grid-cols-1 gap-12 lg:mt-14 lg:grid-cols-2 lg:gap-20">
		<div>
			<h3 class="text-item">Mission</h3>
			<p class="mt-3 text-lead">
				To become Kenya’s leading and globally competitive producer of high-quality sugar and allied
				products through innovation, sustainability, and excellence.
			</p>
		</div>
		<div>
			<h3 class="text-item">Vision</h3>
			<p class="mt-3 text-lead">
				To be Kenya’s trail-blazing innovative circular sugar industry, transforming waste into
				value through integrated turn-key industries, reducing carbon emissions, and championing
				sustainable environmental stewardship.
			</p>
		</div>
		{#each values as group (group.word)}
			<div>
				<h3 class="text-item">{group.word} values</h3>
				<ul class="mt-3 text-lead">
					{#each group.items as item (item)}
						<li class="py-0.5">{item}</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<section class="bg-cane-pale" aria-labelledby="leaders-heading">
	<div
		class="wrap grid grid-cols-1 gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16 lg:py-28"
	>
		<h2 id="leaders-heading" class="text-title">Who leads the group</h2>
		<div>
			<ul class="grid grid-cols-1 gap-7">
				{#each leaders as leader (leader.name)}
					<li>
						<p class="figure text-item">{leader.name}</p>
						<p class="mt-1 text-lead">{leader.role}</p>
					</li>
				{/each}
			</ul>
			<p class="mt-10 max-w-[56ch] text-lead">
				Each company has its own general manager and teams for operations, safety, quality, supply,
				finance, staff and sustainability.
			</p>
		</div>
	</div>
</section>
