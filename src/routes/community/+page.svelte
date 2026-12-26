<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { site } from '#lib/site.ts';

	const photos = Array.from({ length: 12 }, (_, index) => `/images/school-fees-${index + 1}.webp`);
</script>

<Seo
	title="Community | {site.name}"
	description="Scholarships, factory visits and donations in the four counties where the Chatthe Group buys its cane."
/>

<section class="bg-cane">
	<div class="wrap py-14 lg:py-24">
		<h1 class="max-w-[16ch] text-display">We pay school fees where cane is grown</h1>
		<p class="mt-7 max-w-[56ch] text-lead">
			More than twenty students from the area where our cane is grown have had full scholarships.
			Some went to university, and some now work in our factory.
		</p>
	</div>
</section>

<section id="gallery" class="wrap py-20 lg:py-28" aria-labelledby="gallery-heading">
	<h2 id="gallery-heading" class="text-title">Students receiving their fees</h2>
	<ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 xl:grid-cols-4">
		{#each photos as photo, index (photo)}
			<li>
				<img
					src={photo}
					alt="A student receives a school fees cheque, photo {index + 1} of {photos.length}"
					width="390"
					height="210"
					loading="lazy"
					class="w-full"
				/>
			</li>
		{/each}
	</ul>
</section>

<section class="on-dark bg-indigo" aria-labelledby="visit-heading">
	<div class="wrap grid gap-8 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
		<h2 id="visit-heading" class="text-title">Bring your class to the factory</h2>
		<div>
			<p class="text-lead">
				Schools, colleges and universities can tour the plant and see how cane becomes sugar.
			</p>
			<a href="/contact?topic=visit" class="button button-light mt-8">Arrange a visit</a>
		</div>
	</div>
</section>

<section class="wrap py-20 lg:py-28" aria-labelledby="giving-heading">
	<h2 id="giving-heading" class="text-title">What we give</h2>
	<div class="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2 lg:mt-14">
		<div>
			<h3 class="text-item">Buildings</h3>
			<p class="mt-2 text-lead">Materials for schools, churches and health centres.</p>
		</div>
		<div>
			<h3 class="text-item">Learning</h3>
			<p class="mt-2 text-lead">
				Books and learning materials, and gifts for teachers and students after good exam results.
			</p>
		</div>
		<div>
			<h3 class="text-item">Homes</h3>
			<p class="mt-2 text-lead">
				Bedding, kitchen utensils and equipment for disabled people, given during holidays and
				festivals.
			</p>
		</div>
		<div>
			<h3 class="text-item">Fundraising</h3>
			<p class="mt-2 text-lead">
				Help for schools, orphanages and colleges in Kisumu, Nandi, Kericho and Kakamega.
			</p>
		</div>
	</div>
</section>

<section class="bg-cane-pale" aria-labelledby="flood-heading">
	<div class="wrap flex flex-col gap-10 py-20 md:flex-row md:items-center lg:gap-16 lg:py-28">
		<img
			src="/images/flood-donation.webp"
			alt="A woman is interviewed in front of stacked bales of donated goods"
			width="320"
			height="240"
			loading="lazy"
			class="w-full max-w-[26rem] md:w-[24rem]"
		/>
		<div>
			<h2 id="flood-heading" class="max-w-[16ch] text-title">Help after the Kisumu floods</h2>
			<p class="mt-5 max-w-[46ch] text-lead">
				We gave goods worth 0.5 million shillings to people affected by the floods.
			</p>
		</div>
	</div>
</section>
