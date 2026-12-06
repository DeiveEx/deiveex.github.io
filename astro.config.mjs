// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://deiveex.github.io',
	// Fonts are downloaded at build time and served from the site itself.
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Sora',
			cssVariable: '--font-sora',
			weights: [500, 600],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Manrope',
			cssVariable: '--font-manrope',
			weights: [400, 700],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
		},
	],
});
