import { afterEach, describe, expect, it } from 'vitest';
import { changeTheme } from './helper';

describe('changeTheme', () => {
	afterEach(() => {
		document.documentElement.removeAttribute('data-theme');
	});

	it('sets data-theme on the html element', () => {
		changeTheme('dark');
		expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
	});

	it('overwrites a previous theme', () => {
		changeTheme('dark');
		changeTheme('light');
		expect(document.documentElement).toHaveAttribute('data-theme', 'light');
	});
});
