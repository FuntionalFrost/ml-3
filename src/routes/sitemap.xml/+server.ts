import { createSitemapHandler } from 'yaxa-svelte/seo';
import { siteConfig } from '#lib/config/site.js';
import { getAllLessons } from '#lib/data/curriculum.js';

export const prerender = true;

export const GET = createSitemapHandler({
	config: siteConfig,
	staticRoutes: ['/', '/labs', ...getAllLessons().map((l) => `/modules/${l.moduleSlug}/${l.slug}`)]
});
