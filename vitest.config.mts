import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
	plugins: [react(), tsconfigPaths()],
	test: {
		// next-intl imports `next/navigation` without extension; let Vite resolve it.
		server: { deps: { inline: ['next-intl'] } },
		coverage: {
			provider: 'v8',
			reporter: ['text', 'html', 'lcov'],
			include: [
				'src/{components,graphql,lib,utils,hooks,server}/**/*.{ts,tsx}',
			],
			exclude: [
				'**/*.test.{ts,tsx}',
				'**/*.stories.{ts,tsx}',
				'**/*.d.ts',
				'**/index.ts',
				'src/components/atoms/Icon/icons/**',
				'src/components/atoms/Icon/Icons.tsx',
				'src/graphql/gql/**',
				// registerApolloClient only resolves under the react-server condition.
				'src/lib/client.ts',
			],
			thresholds: { lines: 80, branches: 80 },
		},
		projects: [
			{
				extends: true,
				test: {
					name: 'unit',
					environment: 'jsdom',
					include: ['src/**/*.test.{ts,tsx}', 'test/**/*.test.{ts,tsx}'],
					exclude: ['src/**/*.server.test.ts', 'test/**/*.server.test.ts'],
					setupFiles: ['./test/setup.ts'],
				},
			},
			{
				extends: true,
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.server.test.ts', 'test/**/*.server.test.ts'],
				},
			},
			{
				extends: true,
				plugins: [
					storybookTest({
						configDir: path.join(dirname, '.storybook'),
						storybookScript: 'npm run storybook',
					}),
				],
				test: {
					name: 'storybook',
					browser: {
						enabled: true,
						headless: true,
						provider: playwright({}),
						instances: [{ browser: 'chromium' }],
					},
				},
			},
		],
	},
});
