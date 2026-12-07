import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { JsonLd, serializeJsonLd } from './JsonLd';

describe('serializeJsonLd', () => {
	it('escapes < so a payload cannot close the script tag', () => {
		const out = serializeJsonLd({ name: '</script><script>alert(1)</script>' });
		expect(out).not.toContain('<');
		expect(out).toContain('\\u003c/script>');
	});

	it('round-trips through JSON.parse', () => {
		const data = { '@type': 'WebSite', name: 'a < b' };
		expect(JSON.parse(serializeJsonLd(data))).toEqual(data);
	});
});

describe('JsonLd', () => {
	it('renders an application/ld+json script with the schema.org context', () => {
		const html = renderToStaticMarkup(
			<JsonLd data={{ '@type': 'WebSite', name: 'Site' }} />,
		);
		expect(html).toContain('<script type="application/ld+json"');
		const json = html.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, '');
		expect(JSON.parse(json)).toEqual({
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			name: 'Site',
		});
	});

	it('passes the CSP nonce to the script tag', () => {
		const html = renderToStaticMarkup(
			<JsonLd data={{ '@type': 'WebPage' }} nonce="abc123" />,
		);
		expect(html).toContain('nonce="abc123"');
	});
});
