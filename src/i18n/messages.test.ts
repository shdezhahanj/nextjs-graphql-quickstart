import { describe, expect, it } from 'vitest';
import en from '../../messages/en.json';
import nl from '../../messages/nl.json';

const flatten = (obj: Record<string, unknown>, prefix = ''): string[] =>
	Object.entries(obj).flatMap(([key, value]) =>
		value && typeof value === 'object'
			? flatten(value as Record<string, unknown>, `${prefix}${key}.`)
			: [`${prefix}${key}`],
	);

describe('messages', () => {
	it('en and nl define exactly the same keys', () => {
		expect(flatten(nl).sort()).toEqual(flatten(en).sort());
	});

	it('has no empty strings', () => {
		const empty = (obj: Record<string, unknown>): string[] =>
			Object.entries(obj).flatMap(([k, v]) =>
				typeof v === 'string'
					? v.trim() === ''
						? [k]
						: []
					: empty(v as never),
			);
		expect(empty(en)).toEqual([]);
		expect(empty(nl)).toEqual([]);
	});

	it('provides Metadata strings used by routes', () => {
		for (const key of [
			'siteDescription',
			'homeTitle',
			'homeDescription',
			'privacyTitle',
			'privacyDescription',
			'notFoundTitle',
			'ogAlt',
		]) {
			expect(en.Metadata).toHaveProperty(key);
			expect(nl.Metadata).toHaveProperty(key);
		}
	});
});
