import { spawnSync } from 'node:child_process';
import {
	existsSync,
	mkdirSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

const root = process.cwd();
const hook = (name: string) => join(root, '.claude/hooks', name);

const run = (
	script: string,
	input: Record<string, unknown>,
	env: Record<string, string> = {},
) =>
	spawnSync('bash', [hook(script)], {
		input: JSON.stringify(input),
		encoding: 'utf8',
		cwd: root,
		env: { ...process.env, CLAUDE_PROJECT_DIR: root, ...env },
	});

const write = (file_path: string) => ({
	tool_name: 'Write',
	tool_input: { file_path: join(root, file_path), content: 'x' },
});
const edit = (file_path: string) => ({
	tool_name: 'Edit',
	tool_input: { file_path: join(root, file_path) },
});

describe('settings.json', () => {
	it('registers all four hooks and every script is executable', async () => {
		const settings = (await import('../.claude/settings.json')).default;
		const commands = JSON.stringify(settings.hooks);
		for (const script of [
			'protect-files.sh',
			'tdd-guard.sh',
			'format.sh',
			'verify-changed.sh',
		]) {
			expect(commands).toContain(script);
			const result = spawnSync('test', ['-x', hook(script)]);
			expect(result.status, `${script} must be executable`).toBe(0);
		}
	});

	it('denies reading .env files but not .env.example', async () => {
		const settings = (await import('../.claude/settings.json')).default;
		const deny: string[] = settings.permissions.deny;
		expect(deny).toContain('Read(./.env)');
		expect(deny.some((d) => d.includes('.env.example'))).toBe(false);
	});
});

describe('protect-files.sh', () => {
	it.each([
		['.env'],
		['.env.local'],
		['.env.production'],
		['package-lock.json'],
		['src/generated/prisma/client.ts'],
		['prisma/migrations/20241113142959_init/migration.sql'],
		['prisma/migrations/migration_lock.toml'],
	])('blocks %s (exit 2)', (file) => {
		const result = run('protect-files.sh', edit(file));
		expect(result.status).toBe(2);
		expect(result.stderr).toMatch(/blocked/i);
	});

	it.each([
		['.env.example'],
		['src/lib/seo.ts'],
		['prisma/schema.prisma'],
		['package.json'],
	])('allows %s', (file) => {
		expect(run('protect-files.sh', edit(file)).status).toBe(0);
	});

	it('allows creating a brand new migration', () => {
		const result = run(
			'protect-files.sh',
			write('prisma/migrations/29991231000000_new/migration.sql'),
		);
		expect(result.status).toBe(0);
	});
});

describe('tdd-guard.sh', () => {
	it.each([
		['src/lib/brandNewThing.ts'],
		['src/utils/newHelper.ts'],
		['src/server/newQuery.ts'],
		['src/components/atoms/Fresh/Fresh.tsx'],
		['src/hooks/useFresh.tsx'],
		['src/graphql/resolvers/Fresh.ts'],
		['src/stores/reducers/freshSlice.ts'],
		['src/config/fresh.ts'],
	])(
		'blocks creating %s without a test and says to write the failing test first',
		(file) => {
			const result = run('tdd-guard.sh', write(file));
			expect(result.status).toBe(2);
			expect(result.stderr).toMatch(/failing test first/i);
		},
	);

	it.each([
		['src/lib/brandNewThing.test.ts'],
		['src/components/atoms/Fresh/Fresh.test.tsx'],
		['src/server/newQuery.server.test.ts'],
		['src/components/atoms/Fresh/Fresh.stories.tsx'],
		['src/components/atoms/Fresh/index.ts'],
		['src/types/fresh.d.ts'],
		['src/components/atoms/Icon/icons/Fresh.tsx'],
		['src/app/[locale]/page.tsx'],
		['README.md'],
	])('allows creating %s', (file) => {
		expect(run('tdd-guard.sh', write(file)).status).toBe(0);
	});

	it('allows creating an implementation once its sibling test exists', () => {
		const dir = join(root, 'src/utils');
		const test = join(dir, '__guard_tmp__.test.ts');
		try {
			writeFileSync(test, '');
			expect(
				run('tdd-guard.sh', write('src/utils/__guard_tmp__.ts')).status,
			).toBe(0);
		} finally {
			rmSync(test, { force: true });
		}
	});

	it('does not block edits to existing files', () => {
		expect(
			run('tdd-guard.sh', {
				tool_name: 'Edit',
				tool_input: { file_path: join(root, 'src/lib/seo.ts') },
			}).status,
		).toBe(0);
		expect(run('tdd-guard.sh', write('src/lib/seo.ts')).status).toBe(0);
	});
});

describe('format.sh', () => {
	const tmp = join(root, 'src/__format_tmp__');
	afterEach(() => rmSync(tmp, { recursive: true, force: true }));

	it('formats TypeScript files with biome and never blocks', () => {
		mkdirSync(tmp, { recursive: true });
		const file = join(tmp, 'messy.ts');
		writeFileSync(file, 'export const   a   =  "x"\n');
		const result = run('format.sh', {
			tool_name: 'Write',
			tool_input: { file_path: file },
		});
		expect(result.status).toBe(0);
		expect(readFileSync(file, 'utf8')).toBe("export const a = 'x';\n");
	});

	it('ignores non-code files', () => {
		expect(
			run('format.sh', {
				tool_name: 'Write',
				tool_input: { file_path: join(root, 'README.md') },
			}).status,
		).toBe(0);
	});
});

describe('verify-changed.sh', () => {
	const tmp = join(root, 'src/__verify_tmp__');
	afterEach(() => rmSync(tmp, { recursive: true, force: true }));

	it('does nothing when it is already continuing from a stop hook', () => {
		const result = run('verify-changed.sh', { stop_hook_active: true });
		expect(result.status).toBe(0);
	});

	it('does nothing when no source or test files changed', () => {
		const result = run(
			'verify-changed.sh',
			{ stop_hook_active: false },
			{ CLAUDE_VERIFY_FILES: 'README.md' },
		);
		expect(result.status).toBe(0);
	});

	it('exits 2 with the compiler errors when the type check fails', () => {
		mkdirSync(tmp, { recursive: true });
		const file = join(tmp, 'bad.ts');
		writeFileSync(file, "export const n: number = 'not a number';\n");
		const result = run(
			'verify-changed.sh',
			{ stop_hook_active: false },
			{ CLAUDE_VERIFY_FILES: 'src/__verify_tmp__/bad.ts' },
		);
		expect(existsSync(file)).toBe(true);
		expect(result.status).toBe(2);
		expect(result.stderr).toMatch(/bad\.ts/);
	}, 60_000);

	it('passes when types and related tests are fine', () => {
		const result = run(
			'verify-changed.sh',
			{ stop_hook_active: false },
			{ CLAUDE_VERIFY_FILES: 'src/utils/helper.ts' },
		);
		expect(result.status).toBe(0);
	}, 60_000);
});
