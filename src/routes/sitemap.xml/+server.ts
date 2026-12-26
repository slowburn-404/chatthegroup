import { navLinks } from '#lib/site.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
	const urls = ['/', ...navLinks.map((link) => link.href)]
		.map((path) => `<url><loc>${url.origin}${path}</loc></url>`)
		.join('');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
		{ headers: { 'content-type': 'application/xml' } }
	);
};
