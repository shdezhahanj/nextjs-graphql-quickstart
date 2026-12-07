import type { FC } from 'react';

interface IProps {
	data: Record<string, unknown>;
	/** CSP nonce, when a nonce-based CSP is active. */
	nonce?: string;
}

/** JSON.stringify does not sanitize; escape `<` so the payload cannot close the script tag. */
export const serializeJsonLd = (data: Record<string, unknown>): string =>
	JSON.stringify(data).replace(/</g, '\\u003c');

export const JsonLd: FC<IProps> = ({ data, nonce }) => (
	<script
		type="application/ld+json"
		nonce={nonce}
		// biome-ignore lint/security/noDangerouslySetInnerHtml: payload is serialized and `<` is escaped
		dangerouslySetInnerHTML={{
			__html: serializeJsonLd({ '@context': 'https://schema.org', ...data }),
		}}
	/>
);
