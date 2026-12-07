import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (file: string) => readFileSync(join(process.cwd(), file), 'utf8');

describe('secrets and data hygiene', () => {
	it('ships a .env.example documenting every variable', () => {
		const example = read('.env.example');
		for (const name of [
			'DATABASE_URL',
			'NEXT_PUBLIC_SITE_URL',
			'PRISMA_ACCELERATE_URL',
		]) {
			expect(example).toContain(name);
		}
	});

	it('does not put real secrets in .env.example', () => {
		expect(read('.env.example')).not.toMatch(
			/postgres(ql)?:\/\/[^:\s]+:(?!password|postgres|changeme)[^@\s]+@/,
		);
	});

	it('un-ignores .env.example in .gitignore', () => {
		expect(read('.gitignore')).toMatch(/^!\.env\.example$/m);
	});

	it('does not hardcode the database password in docker-compose', () => {
		const compose = read('docker-compose.yml');
		// biome-ignore lint/suspicious/noTemplateCurlyInString: literal compose interpolation
		expect(compose).toContain('${POSTGRES_PASSWORD:-postgres}');
		expect(compose).not.toMatch(/POSTGRES_PASSWORD: postgres\s*$/m);
		expect(compose).not.toMatch(
			/DATABASE_URL: postgresql:\/\/postgres:postgres@/,
		);
	});
});
