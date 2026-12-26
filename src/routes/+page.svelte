<script lang="ts">
	import Farmers from '#lib/components/Farmers.svelte';
	import Generations from '#lib/components/Generations.svelte';
	import Materials from '#lib/components/Materials.svelte';
	import Opening from '#lib/components/Opening.svelte';
	import PlantMap from '#lib/components/PlantMap.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import YearInNumbers from '#lib/components/YearInNumbers.svelte';
	import { site } from '#lib/site.ts';
</script>

<Seo
	title="{site.name} | {site.tagline}"
	description="Sugar, power, paper, ethanol and fertilizer from one cane crop in Kisumu, Kenya. What one plant leaves behind, the next one uses."
/>

<Opening />
<Materials />
<PlantMap />
<YearInNumbers />

<section class="wrap py-20 lg:py-32" aria-labelledby="products-heading">
	<div class="grid items-end gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
		<img
			src="/images/sugar-1280.webp"
			srcset="/images/sugar-720.webp 720w, /images/sugar-1280.webp 1280w"
			sizes="(min-width: 1024px) 58vw, 100vw"
			alt="A basket of Star Sugar packs, from large sacks to small sachets"
			width="1280"
			height="1000"
			loading="lazy"
			class="w-full"
		/>
		<div>
			<h2 id="products-heading" class="text-title">Look for the star on the pack</h2>
			<p class="mt-6 text-lead">
				Star Sugar comes white or brown, from single sachets to sacks. You will also find the star
				on our spirits, sanitizer, paper, tableware and fertilizer.
			</p>
			<a href="/contact" class="button mt-8">Ask about buying</a>
		</div>
	</div>
</section>

<Farmers />

<section class="wrap py-20 lg:py-32" aria-labelledby="family-heading">
	<div class="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
		<h2 id="family-heading" class="text-title">Over a century of growing cane</h2>
		<div>
			<p class="text-lead">
				The Chatthe family grew cane in Kibos and Miwani for generations before opening a mill of
				its own in 2007.
			</p>
			<a href="/about" class="link mt-4 inline-block py-1 text-lead font-semibold">
				The family and the company
			</a>
		</div>
	</div>
	<Generations />
</section>

<section class="bg-cane-pale" aria-labelledby="community-heading">
	<div class="wrap grid gap-10 py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:py-28">
		<div class="flex flex-col items-start justify-center">
			<h2 id="community-heading" class="max-w-[18ch] text-title">
				School fees for more than twenty students
			</h2>
			<p class="mt-6 max-w-[48ch] text-lead">
				They come from the area where our cane is grown. Some went on to university, and some now
				work in the factory.
			</p>
			<a href="/community" class="link mt-6 inline-block py-1 text-lead font-semibold">
				Our work in the community
			</a>
		</div>
		<div class="grid gap-4 sm:grid-cols-2 lg:w-[24.375rem] lg:grid-cols-1">
			<img
				src="/images/school-fees-1.webp"
				alt="A student in a red skirt receives a school fees cheque"
				width="390"
				height="210"
				loading="lazy"
				class="w-full"
			/>
			<img
				src="/images/school-fees-11.webp"
				alt="A student in a green shirt receives a school fees cheque"
				width="390"
				height="210"
				loading="lazy"
				class="w-full"
			/>
		</div>
	</div>
</section>

<section class="on-dark relative isolate" aria-labelledby="talk-heading">
	<img
		src="/images/fields-2000.webp"
		srcset="/images/fields-1000.webp 1000w, /images/fields-2000.webp 2000w"
		sizes="100vw"
		alt=""
		width="2000"
		height="1125"
		loading="lazy"
		class="absolute inset-0 -z-1 size-full object-cover"
	/>
	<div class="flex min-h-[34rem] items-end lg:min-h-[44rem]">
		<div class="w-full bg-indigo px-[clamp(1.25rem,4vw,4rem)] py-10 md:w-auto lg:py-14">
			<h2 id="talk-heading" class="max-w-[14ch] text-title">Buy, supply or visit</h2>
			<a href="/contact" class="button button-light mt-8">Contact us</a>
		</div>
	</div>
</section>
