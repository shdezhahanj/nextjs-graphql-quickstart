import { expect, test } from '@playwright/test';

test('/ serves English', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('lang', 'en');
	await expect(
		page.getByRole('heading', {
			level: 1,
			name: /Next\.js GraphQL Quickstart/,
		}),
	).toBeVisible();
});

test('/nl serves Dutch', async ({ page }) => {
	await page.goto('/nl');
	await expect(page.locator('html')).toHaveAttribute('lang', 'nl');
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	await expect(page.getByText('Bekijk op GitHub')).toBeVisible();
});

test('the language switch navigates to the other locale', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('combobox').selectOption('nl');
	await expect(page).toHaveURL(/\/nl$/);
	await expect(page.locator('html')).toHaveAttribute('lang', 'nl');
});
