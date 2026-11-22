import { createLlmsTxtHandler } from 'yaxa-svelte/seo';
import { siteConfig } from '#lib/config/site.js';
import { CURRICULUM_MODULES } from '#lib/data/curriculum.js';

export const prerender = true;

export const GET = createLlmsTxtHandler({
	config: siteConfig,
	sections: CURRICULUM_MODULES.map((m) => ({
		title: `Module ${m.number}: ${m.title}`,
		description: m.description,
		links: m.lessons.map((l) => ({
			title: l.title,
			url: `/modules/${m.slug}/${l.slug}`,
			description: l.description
		}))
	}))
});
