<script lang="ts">
	import { page } from '$app/state';
	import Seo from '#lib/components/Seo.svelte';
	import { topics, writeEmail } from '#lib/enquiry.ts';
	import { site } from '#lib/site.ts';

	let topic = $derived(
		page.url.searchParams.get('topic') === 'visit' ? 'A school or university visit' : ''
	);
	let message = $state('');
	let name = $state('');
	let copyStatus = $state('');

	const email = $derived(writeEmail({ topic, message, name }));

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(email.body);
			copyStatus = `Copied. Paste it into an email to ${site.email}.`;
		} catch {
			copyStatus = 'Your browser blocked copying. Select the text above and copy it.';
		}
	}
</script>

<Seo
	title="Contact | {site.name}"
	description="Email, phone and postal address for the Chatthe Group in Kibos, Kisumu County, Kenya."
/>

<section
	class="wrap grid gap-10 py-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16 lg:py-20"
>
	<h1 class="text-display">Talk to us in Kisumu</h1>
	<address class="grid content-end justify-items-start gap-1 text-lead not-italic">
		<a href="mailto:{site.email}" class="link py-1 font-semibold wrap-anywhere">{site.email}</a>
		<a href={site.phoneHref} class="link py-1 font-semibold">{site.phone}</a>
		<span class="mt-3">{site.postal.join(', ')}</span>
		<span>
			{site.place}.
			<a href={site.mapHref} class="link inline-block py-1">Open the map</a>
		</span>
	</address>
</section>

<section class="on-dark bg-indigo" aria-labelledby="write-heading">
	<div class="wrap py-16 lg:py-24">
		<h2 id="write-heading" class="text-title">Write your email here</h2>

		<div class="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-2 lg:gap-20">
			<form class="grid min-w-0 content-start gap-9" onsubmit={(event) => event.preventDefault()}>
				<fieldset class="min-w-0">
					<legend class="text-lead font-semibold">What is it about?</legend>
					<div class="mt-4 flex flex-wrap gap-2.5">
						{#each topics as item (item.label)}
							<label class="choice">
								<input
									type="radio"
									class="sr-only"
									name="topic"
									value={item.label}
									bind:group={topic}
								/>
								{item.label}
							</label>
						{/each}
					</div>
				</fieldset>
				<label class="grid gap-3">
					<span class="text-lead font-semibold">Your message</span>
					<textarea rows="5" class="field" bind:value={message}></textarea>
				</label>
				<label class="grid gap-3">
					<span class="text-lead font-semibold">Your name</span>
					<input type="text" class="field" autocomplete="name" bind:value={name} />
				</label>
			</form>

			<div class="draft min-w-0 bg-white p-6 text-ink sm:p-9 lg:self-start">
				<h3 class="text-item">Your email</h3>
				<p class="mt-4 wrap-anywhere text-ink-soft">To {site.email}</p>
				<p class="wrap-anywhere text-ink-soft">Subject: {email.subject}</p>
				<p class="mt-6 min-h-40 text-lead wrap-anywhere whitespace-pre-line">{email.body}</p>
				<div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
					<a href={email.href} class="button">Open in email app</a>
					<button type="button" onclick={copyEmail} class="link cursor-pointer py-2 font-semibold">
						Copy the text
					</button>
				</div>
				<p class="mt-4 text-ink-soft" role="status">
					{copyStatus || 'Nothing is sent until you send it from your email.'}
				</p>
			</div>
		</div>
	</div>
</section>

<style>
	.draft {
		--ring: var(--color-ink);
	}

	.choice {
		position: relative;
		display: inline-flex;
		min-height: 3rem;
		align-items: center;
		background: rgb(255 255 255 / 0.15);
		padding: 0.5rem 1.125rem;
		font-size: 1.0625rem;
		font-weight: 500;
		cursor: pointer;
	}

	.choice:hover {
		background: rgb(255 255 255 / 0.27);
	}

	.choice:has(:checked) {
		background: var(--color-cane);
		color: var(--color-ink);
	}

	.choice:has(:focus-visible) {
		outline: 3px solid var(--ring);
		outline-offset: 3px;
	}

	.field {
		width: 100%;
		border: 1px solid rgb(255 255 255 / 0.6);
		background: transparent;
		padding: 0.8rem 1rem;
		color: #fff;
		font-size: 1.125rem;
	}

	.field:focus {
		border-color: #fff;
		outline: 2px solid #fff;
		outline-offset: 0;
		box-shadow: none;
	}

	@media (forced-colors: active) {
		.choice {
			border: 1px solid;
		}

		.choice:has(:checked) {
			border-width: 4px;
		}
	}
</style>
