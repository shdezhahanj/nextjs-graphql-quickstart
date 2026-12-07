import type { SVGProps } from 'react';

export const Languages = (props: SVGProps<SVGSVGElement>) => (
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
		<title>Languages icon</title>
		<path d="M4 5h9M9 3v2M6.5 5c.5 3 2.5 5.5 5.5 7" />
		<path d="M4 9.5c1.5 2.5 3.5 4.5 6 5.5" />
		<path d="M12 21l3.5-8L19 21M13.3 18h4.4" />
	</svg>
);
