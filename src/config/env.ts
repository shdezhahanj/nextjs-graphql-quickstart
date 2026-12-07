import { z } from 'zod';

const DEFAULT_SITE_URL = 'http://localhost:3000';

const envSchema = z.object({
	NEXT_PUBLIC_SITE_URL: z
		.string()
		.trim()
		.optional()
		.transform((value) => (value ? value : DEFAULT_SITE_URL))
		.pipe(
			z
				.url({ protocol: /^https?$/, message: 'Must be an http(s) URL' })
				.transform((value) => value.replace(/\/+$/, '')),
		),
});

export interface IEnv {
	siteUrl: string;
}

/** Validate the public environment. Throws a readable error when invalid. */
export const parseEnv = (source: Record<string, string | undefined>): IEnv => {
	const result = envSchema.safeParse(source);

	if (!result.success) {
		const issues = result.error.issues
			.map((issue) => `${issue.path.join('.')}: ${issue.message}`)
			.join('; ');
		throw new Error(`Invalid environment variables - ${issues}`);
	}

	return { siteUrl: result.data.NEXT_PUBLIC_SITE_URL };
};

export const env = parseEnv({
	NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});
