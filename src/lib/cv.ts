import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The CV to offer: the PDF in public/cv/ whose name sorts last, so date-prefixed names
 * (e.g. 2026-12-CV.pdf) pick the newest. File dates aren't used, because a fresh checkout
 * (as on GitHub Actions) gives every file the same date. Returns undefined when the folder
 * has no PDF, and the CV button is then hidden.
 */
export function getCvUrl(): string | undefined {
	// Builds and the dev server run from the project root.
	const folder = join(process.cwd(), 'public', 'cv');
	if (!existsSync(folder)) return undefined;
	const latest = readdirSync(folder)
		.filter((name) => name.toLowerCase().endsWith('.pdf'))
		.sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
		.at(-1);
	return latest && `/cv/${encodeURIComponent(latest)}`;
}
