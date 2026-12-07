import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = process.cwd();

const frontmatter = (file: string): Record<string, string> => {
	const match = /^---\n([\s\S]*?)\n---/.exec(readFileSync(file, 'utf8'));
	expect(match, `${file} needs YAML frontmatter`).not.toBeNull();
	return Object.fromEntries(
		(match?.[1] ?? '')
			.split('\n')
			.filter((line) => /^[\w-]+:/.test(line))
			.map((line) => {
				const [key, ...rest] = line.split(':');
				return [key.trim(), rest.join(':').trim()];
			}),
	);
};

describe('Claude Code setup', () => {
	it('ships all planned skills with name and description', () => {
		const dir = join(root, '.claude/skills');
		const skills = readdirSync(dir).sort();
		expect(skills).toEqual(
			[
				'bootstrap-project',
				'launch-audit',
				'new-component',
				'new-graphql-feature',
				'new-page',
				'tdd',
			].sort(),
		);
		for (const skill of skills) {
			const fm = frontmatter(join(dir, skill, 'SKILL.md'));
			expect(fm.name).toBe(skill);
			expect(fm.description.length).toBeGreaterThan(30);
		}
	});

	it('only lets the user invoke bootstrap-project', () => {
		const fm = frontmatter(
			join(root, '.claude/skills/bootstrap-project/SKILL.md'),
		);
		expect(fm['disable-model-invocation']).toBe('true');
	});

	it('ships the three subagents with the planned tools', () => {
		const dir = join(root, '.claude/agents');
		const expected: Record<string, string[]> = {
			'test-writer': ['Read', 'Grep', 'Glob', 'Write', 'Edit', 'Bash'],
			'code-reviewer': ['Read', 'Grep', 'Glob', 'Bash'],
			'seo-privacy-auditor': ['Read', 'Grep', 'Glob', 'Bash'],
		};
		for (const [name, tools] of Object.entries(expected)) {
			const fm = frontmatter(join(dir, `${name}.md`));
			expect(fm.name).toBe(name);
			expect(fm.description).toBeTruthy();
			expect(fm.tools.split(',').map((t) => t.trim())).toEqual(tools);
		}
	});

	it('scopes every rule with paths', () => {
		const dir = join(root, '.claude/rules');
		for (const file of readdirSync(dir)) {
			expect(readFileSync(join(dir, file), 'utf8')).toMatch(/^---\npaths:/);
		}
	});

	it('keeps CLAUDE.md lean and pointing at the TDD rule', () => {
		const text = readFileSync(join(root, 'CLAUDE.md'), 'utf8');
		expect(text.split('\n').length).toBeLessThanOrEqual(160);
		expect(text).toMatch(/TDD/);
		expect(text).toMatch(/Definition of done/);
	});
});
