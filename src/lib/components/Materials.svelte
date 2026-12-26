<script lang="ts">
	import { fade } from 'svelte/transition';
	import { flows } from '#lib/flows.ts';

	let current = $state(0);
	const flow = $derived(flows[current]);
	const tabs: HTMLButtonElement[] = $state([]);

	/** Turned off for good once the visitor picks a by-product or presses Pause. */
	let playing = $state(true);
	let onScreen = $state(false);
	let hovered = $state(false);
	let focused = $state(false);
	const running = $derived(playing && onScreen && !hovered && !focused);

	function pick(index: number) {
		current = index;
		playing = false;
	}

	/** The bar in the selected tab is the timer: when it is full, the next one opens. */
	function showNext() {
		if (playing) current = (current + 1) % flows.length;
	}

	/** Only counts while the section crosses the middle of the screen. */
	function watchPosition(section: HTMLElement) {
		const observer = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting), {
			rootMargin: '-45% 0px -45% 0px'
		});
		observer.observe(section);
		return () => observer.disconnect();
	}

	function moveWithKeys(event: KeyboardEvent) {
		const last = flows.length - 1;
		const next = {
			ArrowRight: current === last ? 0 : current + 1,
			ArrowLeft: current === 0 ? last : current - 1,
			Home: 0,
			End: last
		}[event.key];
		if (next === undefined) return;
		event.preventDefault();
		pick(next);
		tabs[next]?.focus();
	}
</script>

<section
	id="materials"
	class={['ground', flow.dark && 'on-dark']}
	style:background-color={flow.ground}
	aria-labelledby="materials-heading"
	{@attach watchPosition}
>
	<div class="wrap py-16 lg:py-24">
		<h2 id="materials-heading" class="max-w-[36ch] text-item">
			The mill takes the sugar. Pick what is left and see where it goes.
		</h2>

		<div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
			<div
				role="tablist"
				aria-label="By-products"
				tabindex="-1"
				class="flex flex-wrap gap-2"
				onkeydown={moveWithKeys}
				onfocusin={() => (focused = true)}
				onfocusout={() => (focused = false)}
			>
				{#each flows as item, index (item.id)}
					<button
						bind:this={tabs[index]}
						type="button"
						role="tab"
						id="tab-{item.id}"
						aria-selected={index === current}
						aria-controls="panel-{item.id}"
						tabindex={index === current ? 0 : -1}
						class="tab"
						onclick={() => pick(index)}
					>
						<span class="swatch" style:background-color={item.ground}></span>
						{item.material}
						{#if playing && index === current}
							<span class="track" out:fade={{ duration: 350 }}>
								<span class={['timer', running && 'running']} onanimationend={showNext}></span>
							</span>
						{/if}
					</button>
				{/each}
			</div>
			<button
				type="button"
				class="link min-h-11 cursor-pointer px-1 font-semibold motion-reduce:hidden"
				aria-label={playing ? 'Pause the by-products' : 'Play the by-products'}
				onclick={() => (playing = !playing)}
			>
				{playing ? 'Pause' : 'Play'}
			</button>
		</div>

		<div
			class="mt-12 grid grid-cols-1 lg:mt-16"
			role="presentation"
			onpointerenter={(event) => (hovered = event.pointerType === 'mouse')}
			onpointerleave={() => (hovered = false)}
			onfocusin={() => (focused = true)}
			onfocusout={() => (focused = false)}
		>
			{#each flows as item, index (item.id)}
				<div
					id="panel-{item.id}"
					role="tabpanel"
					aria-labelledby="tab-{item.id}"
					class={[
						'panel grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16',
						index === current && 'current'
					]}
				>
					<div class="words flex flex-col lg:min-h-[34rem]">
						<h3 class="text-title">{item.headline}</h3>
						<p class="mt-6 max-w-[46ch] text-lead">{item.body}</p>
						<div class="mt-10 lg:mt-auto lg:pt-10">
							<p>
								<span class="figure block text-title">{item.fact.value}</span>
								<span class="mt-1 block text-lead">{item.fact.label}</span>
							</p>
							<a href={item.link.href} class="link mt-6 inline-block py-1 text-lead font-semibold">
								{item.link.label}
							</a>
						</div>
					</div>
					<img
						src={item.photo.src}
						srcset={item.photo.small
							? `${item.photo.small} 720w, ${item.photo.src} ${item.photo.width}w`
							: undefined}
						sizes="(min-width: 1024px) 50vw, 100vw"
						alt={item.photo.alt}
						width={item.photo.width}
						height={item.photo.height}
						loading="lazy"
						class="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full lg:max-h-[42rem]"
					/>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	/* The panels share one cell, so the page below never jumps when they change. */
	.panel {
		grid-area: 1 / 1;
		visibility: hidden;
		pointer-events: none;
	}

	.panel.current {
		visibility: visible;
		pointer-events: auto;
	}

	.panel img,
	.words > * {
		opacity: 0;
	}

	.current img,
	.current .words > * {
		opacity: 1;
	}

	.track {
		position: absolute;
		inset: auto 0 0;
		height: 4px;
		overflow: hidden;
	}

	/* A soft tip slides across. A hard edge this slow would visibly step from pixel to pixel. */
	.timer {
		--tip: 1.5rem;
		position: absolute;
		inset: 0 auto 0 0;
		width: calc(100% + var(--tip));
		background: linear-gradient(to right, var(--color-leaf) calc(100% - var(--tip)), transparent);
		will-change: transform;
		animation: fill 4s linear paused both;
	}

	.timer.running {
		animation-play-state: running;
	}

	@keyframes fill {
		from {
			transform: translate3d(-100%, 0, 0);
		}
	}

	.tab {
		position: relative;
		display: inline-flex;
		min-height: 3.25rem;
		align-items: center;
		gap: 0.7rem;
		padding: 0.5rem min(1.25rem, 6vw) 0.5rem min(0.75rem, 3vw);
		background: rgb(255 255 255 / 0.28);
		font-size: 1.125rem;
		font-weight: 600;
		text-align: left;
		cursor: pointer;
	}

	.on-dark .tab {
		background: rgb(255 255 255 / 0.14);
	}

	.tab:hover {
		background: rgb(255 255 255 / 0.5);
	}

	.on-dark .tab:hover {
		background: rgb(255 255 255 / 0.26);
	}

	.tab[aria-selected='true'] {
		background: #fff;
		color: var(--color-ink);
	}

	.swatch {
		width: 1.75rem;
		height: 1.75rem;
		flex: none;
		box-shadow: 0 0 0 1px rgb(255 255 255 / 0.55);
	}

	/* The old words leave first, the photos dissolve into each other, then the new words rise in. */
	@media (prefers-reduced-motion: no-preference) {
		.ground {
			transition:
				background-color 500ms ease-in-out,
				color 350ms ease-in-out 80ms;
		}

		.tab {
			transition:
				background-color 350ms ease-in-out,
				color 350ms ease-in-out;
		}

		.panel {
			transition: visibility 0s 500ms;
		}

		.panel.current {
			transition-delay: 0s;
		}

		.panel img {
			transform: scale(1.04);
			transition:
				opacity 500ms ease-in-out,
				transform 0s 500ms;
		}

		.current img {
			transform: none;
			transition:
				opacity 500ms ease-in-out,
				transform 900ms cubic-bezier(0.2, 0.7, 0.2, 1);
		}

		.words > * {
			transform: translateY(1.25rem);
			transition:
				opacity 140ms ease-in,
				transform 0s 140ms;
		}

		.current .words > * {
			transform: none;
			transition:
				opacity 350ms ease-out 120ms,
				transform 500ms cubic-bezier(0.2, 0.7, 0.2, 1) 120ms;
		}

		.current .words > :nth-child(2) {
			transition-delay: 170ms;
		}

		.current .words > :nth-child(3) {
			transition-delay: 220ms;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.timer {
			display: none;
		}
	}

	@media (forced-colors: active) {
		.tab {
			border: 1px solid;
		}

		.tab[aria-selected='true'] {
			border-width: 4px;
		}
	}
</style>
