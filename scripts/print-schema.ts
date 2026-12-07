import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { printSchema } from 'graphql';

const TARGET = path.resolve('src/graphql/schema.graphql');

// With --stdout the SDL is printed instead of written, so the schema test can compare
// the builder's output with the committed file.
const printToStdout = process.argv.includes('--stdout');

const main = async (): Promise<void> => {
	// Building the schema imports the Prisma client, which throws at import time
	// when DATABASE_URL is missing. Printing never queries the database, so a placeholder is enough.
	process.env.DATABASE_URL ??=
		'postgresql://user:password@localhost:5432/schema-print';

	const { schema } = await import('../src/graphql/schema');
	const sdl = `${printSchema(schema)}\n`;

	if (printToStdout) {
		process.stdout.write(sdl);
		return;
	}
	writeFileSync(TARGET, sdl);
};

main();
