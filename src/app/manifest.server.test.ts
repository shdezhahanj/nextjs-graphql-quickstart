import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import manifest from './manifest';

describe('manifest', () => {
	const { icons = [] } = manifest();

	it('only references icons that exist in /public', () => {
		for (const icon of icons) {
			expect(
				existsSync(join(process.cwd(), 'public', icon.src)),
				icon.src,
			).toBe(true);
		}
	});

	it('declares icon sizes matching the file name', () => {
		for (const icon of icons) {
			expect(icon.src).toContain(String(icon.sizes).split('x')[0]);
		}
	});

	it('has a start_url and name', () => {
		const m = manifest();
		expect(m.start_url).toBe('/');
		expect(m.name).toBeTruthy();
	});
});
