// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://onesimplecode.github.io',
	base: '/buildsworthkeeping',
	integrations: [mdx(), sitemap()],
	markdown: {
		shikiConfig: { theme: 'github-light-high-contrast' },
	},
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'IBM Plex Sans',
			cssVariable: '--font-sans',
			fallbacks: ['system-ui', 'sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/ibm-plex-sans-latin-400-normal.woff2'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/ibm-plex-sans-latin-400-italic.woff2'],
						weight: 400,
						style: 'italic',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/ibm-plex-sans-latin-500-normal.woff2'],
						weight: 500,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/ibm-plex-sans-latin-600-normal.woff2'],
						weight: 600,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: 'IBM Plex Mono',
			cssVariable: '--font-mono',
			fallbacks: ['ui-monospace', 'monospace'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/ibm-plex-mono-latin-400-normal.woff2'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/ibm-plex-mono-latin-500-normal.woff2'],
						weight: 500,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
