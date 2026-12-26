<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { companies } from '#lib/companies.ts';
	import { footprints, materials, performance, reportColumns, reportYear } from '#lib/report.ts';
	import { site } from '#lib/site.ts';

	const reports = companies.filter((company) => company.report);
</script>

<Seo
	title="Sustainability | {site.name}"
	description="How by-products move between the Chatthe Group companies, with energy, water, emissions and safety figures for {reportYear}."
/>

<section class="bg-cane">
	<div class="wrap py-14 lg:py-24">
		<h1 class="max-w-[17ch] text-display">Four companies run on cane fibre</h1>
		<p class="mt-7 max-w-[56ch] text-lead">
			All their electricity comes from bagasse, and they share water and materials. These are the
			results for {reportYear}, taken from each company’s sustainability report.
		</p>
	</div>
</section>

<section id="materials" class="wrap py-20 lg:py-28" aria-labelledby="materials-heading">
	<h2 id="materials-heading" class="text-title">Where each material goes</h2>
	<ul class="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2 lg:mt-14">
		{#each materials as item (item.material + item.to)}
			<li>
				<h3 class="text-item">{item.material}</h3>
				<p class="mt-2 text-lead">
					From the {item.from.toLowerCase()} to {item.to === 'All four companies'
						? 'all four companies'
						: `the ${item.to.toLowerCase()}`}. Used for {item.becomes.toLowerCase()}.
				</p>
			</li>
		{/each}
	</ul>
</section>

<section class="on-dark bg-indigo" aria-labelledby="performance-heading">
	<div class="wrap py-20 lg:py-28">
		<h2 id="performance-heading" class="text-title">The year, company by company</h2>

		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<div
			class="mt-10 hidden overflow-x-auto md:block lg:mt-14"
			role="region"
			aria-labelledby="performance-heading"
			tabindex="0"
		>
			<table class="w-full min-w-[52rem] text-left text-lg">
				<thead>
					<tr>
						<td></td>
						{#each reportColumns as column (column)}
							<th scope="col" class="figure pb-4 pl-6 text-item">{column}</th>
						{/each}
					</tr>
				</thead>
				<tbody>
					{#each performance as row (row.label)}
						<tr class="odd:bg-white/8">
							<th scope="row" class="py-3.5 pl-4 font-medium">{row.label}</th>
							{#each row.values as value, index (index)}
								<td class="py-3.5 pr-4 pl-6 tabular-nums">{value}</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<div class="mt-10 grid grid-cols-1 gap-12 md:hidden">
			{#each reportColumns as column, index (column)}
				<div>
					<h3 class="text-item">{column}</h3>
					<dl class="mt-3">
						{#each performance as row (row.label)}
							<div class="flex flex-wrap justify-between gap-x-5 px-3 py-2.5 odd:bg-white/8">
								<dt>{row.label}</dt>
								<dd class="text-right font-semibold tabular-nums">{row.values[index]}</dd>
							</div>
						{/each}
					</dl>
				</div>
			{/each}
		</div>

		<p class="mt-8 max-w-[75ch]">
			Scope 1 figures cannot be compared directly. Each company counts different sources: for
			example, the sugar mill counts only its own vehicles, while the distillery counts gases from
			burning bagasse.
		</p>
	</div>
</section>

<section class="wrap py-20 lg:py-28" aria-labelledby="footprint-heading">
	<h2 id="footprint-heading" class="max-w-[20ch] text-title">
		Long-distance transport is the biggest impact
	</h2>
	<p class="mt-6 max-w-[62ch] text-lead">
		All four companies studied their products from the raw material to the factory gate, following
		ISO 14040 and 14044. The studies point to long-distance transport of raw materials, not the
		factories, as the largest impact. For sugar, diesel transport is about 95% of the fossil carbon
		footprint.
	</p>
	<dl class="mt-12 grid gap-10 md:grid-cols-3 lg:mt-16">
		{#each footprints as item (item.product)}
			<div class="flex flex-col">
				<dt class="text-lead font-semibold">{item.product}</dt>
				<dd class="mt-1">
					<span class="figure block text-title text-indigo">{item.value}</span>
					<span class="text-lead">{item.unit}</span>
				</dd>
			</div>
		{/each}
	</dl>
	<p class="mt-10 max-w-[62ch] text-lead">
		For packaging, our recycled plastic bags have about a tenth of the footprint of bags made from
		new plastic.
	</p>
</section>

<section class="bg-cane-pale" aria-labelledby="care-heading">
	<div
		class="wrap grid gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20 lg:py-28"
	>
		<h2 id="care-heading" class="text-title">Water, licences and people</h2>
		<div class="grid gap-9">
			<div>
				<h3 class="text-item">Water</h3>
				<p class="mt-2 text-lead">
					The paper plant reuses its water in a closed loop and discharges none. We test river water
					above and below the factory, and our waste water before and after treatment.
				</p>
			</div>
			<div>
				<h3 class="text-item">Licences</h3>
				<p class="mt-2 text-lead">
					Our companies hold NEMA licences. An environmental audit is carried out every year and
					sent to NEMA.
				</p>
			</div>
			<div>
				<h3 class="text-item">Working conditions</h3>
				<p class="mt-2 text-lead">
					Child labour and forced labour are prohibited at every company. Workers can report a
					problem in confidence and are protected from reprisal.
				</p>
			</div>
		</div>
	</div>
</section>

<section class="wrap py-20 lg:py-28" aria-labelledby="reports-heading">
	<h2 id="reports-heading" class="text-title">Read the reports</h2>
	<p class="mt-5 max-w-[56ch] text-lead">
		Each report follows the GRI 2021 standards. The files are large, about 28 to 48 MB.
	</p>
	<ul class="mt-9 grid justify-items-start gap-2">
		{#each reports as company (company.id)}
			<li>
				<a href={company.report} class="figure link inline-block py-2 text-item text-indigo">
					{company.name} (PDF)
				</a>
			</li>
		{/each}
	</ul>
</section>
