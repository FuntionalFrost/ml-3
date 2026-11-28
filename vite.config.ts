import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';
import { katexVitePlugin } from './src/lib/preprocess/katex.js';

export default defineConfig({
	plugins: [
		tailwindcss(),
		katexVitePlugin(),
		mdsvex({
			extensions: ['.svx', '.md'],
			math: { renderer: 'katex', options: { throwOnError: false } }
		}),
		sveltekit({
			extensions: ['.svelte', '.svx', '.md'],
			preprocess: [vitePreprocess()],
			compilerOptions: {
				// Force runes mode for the project, except for libraries.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			prerender: {
				entries: ['*', '/robots.txt', '/llms.txt', '/sitemap.xml', '/sitemap.xsl'],
				handleUnseenRoutes: 'ignore'
			},
			adapter: adapter({
				fallback: '404.html'
			})
		})
	]
});
