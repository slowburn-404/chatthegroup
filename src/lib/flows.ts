export interface Flow {
	id: string;
	material: string;
	headline: string;
	body: string;
	fact: { value: string; label: string };
	/** Ground colour of the panel, taken from the material itself. */
	ground: string;
	dark: boolean;
	photo: { src: string; small?: string; width: number; height: number; alt: string };
	link: { label: string; href: string };
}

export const flows: Flow[] = [
	{
		id: 'bagasse',
		material: 'Bagasse',
		headline: 'The fibre runs every factory, then becomes paper',
		body: 'Bagasse is what is left of the stalk after crushing. We burn it to make steam and electricity for all four companies, and pulp it for paper and packaging.',
		fact: { value: '100%', label: 'of the electricity in four companies comes from bagasse' },
		ground: '#dcc48f',
		dark: false,
		photo: {
			src: '/images/paper-1280.webp',
			small: '/images/paper-720.webp',
			width: 1280,
			height: 754,
			alt: 'Cartons, paper reels, cups and plates made by Kibos Paper and Packaging'
		},
		link: { label: 'Kibos Paper and Packaging', href: '/companies#paper' }
	},
	{
		id: 'molasses',
		material: 'Molasses',
		headline: 'The syrup becomes ethanol',
		body: 'When no more sugar can be taken from the juice, a dark syrup remains. The distillery next to the mill turns it into ethanol.',
		fact: { value: '23.5 million litres', label: 'of ethanol made in 2024–25' },
		ground: '#3b1a10',
		dark: true,
		photo: {
			src: '/images/distillery.webp',
			width: 980,
			height: 525,
			alt: 'The distillery column and three large silver tanks'
		},
		link: { label: 'Kibos Distillers', href: '/companies#distillers' }
	},
	{
		id: 'press-mud',
		material: 'Press mud and ash',
		headline: 'The mud and ash go back to the soil',
		body: 'Press mud is filtered out of the cane juice. Ash comes from the boilers. Both are blended into fertilizer.',
		fact: { value: '133,143 tonnes', label: 'of fertilizer made in 2024–25' },
		ground: '#47453f',
		dark: true,
		photo: {
			src: '/images/fertilizer-1280.webp',
			small: '/images/fertilizer-720.webp',
			width: 1280,
			height: 860,
			alt: 'Bags of Grow Glow, Soil Supreme and Plant Power+ fertilizer on grass'
		},
		link: { label: 'Kibos Fertilizers', href: '/companies#fertilizers' }
	},
	{
		id: 'vinasse',
		material: 'Vinasse',
		headline: 'Even the distillery’s leftovers are used',
		body: 'Distilling ethanol leaves a brown liquid called vinasse. It joins the press mud and ash at the fertilizer plant.',
		fact: {
			value: 'Six',
			label: 'materials move between our companies instead of leaving as waste'
		},
		ground: '#7d3413',
		dark: true,
		photo: {
			src: '/images/planting-1280.webp',
			small: '/images/planting-720.webp',
			width: 1280,
			height: 830,
			alt: 'Red, orange and yellow bags of organic planting fertilizer'
		},
		link: { label: 'How the materials move', href: '/sustainability#materials' }
	}
];
