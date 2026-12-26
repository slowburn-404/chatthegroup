import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { oldPaths } from '#lib/site.ts';

/** Sends /index.php/<page>/ addresses from the previous WordPress site to their new pages. */
export const handle: Handle = async ({ event, resolve }) => {
	const old = event.url.pathname.match(/^\/index\.php(?:\/([^/]*))?/);
	if (old) redirect(301, oldPaths.get(old[1]) ?? '/');
	return resolve(event);
};
