<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { companies } from '#lib/companies.ts';
	import { site } from '#lib/site.ts';
</script>

<Seo
	title="Companies | {site.name}"
	description="Kibos Sugar, Kibos Distillers, Kibos Paper and Packaging, Kibos Fertilizers and Kibos Sugar Refineries: what each one makes and how to reach it."
/>

<section class="on-dark bg-indigo">
	<div class="wrap py-14 lg:py-20">
		<h1 class="max-w-[16ch] text-display">Five companies, one cane crop</h1>
		<nav aria-label="Companies on this page" class="mt-8 lg:mt-12">
			<ul class="flex flex-wrap gap-x-8 gap-y-1 text-lead">
				{#each companies as company (company.id)}
					<li><a href="#{company.id}" class="link inline-block py-1.5">{company.name}</a></li>
				{/each}
			</ul>
		</nav>
	</div>
</section>

{#each companies as company, index (company.id)}
	<section
		id={company.id}
		class={index % 2 ? 'bg-cane-pale' : 'bg-white'}
		aria-labelledby="{company.id}-heading"
	>
		<div class="wrap py-16 lg:py-28">
			<div class="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
				<h2 id="{company.id}-heading" class="max-w-[16ch] text-title">{company.name}</h2>
				<img
					src={company.logo.src}
					alt="{company.code} logo"
					width={company.logo.width}
					height={company.logo.height}
					loading="lazy"
					class="max-h-20 w-auto max-w-[min(11rem,100%)] object-contain lg:max-h-28 lg:max-w-56"
				/>
			</div>

			<div
				class="mt-8 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16"
			>
				<img
					src={company.photo.src}
					srcset={company.photo.small
						? `${company.photo.small} 720w, ${company.photo.src} ${company.photo.width}w`
						: undefined}
					sizes="(min-width: 1024px) 55vw, 100vw"
					alt={company.photo.alt}
					width={company.photo.width}
					height={company.photo.height}
					loading="lazy"
					class="w-full lg:sticky lg:top-8 lg:self-start"
				/>
				<div>
					{#if company.tagline}
						<p class="figure mb-5 text-item text-indigo">{company.tagline}</p>
					{/if}
					<p class="text-lead">{company.about}</p>

					<dl class="mt-8 grid grid-cols-1 gap-3">
						{#each company.facts as fact (fact.label)}
							<div class="flex flex-wrap items-baseline justify-between gap-x-6">
								<dt>{fact.label}</dt>
								<dd class="text-lg font-semibold">{fact.value}</dd>
							</div>
						{/each}
					</dl>

					<h3 class="mt-9 text-xl">Products</h3>
					<p class="mt-2 text-lg">{company.products.join('. ')}.</p>

					<div class="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
						{#if company.website}
							<a href={company.website} class="button">Visit the {company.code} website</a>
						{:else}
							<a href="/contact" class="button">Contact us about {company.code}</a>
						{/if}
						{#if company.report}
							<a href={company.report} class="link py-1">Sustainability report (PDF)</a>
						{/if}
					</div>
				</div>
			</div>
		</div>
	</section>
{/each}
