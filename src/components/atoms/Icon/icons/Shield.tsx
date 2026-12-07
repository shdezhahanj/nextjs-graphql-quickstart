import type { SVGProps } from 'react';

export const Shield = (props: SVGProps<SVGSVGElement>) => (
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
		<title>Shield icon</title>
		<path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
		<path d="M9 12l2 2 4-4" />
	</svg>
);
