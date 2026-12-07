/**
 * Static copies of the theme colours in src/styles/theme, for the places a CSS
 * variable cannot reach: the web manifest, the theme-colour meta tag and the OG
 * image (rendered without CSS). colors.server.test.ts fails when a value drifts
 * from the theme, so change the theme and this file together.
 */
export const STATIC_COLORS = {
	light: {
		background: '#ffffff',
		primary: '#50bfe8',
		accent: '#70d3ba',
		text: '#303030',
	},
	dark: {
		background: '#1e1f25',
	},
} as const;
