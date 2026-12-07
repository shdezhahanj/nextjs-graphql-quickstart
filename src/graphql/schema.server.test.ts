import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('schema.graphql', () => {
	// Codegen reads this file, so it must always be the schema the Pothos builder prints.
	// The builder runs in a child process: Vitest and the Pothos plugins load graphql as two
	// different module instances, which breaks printSchema inside the test process.
	// Run `npm run codegen` after changing a resolver or type.
	it('matches the schema printed from the Pothos builder', () => {
		const committed = readFileSync(
			path.join(process.cwd(), 'src/graphql/schema.graphql'),
			'utf8',
		);
		const printed = execFileSync(
			'npx',
			['--no-install', 'tsx', 'scripts/print-schema.ts', '--stdout'],
			{ encoding: 'utf8', cwd: process.cwd() },
		);
		expect(committed).toBe(printed);
	}, 60_000);
});
