import type { SVGProps } from 'react';

export const Bot = (props: SVGProps<SVGSVGElement>) => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		strokeLinecap="round"
		strokeLinejoin="round"
		height="1em"
		width="1em"
		{...props}
	>
		<title>Bot icon</title>
		<rect x="5" y="8" width="14" height="11" rx="3" />
		<path d="M12 8V4.5" />
		<circle cx="12" cy="3.5" r="1" />
		<path d="M9.5 13h.01M14.5 13h.01" strokeWidth={3} />
	</svg>
);
