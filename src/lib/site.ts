export const site = {
	name: 'Chatthe Group',
	tagline: 'Kenya’s Zero-Waste Powerhouse',
	email: 'support@chatthegroup.com',
	phone: '+254 57 202 8151',
	phoneHref: 'tel:+254572028151',
	postal: ['P. O. Box 3115', 'Kisumu 40100, Kenya'],
	place: 'Kibos, Kisumu County',
	mapHref: 'https://www.google.com/maps/search/?api=1&query=chatthe%20group'
};

export const navLinks = [
	{ label: 'Companies', href: '/companies' },
	{ label: 'Sustainability', href: '/sustainability' },
	{ label: 'About', href: '/about' },
	{ label: 'Community', href: '/community' },
	{ label: 'Contact', href: '/contact' }
] as const;

/** Addresses used by the previous WordPress site, so old links and search results keep working. */
export const oldPaths = new Map([
	['about', '/about'],
	['portfolio', '/community#gallery'],
	['contact', '/contact'],
	['services', '/companies'],
	['news', '/'],
	['csr', '/community'],
	['sustainability', '/sustainability']
]);
