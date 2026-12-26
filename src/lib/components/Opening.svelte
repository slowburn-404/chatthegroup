<section
	class="opening on-dark relative isolate flex flex-col justify-center"
	aria-labelledby="opening-heading"
>
	<picture>
		<source media="(max-width: 700px)" srcset="/images/plant-1400.webp" width="1400" height="788" />
		<img
			src="/images/plant-1400.webp"
			srcset="/images/plant-1400.webp 1400w, /images/plant-2400.webp 2400w"
			sizes="max(100vw, 178svh)"
			alt="The blue-roofed sugar mill and its neighbouring plants, with green cane fields and hills behind"
			width="2400"
			height="1350"
			fetchpriority="high"
			class="absolute inset-0 -z-1 h-full w-full object-cover object-[27%_100%] lg:object-[30%_100%]"
		/>
	</picture>

	<div class="wrap py-28">
		<h1 id="opening-heading" class="text-display">Every part of the cane gets used</h1>
		<p class="mt-4 max-w-[42ch] text-lead font-medium lg:mt-5">
			We make sugar in Kisumu, Kenya. What is left becomes power, paper, ethanol and fertilizer.
		</p>
		<a href="#materials" class="button button-light mt-6">See what it becomes</a>
	</div>
</section>

<style>
	.opening {
		min-height: clamp(36rem, 100svh, 60rem);
	}

	/* Darkens the photo so the white menu and text stay readable. */
	.opening::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: rgb(16 17 42 / 0.64);
	}

	h1 {
		max-width: 17ch;
	}

	@media (min-width: 64rem) {
		.opening {
			min-height: clamp(40rem, 100svh, 62vw);
		}

		/* Wide screens have room to leave the right side of the photo brighter, below the menu. */
		.opening::after {
			background:
				linear-gradient(rgb(16 17 42 / 0.6), transparent 34%),
				linear-gradient(90deg, rgb(16 17 42 / 0.68) 55%, rgb(16 17 42 / 0.15) 92%);
		}
	}
</style>
