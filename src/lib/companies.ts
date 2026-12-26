export interface Company {
	id: string;
	code: string;
	name: string;
	tagline?: string;
	/** One line for lists. */
	makes: string;
	about: string;
	facts: { label: string; value: string }[];
	products: string[];
	logo: { src: string; width: number; height: number };
	photo: { src: string; small?: string; width: number; height: number; alt: string };
	website?: string;
	report?: string;
	/** Where the plant stands in /images/aerial, in percent of width and height. */
	spot: { x: number; y: number };
}

const reports = 'https://chatthegroup.com/wp-content/uploads/2026/05';

export const companies: Company[] = [
	{
		id: 'sugar',
		code: 'KSAIL',
		name: 'Kibos Sugar and Allied Industries',
		tagline: 'Pure sweetness. Proudly Kenyan.',
		makes: 'White and brown sugar, and power for four companies',
		about:
			'The mill where everything starts. It crushes cane from our own estate and from out-growers in four counties, and sells the sugar as Star Sugar.',
		facts: [
			{ label: 'Mill commissioned', value: '2007' },
			{ label: 'Power plant', value: '18 MW' },
			{ label: 'Sugar made in 2024–25', value: '108,171 tonnes' },
			{ label: 'People', value: '585' }
		],
		products: ['White sugar', 'Brown sugar'],
		logo: { src: '/images/logo-ksail.webp', width: 306, height: 400 },
		photo: {
			src: '/images/sugar-1280.webp',
			small: '/images/sugar-720.webp',
			width: 1280,
			height: 1000,
			alt: 'A basket of Star Sugar packs, from large sacks to small sachets'
		},
		website: 'https://www.kibossugar.co.ke/',
		report: `${reports}/KibosSugar_SR.pdf`,
		spot: { x: 56, y: 65 }
	},
	{
		id: 'distillers',
		code: 'KDL',
		name: 'Kibos Distillers',
		tagline: 'Pure spirit. Perfected.',
		makes: 'Ethanol from the mill’s molasses',
		about:
			'Molasses is the dark syrup left when sugar has been taken out. The distillery ferments it and sells the ethanol under the Star Spirit name.',
		facts: [
			{ label: 'Commissioned', value: 'August 2016' },
			{ label: 'Ethanol made in 2024–25', value: '23,492,951 litres' },
			{ label: 'People', value: '74' }
		],
		products: [
			'Extra neutral alcohol',
			'Rectified spirit',
			'Technical alcohol',
			'Methylated spirit',
			'Eco Fuel',
			'Star Sanitizer',
			'Carbon dioxide'
		],
		logo: { src: '/images/logo-kdl.webp', width: 400, height: 174 },
		photo: {
			src: '/images/ethanol-1280.webp',
			small: '/images/ethanol-720.webp',
			width: 1280,
			height: 757,
			alt: 'Star Spirit canisters of methylated spirit, technical alcohol, Eco Fuel and extra neutral alcohol'
		},
		website: 'https://kibosdistillers.com/',
		report: `${reports}/KibosDistillers_SR.pdf`,
		spot: { x: 20, y: 46 }
	},
	{
		id: 'paper',
		code: 'KPPL',
		name: 'Kibos Paper and Packaging',
		makes: 'Paper, tableware, cartons and bags',
		about:
			'Bagasse is the fibre left after the cane is crushed. Here it is pulped and turned into paper and packaging, including the bags for our sugar and fertilizer.',
		facts: [
			{ label: 'Commissioned', value: 'July 2017' },
			{ label: 'Bagasse pulp made in 2024–25', value: '36,000 tonnes' },
			{ label: 'People', value: '441' }
		],
		products: ['Pulp', 'Paper', 'Tableware', 'Cartons', 'Paper bags', 'Polyethylene bags'],
		logo: { src: '/images/logo-kppl.webp', width: 400, height: 234 },
		photo: {
			src: '/images/paper-1280.webp',
			small: '/images/paper-720.webp',
			width: 1280,
			height: 754,
			alt: 'Cartons, paper reels, corrugated rolls, cups and plates'
		},
		report: `${reports}/KibosPaper_SR.pdf`,
		spot: { x: 33, y: 50 }
	},
	{
		id: 'fertilizers',
		code: 'KFL',
		name: 'Kibos Fertilizers',
		tagline: 'Grow more. Naturally.',
		makes: 'Fertilizer from press mud, ash and vinasse',
		about:
			'What the mill and distillery have left goes back to the soil. Press mud, boiler ash and vinasse are blended into Star Fertilizer.',
		facts: [
			{ label: 'Fertilizer made in 2024–25', value: '133,143 tonnes' },
			{ label: 'People', value: '115' }
		],
		products: [
			'Grow Glow, for topdressing',
			'Soil Supreme, a soil conditioner',
			'Plant Power+, for planting',
			'Organic planting fertilizer'
		],
		logo: { src: '/images/logo-kfl.webp', width: 400, height: 112 },
		photo: {
			src: '/images/fertilizer-1280.webp',
			small: '/images/fertilizer-720.webp',
			width: 1280,
			height: 860,
			alt: 'Blue, green and orange bags of Grow Glow, Soil Supreme and Plant Power+ fertilizer'
		},
		report: `${reports}/KibosFertilizers_SR.pdf`,
		spot: { x: 50, y: 31 }
	},
	{
		id: 'refinery',
		code: 'KSR',
		name: 'Kibos Sugar Refineries',
		tagline: 'Precision refining. Pure results.',
		makes: 'Refined sugar for industry',
		about:
			'The only sugar refinery in East and Central Africa with the capacity to produce 150,000 tonnes of industrial sugar a year.',
		facts: [
			{ label: 'Yearly capacity', value: '150,000 tonnes' },
			{ label: 'Also known as', value: 'Mombasa Sugar Refinery' }
		],
		products: ['Industrial sugar'],
		logo: { src: '/images/logo-ksr.webp', width: 400, height: 144 },
		photo: {
			src: '/images/refinery.webp',
			width: 1000,
			height: 495,
			alt: 'The tall blue refinery building with steam pipes along its front'
		},
		spot: { x: 79, y: 70 }
	}
];
