import type { SVGProps } from 'react';

export const Flask = (props: SVGProps<SVGSVGElement>) => (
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
		<title>Flask icon</title>
		<path d="M9 3h6M10 3v6L4.8 18.2A1.6 1.6 0 0 0 6.2 20.5h11.6a1.6 1.6 0 0 0 1.4-2.3L14 9V3" />
		<path d="M7.5 15h9" />
	</svg>
);
