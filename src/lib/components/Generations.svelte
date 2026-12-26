<script lang="ts">
	import { generations } from '#lib/people.ts';
</script>

<ul
	class="grid grid-cols-[repeat(auto-fit,minmax(min(8rem,100%),1fr))] gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6"
>
	{#each generations as person (person.who)}
		<li>
			<img
				src={person.photo}
				alt="Portrait of {person.who.toLowerCase().replace('our', 'the Chatthe family’s')}"
				width="356"
				height="447"
				loading="lazy"
				class="aspect-[4/5] w-full object-cover object-top"
			/>
			<p class="mt-3 text-lg font-medium">{person.who}</p>
		</li>
	{/each}
</ul>
