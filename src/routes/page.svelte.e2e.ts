import { expect, test } from '@playwright/test';

const paths = ['/', '/companies', '/sustainability', '/about', '/community', '/contact'];

for (const path of paths) {
	test(`${path} has one main heading, a title and working links`, async ({ page, request }) => {
		await page.goto(path);
		await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
		await expect(page).toHaveTitle(/Chatthe Group/);

		const hrefs = await page
			.locator('a[href^="/"], a[href^="#"]')
			.evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
		for (const href of new Set(hrefs)) {
			const response = await request.get(href);
			expect(response.status(), href).toBe(200);
			const id = new URL(href).hash.slice(1);
			if (id) expect(await response.text(), href).toContain(`id="${id}"`);
		}
	});
}

test('every image loads', async ({ page }) => {
	for (const path of paths) {
		await page.goto(path);
		const sources = await page
			.locator('img')
			.evaluateAll((images) => images.map((image) => (image as HTMLImageElement).src));
		for (const source of new Set(sources)) {
			expect((await page.request.get(source)).status(), source).toBe(200);
		}
	}
});

test('old WordPress addresses lead to the new pages', async ({ page }) => {
	await page.goto('/index.php/csr/');
	await expect(page).toHaveURL(/\/community$/);
	await page.goto('/index.php/portfolio/');
	await expect(page).toHaveURL(/\/community#gallery$/);
	await page.goto('/index.php/constructor/');
	await expect(page).toHaveURL(/\/$/);
});

test('by-products can be picked with mouse and keyboard', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('tab', { name: 'Molasses' }).click();
	await expect(page.getByRole('heading', { name: 'The syrup becomes ethanol' })).toBeVisible();
	await page.keyboard.press('ArrowRight');
	await expect(page.getByRole('tab', { name: 'Press mud and ash' })).toBeFocused();
	await expect(page.getByRole('tabpanel', { name: 'Press mud and ash' })).toContainText(
		'133,143 tonnes'
	);
});

test('by-products move on by themselves until the visitor steps in', async ({ page }) => {
	test.setTimeout(60_000);
	await page.goto('/');
	const selected = page.getByRole('tab', { selected: true });
	await page.locator('#materials').scrollIntoViewIfNeeded();
	await page.getByRole('tablist').evaluate((tabs) => tabs.scrollIntoView({ block: 'center' }));
	await expect(selected).toHaveText('Bagasse');
	await expect(selected).toHaveText('Molasses', { timeout: 7_000 });
	await page.getByRole('button', { name: 'Pause the by-products' }).click();
	await page.waitForTimeout(5_000);
	await expect(selected).toHaveText('Molasses');
	await page.getByRole('button', { name: 'Play the by-products' }).click();
	await expect(selected).toHaveText('Press mud and ash', { timeout: 7_000 });
	await page.getByRole('tab', { name: 'Vinasse' }).click();
	await page.waitForTimeout(5_000);
	await expect(selected).toHaveText('Vinasse');
});

test('by-products stay still when the visitor prefers less motion', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/#materials');
	await expect(page.getByRole('button', { name: /the by-products/ })).toBeHidden();
	await page.waitForTimeout(5_000);
	await expect(page.getByRole('tab', { selected: true })).toHaveText('Bagasse');
});

test('choosing a plant moves the aerial photo and offers its details', async ({ page }) => {
	await page.goto('/');
	const photo = page.getByRole('img', { name: /from the air/ });
	await page.getByRole('button', { name: /Kibos Distillers/ }).click();
	await expect(photo).toHaveAttribute('style', /scale\(2\)/);
	await expect(page.getByRole('link', { name: 'More about Kibos Distillers' })).toBeVisible();
	await page.getByRole('button', { name: 'Show the whole site' }).click();
	await expect(photo).toHaveAttribute('style', /none/);
});

test('the phone menu opens, closes with Escape and closes after a link', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/');
	const link = page.getByRole('banner').getByRole('link', { name: 'About' });
	await page.getByText('Menu', { exact: true }).click();
	await expect(link).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(link).toBeHidden();
	await page.getByText('Menu', { exact: true }).click();
	await link.click();
	await expect(page).toHaveURL(/\/about$/);
	await expect(link).toBeHidden();
});

test('answers end up in the email draft', async ({ page }) => {
	await page.goto('/contact?topic=visit');
	await expect(page.getByRole('radio', { name: 'A school or university visit' })).toBeChecked();
	await page.getByText('Buying products', { exact: true }).click();
	await page.getByLabel('Your message').fill('Sugar & cartons, 50% each');
	await page.getByLabel('Your name').fill('Sam');

	const href = await page.getByRole('link', { name: 'Open in email app' }).getAttribute('href');
	const url = new URL(href!);
	expect(url.pathname).toBe('support@chatthegroup.com');
	expect(url.searchParams.get('subject')).toBe('Buying products from Sam');
	expect(url.searchParams.get('body')).toContain('Sugar & cartons, 50% each');
});
