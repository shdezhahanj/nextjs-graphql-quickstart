import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Typography, titleLevelOptions } from './Typography';

describe('Typography', () => {
	it('renders a paragraph', () => {
		render(<Typography.Paragraph>Hello</Typography.Paragraph>);
		expect(screen.getByText('Hello').tagName).toBe('P');
	});

	it('renders inline text as a span', () => {
		render(<Typography.Text className="x">Inline</Typography.Text>);
		const el = screen.getByText('Inline');
		expect(el.tagName).toBe('SPAN');
		expect(el).toHaveClass('text-base', 'x');
	});

	it.each(titleLevelOptions)('renders Title level %s as a heading', (level) => {
		render(<Typography.Title level={level}>Heading</Typography.Title>);
		const heading = screen.getByRole('heading', { name: 'Heading' });
		expect(heading.tagName).toBe(level.toUpperCase());
		expect(heading).toHaveClass('font-semibold');
	});

	it('passes an id to the heading so sections can reference it with aria-labelledby', () => {
		render(
			<section aria-labelledby="t">
				<Typography.Title level="h2" id="t">
					Named
				</Typography.Title>
			</section>,
		);
		expect(screen.getByRole('region', { name: 'Named' })).toBeInTheDocument();
	});

	it('renders a link with href and default target', () => {
		render(<Typography.TextLink href="/about">About</Typography.TextLink>);
		const link = screen.getByRole('link', { name: 'About' });
		expect(link).toHaveAttribute('href', '/about');
		expect(link).toHaveAttribute('target', '_self');
	});

	it('allows opening a link in a new tab', () => {
		render(
			<Typography.TextLink href="https://example.com" target="_blank">
				Ext
			</Typography.TextLink>,
		);
		expect(screen.getByRole('link', { name: 'Ext' })).toHaveAttribute(
			'target',
			'_blank',
		);
	});
});
